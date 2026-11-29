const prisma = require("../config/database");
const { getRatingStats } = require("./courseRepository");

const courseSelect = {
  id: true,
  courseName: true,
  description: true,
  price: true,
  coverImageUrl: true,
  startDate: true,
  endDate: true,
  category: { select: { id: true, categoryName: true } },
  teacher: { select: { id: true, specialization: true, account: { select: { fullName: true } } } },
};

// Thông tin chi tiết hơn để AI so sánh hoặc trả lời câu hỏi về một khóa (không gồm link lớp, link Drive)
const detailSelect = {
  ...courseSelect,
  teacher: { select: { id: true, specialization: true, teachingExperience: true, account: { select: { fullName: true } } } },
  _count: { select: { sessions: true, registrations: { where: { status: { in: ["DA_THANH_TOAN", "HOAN_THANH"] } } } } },
};

const openWhere = (maxPrice, excludeIds = []) => ({
  status: "DANG_MO",
  category: { status: "HOAT_DONG" },
  ...(maxPrice != null && { price: { lte: maxPrice } }),
  ...(excludeIds.length > 0 && { id: { notIn: excludeIds } }),
});

const byPopularity = { registrations: { _count: "desc" } };

// Khóa đang mở khớp từ khóa (tên, mô tả, danh mục, tên giáo viên), trong ngân sách nếu có
const findCandidates = ({ keywords, maxPrice, excludeIds, limit }) =>
  prisma.course.findMany({
    where: {
      ...openWhere(maxPrice, excludeIds),
      OR: keywords.flatMap((keyword) => [
        { courseName: { contains: keyword, mode: "insensitive" } },
        { description: { contains: keyword, mode: "insensitive" } },
        { category: { categoryName: { contains: keyword, mode: "insensitive" } } },
        { teacher: { account: { fullName: { contains: keyword, mode: "insensitive" } } } },
      ]),
    },
    take: limit,
    orderBy: byPopularity,
    select: courseSelect,
  });

const findByTeacherName = ({ teacherName, maxPrice, excludeIds, limit }) =>
  prisma.course.findMany({
    where: { ...openWhere(maxPrice, excludeIds), teacher: { account: { fullName: { contains: teacherName, mode: "insensitive" } } } },
    take: limit,
    orderBy: byPopularity,
    select: courseSelect,
  });

// Dự phòng khi không khớp từ khóa nào: lấy các khóa đang mở được đăng ký nhiều nhất trong ngân sách
const findOpenCourses = ({ maxPrice, excludeIds, limit }) =>
  prisma.course.findMany({
    where: openWhere(maxPrice, excludeIds),
    take: limit,
    orderBy: byPopularity,
    select: courseSelect,
  });

// Khóa đang mở có tên chứa chuỗi học viên nhắc tới; nhiều khóa trùng thì lấy khóa nhiều người đăng ký nhất
const findOpenByName = (name) =>
  prisma.course.findFirst({
    where: { ...openWhere(null), courseName: { contains: name, mode: "insensitive" } },
    orderBy: byPopularity,
    select: detailSelect,
  });

const findStudentEnrolledCourses = (studentId) =>
  prisma.courseRegistration.findMany({
    where: { studentId, status: { in: ["CHO_THANH_TOAN", "DA_THANH_TOAN", "HOAN_THANH"] } },
    select: { courseId: true, course: { select: { courseName: true, category: { select: { categoryName: true } } } } },
  });

const summarySelect = {
  id: true,
  courseName: true,
  price: true,
  coverImageUrl: true,
  category: { select: { id: true, categoryName: true } },
  teacher: { select: { id: true, specialization: true, account: { select: { fullName: true, avatarUrl: true } } } },
};

const findStudentIdByAccountId = async (accountId) => (await prisma.student.findUnique({ where: { accountId }, select: { id: true } }))?.id ?? null;

const findStudentCourseLinks = (studentId) =>
  prisma.courseRegistration.findMany({
    where: { studentId, status: { in: ["DA_THANH_TOAN", "CHO_THANH_TOAN"] } },
    select: { courseId: true, course: { select: { categoryId: true } } },
  });

const findOpenForStudent = ({ excludeIds, categoryIds, limit }) =>
  prisma.course.findMany({
    where: {
      status: "DANG_MO",
      category: { status: "HOAT_DONG" },
      ...(excludeIds.length > 0 && { id: { notIn: excludeIds } }),
      ...(categoryIds && { categoryId: { in: categoryIds } }),
    },
    take: limit,
    orderBy: byPopularity,
    select: summarySelect,
  });

module.exports = {
  courseSelect,
  findCandidates,
  findByTeacherName,
  findOpenCourses,
  findOpenByName,
  findStudentEnrolledCourses,
  getRatingStats,
  findStudentIdByAccountId,
  findStudentCourseLinks,
  findOpenForStudent,
};
