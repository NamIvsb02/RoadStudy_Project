const { CourseStatus, CategoryStatus, ApprovalStatus, RegistrationStatus, Prisma } = require("@prisma/client");
const AppError = require("../utils/AppError");
const storage = require("../utils/storage");
const cache = require("../utils/cache");
const courseRepository = require("../repositories/courseRepository");
const categoryRepository = require("../repositories/categoryRepository");
const notificationService = require("./notificationService");
const { PERMISSIONS } = require("../constants/permissions");

const TEACHER_EDITABLE = [CourseStatus.BAN_NHAP, CourseStatus.DA_PHE_DUYET, CourseStatus.DANG_MO, CourseStatus.TAM_NGUNG];

const ADMIN_TRANSITIONS = {
  [CourseStatus.CHO_DUYET]: [CourseStatus.DA_PHE_DUYET, CourseStatus.BAN_NHAP],
  [CourseStatus.DA_PHE_DUYET]: [CourseStatus.DANG_MO],
  [CourseStatus.DANG_MO]: [CourseStatus.TAM_NGUNG, CourseStatus.DA_KET_THUC],
  [CourseStatus.TAM_NGUNG]: [CourseStatus.DANG_MO, CourseStatus.DA_KET_THUC],
};

const buildPagination = ({ page, limit }, total) => ({
  page,
  limit,
  total,
  totalPages: Math.ceil(total / limit) || 1,
});

const getTeacherOrThrow = async (accountId) => {
  const teacher = await courseRepository.findTeacherByAccountId(accountId);
  if (!teacher) throw new AppError("Tài khoản này không phải giáo viên", 403);
  if (teacher.approvalStatus !== ApprovalStatus.DA_DUYET) {
    throw new AppError("Tài khoản giáo viên chưa được quản trị viên duyệt", 403);
  }
  return teacher;
};

const getOwnCourseOrThrow = async (id, teacherId) => {
  const course = await courseRepository.findOwnById(id, teacherId);
  if (!course) throw new AppError("Khóa học không tồn tại", 404);
  return course;
};

const assertCategoryUsable = async (categoryId) => {
  const category = await categoryRepository.findById(categoryId);
  if (!category) throw new AppError("Danh mục không tồn tại", 400);
  if (category.status !== CategoryStatus.HOAT_DONG) {
    throw new AppError("Danh mục đang bị ẩn, không thể dùng cho khóa học", 400);
  }
};

const createByTeacher = async (accountId, data) => {
  const teacher = await getTeacherOrThrow(accountId);
  await assertCategoryUsable(data.categoryId);
  // teacherId lấy từ tài khoản đăng nhập, status luôn là BAN_NHAP (không nhận từ client)
  return courseRepository.create({
    ...data,
    teacherId: teacher.id,
    status: CourseStatus.BAN_NHAP,
  });
};

const getMyList = async (accountId, { q, status, ...pg }) => {
  if (status && !Object.values(CourseStatus).includes(status)) {
    throw new AppError("Trạng thái lọc không hợp lệ", 400);
  }
  const teacher = await getTeacherOrThrow(accountId);
  const { items, total } = await courseRepository.findAndCount({
    q,
    status,
    teacherId: teacher.id,
    skip: pg.skip,
    take: pg.take,
  });
  return { items, pagination: buildPagination(pg, total) };
};

const getMyById = async (accountId, id) => {
  const teacher = await getTeacherOrThrow(accountId);
  return getOwnCourseOrThrow(id, teacher.id);
};

// Cùng tập trạng thái được tính là "đang học" như bình luận và đánh giá
const LEARNING_REGISTRATION = [RegistrationStatus.DA_THANH_TOAN, RegistrationStatus.HOAN_THANH];

const getMyStudents = async (accountId, id, { q, ...pg }) => {
  const teacher = await getTeacherOrThrow(accountId);
  const course = await getOwnCourseOrThrow(id, teacher.id);
  const { items, total } = await courseRepository.findStudentsAndCount({
    courseId: course.id,
    statuses: LEARNING_REGISTRATION,
    q: q?.trim() || undefined,
    skip: pg.skip,
    take: pg.take,
  });
  return {
    course: { id: course.id, courseName: course.courseName },
    items,
    pagination: buildPagination(pg, total),
  };
};

// Quy tắc chung khi sửa khóa học, áp dụng cho cả giáo viên và admin
const applyUpdate = async (course, data) => {
  const { id } = course;
  if (data.categoryId !== undefined && data.categoryId !== course.categoryId) {
    await assertCategoryUsable(data.categoryId);
  }

  const start = data.startDate ?? course.startDate;
  const end = data.endDate ?? course.endDate;
  if (end <= start) throw new AppError("Ngày kết thúc phải sau ngày bắt đầu", 400);

  // Khóa đã có học viên thì không đổi học phí và thời gian học (gửi lại đúng giá trị cũ vẫn được)
  const priceChanged = data.price !== undefined && !new Prisma.Decimal(data.price).toDecimalPlaces(2).equals(course.price);
  const startChanged = data.startDate !== undefined && data.startDate.getTime() !== course.startDate.getTime();
  const endChanged = data.endDate !== undefined && data.endDate.getTime() !== course.endDate.getTime();
  if ((priceChanged || startChanged || endChanged) && (await courseRepository.countActiveRegistrations(id)) > 0) {
    throw new AppError("Khóa học đã có học viên đăng ký nên không thể đổi học phí hoặc thời gian học", 409);
  }

  return courseRepository.update(id, data);
};

const updateByTeacher = async (accountId, id, data) => {
  const teacher = await getTeacherOrThrow(accountId);
  const course = await getOwnCourseOrThrow(id, teacher.id);
  if (!TEACHER_EDITABLE.includes(course.status)) {
    throw new AppError("Khóa học đang chờ duyệt hoặc đã kết thúc nên không thể sửa", 409);
  }
  return applyUpdate(course, data);
};

// Admin có QUAN_LY_KHOA_HOC sửa được mọi khóa, kể cả đang chờ duyệt (để sửa lỗi nhỏ trước khi duyệt); khóa đã kết thúc là trạng thái cuối nên không sửa
const updateByAdmin = async (id, data) => {
  const course = await getAdminById(id);
  if (course.status === CourseStatus.DA_KET_THUC) {
    throw new AppError("Khóa học đã kết thúc nên không thể sửa", 409);
  }
  const updated = await applyUpdate(course, data);
  await notificationService.notifyTeacher(course.teacherId, {
    type: "COURSE_UPDATED_BY_ADMIN",
    title: "Quản trị viên đã chỉnh sửa khóa học của bạn",
    body: updated.courseName,
    link: "/teacher/courses",
  });
  return updated;
};

const submitForApproval = async (accountId, id) => {
  const teacher = await getTeacherOrThrow(accountId);
  const course = await getOwnCourseOrThrow(id, teacher.id);

  if (course.status !== CourseStatus.BAN_NHAP) {
    throw new AppError("Chỉ khóa học ở trạng thái nháp mới được gửi duyệt", 409);
  }
  await assertCategoryUsable(course.categoryId);

  const changed = await courseRepository.transition(id, [CourseStatus.BAN_NHAP], CourseStatus.CHO_DUYET);
  if (!changed) throw new AppError("Trạng thái khóa học vừa thay đổi, vui lòng tải lại", 409);
  await notificationService.notifyAdmins(PERMISSIONS.QUAN_LY_KHOA_HOC, {
    type: "COURSE_PENDING",
    title: "Có khóa học mới chờ duyệt",
    body: course.courseName,
    link: "/admin/courses",
  });
  return courseRepository.findById(id);
};

const getAdminList = async ({ q, status, categoryId, teacherId, ...pg }) => {
  if (status && !Object.values(CourseStatus).includes(status)) {
    throw new AppError("Trạng thái lọc không hợp lệ", 400);
  }
  const { items, total } = await courseRepository.findAndCount({
    q,
    status,
    categoryId,
    teacherId,
    skip: pg.skip,
    take: pg.take,
  });
  return { items, pagination: buildPagination(pg, total) };
};

const getAdminById = async (id) => {
  const course = await courseRepository.findById(id);
  if (!course) throw new AppError("Khóa học không tồn tại", 404);
  return course;
};

const changeStatusByAdmin = async (id, toStatus, reason) => {
  const course = await getAdminById(id);
  const isRejection = course.status === CourseStatus.CHO_DUYET && toStatus === CourseStatus.BAN_NHAP;
  if (isRejection && !reason) throw new AppError("Vui lòng nhập lý do từ chối", 400);
  const allowed = ADMIN_TRANSITIONS[course.status] || [];
  if (!allowed.includes(toStatus)) {
    throw new AppError(`Không thể chuyển khóa học từ ${course.status} sang ${toStatus}`, 409);
  }

  // Khi mở đăng ký: giáo viên phải đã được duyệt và danh mục phải đang hiển thị
  if (toStatus === CourseStatus.DANG_MO) {
    if (course.teacher.approvalStatus !== ApprovalStatus.DA_DUYET) {
      throw new AppError("Giáo viên phụ trách chưa được duyệt, không thể mở khóa học", 409);
    }
    await assertCategoryUsable(course.categoryId);
  }

  const changed = await courseRepository.transition(id, [course.status], toStatus);
  if (!changed) throw new AppError("Trạng thái khóa học vừa thay đổi, vui lòng tải lại", 409);
  if (course.status === CourseStatus.CHO_DUYET) {
    const approved = toStatus === CourseStatus.DA_PHE_DUYET;
    await notificationService.notifyTeacher(course.teacherId, {
      type: approved ? "COURSE_APPROVED" : "COURSE_REJECTED",
      title: approved ? "Khóa học đã được duyệt" : "Khóa học bị từ chối, cần chỉnh sửa",
      body: approved ? course.courseName : `${course.courseName}. Lý do: ${reason}`,
      link: "/teacher/courses",
    });
  }
  return courseRepository.findById(id);
};

const attachRating = (course, stats) => {
  const s = stats.get(course.id);
  return {
    ...course,
    averageRating: s && s.averageRating !== null ? Math.round(s.averageRating * 10) / 10 : null,
    reviewCount: s ? s.reviewCount : 0,
  };
};

// Cache cho khách xem (dữ liệu giống nhau với mọi người). Tìm kiếm theo từ khóa không cache: số khóa khác nhau không giới hạn
const getPublicList = (params) => (params.q ? loadPublicList(params) : cache.getOrSet("course:list", params, () => loadPublicList(params)));

const loadPublicList = async ({ q, categoryId, teacherId, minPrice, maxPrice, sort, ...pg }) => {
  const { items, total } = await courseRepository.findPublicAndCount({
    q,
    categoryId,
    teacherId,
    minPrice,
    maxPrice,
    sort,
    skip: pg.skip,
    take: pg.take,
  });
  const stats = await courseRepository.getRatingStats(items.map((c) => c.id));
  return {
    items: items.map((c) => attachRating(c, stats)),
    pagination: buildPagination(pg, total),
  };
};

// Khóa chưa mở, đã ngưng/kết thúc hoặc thuộc danh mục ẩn đều trả 404 như không tồn tại
const getPublicById = (id) => cache.getOrSet("course:detail", { id }, () => loadPublicById(id));

const loadPublicById = async (id) => {
  const course = await courseRepository.findPublicById(id);
  if (!course) throw new AppError("Khóa học không tồn tại", 404);
  const stats = await courseRepository.getRatingStats([course.id]);
  return attachRating(course, stats);
};

const approve = (id) => changeStatusByAdmin(id, CourseStatus.DA_PHE_DUYET);
const reject = (id, reason) => changeStatusByAdmin(id, CourseStatus.BAN_NHAP, reason);

// Ảnh bìa được lưu ngay khi tải lên; nếu giáo viên bỏ form không lưu khóa học thì ảnh trở thành file thừa (chưa có công cụ dọn tự động)
const uploadCover = (file) => storage.save(file, "covers");

module.exports = {
  createByTeacher,
  getMyList,
  getMyById,
  getMyStudents,
  updateByTeacher,
  updateByAdmin,
  submitForApproval,
  getAdminList,
  getAdminById,
  changeStatusByAdmin,
  approve,
  reject,
  getPublicList,
  getPublicById,
  uploadCover,
};
