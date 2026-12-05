const courseService = require("../services/courseService");
const AppError = require("../utils/AppError");
const { getPagination } = require("../utils/pagination");
const { formatResponse } = require("../utils/response");
const { publicListQuerySchema } = require("../validators/courseValidator");

const pickCourseFields = (b) => ({
  courseName: b.courseName,
  description: b.description,
  price: b.price,
  coverImageUrl: b.coverImageUrl,
  startDate: b.startDate,
  endDate: b.endDate,
  categoryId: b.categoryId,
});

const parseListQuery = (query) => {
  const cleaned = Object.fromEntries(Object.entries(query).filter(([, v]) => v !== ""));
  const result = publicListQuerySchema.safeParse(cleaned);
  if (!result.success) {
    const message = result.error.issues.map((i) => (i.path.length > 0 ? `${i.path.join(".")}: ${i.message}` : i.message)).join("; ");
    throw new AppError(message, 400);
  }
  return result.data;
};

exports.create = async (req, res) => {
  const data = await courseService.createByTeacher(req.user.id, pickCourseFields(req.body));
  res.status(201).json(formatResponse(true, data, "Tạo khóa học thành công"));
};

exports.getMyList = async (req, res) => {
  const data = await courseService.getMyList(req.user.id, {
    ...getPagination(req.query),
    q: req.query.q,
    status: req.query.status,
  });
  res.json(formatResponse(true, data, "Lấy danh sách khóa học của tôi thành công"));
};

exports.getMyById = async (req, res) => {
  const data = await courseService.getMyById(req.user.id, req.params.id);
  res.json(formatResponse(true, data, "Lấy thông tin khóa học thành công"));
};

exports.getMyStudents = async (req, res) => {
  const data = await courseService.getMyStudents(req.user.id, req.params.id, {
    ...getPagination(req.query),
    q: typeof req.query.q === "string" ? req.query.q : undefined,
  });
  res.json(formatResponse(true, data, "Lấy danh sách học viên thành công"));
};

exports.update = async (req, res) => {
  const fields = pickCourseFields(req.body);
  const data =
    req.user.role === "ADMINISTRATOR"
      ? await courseService.updateByAdmin(req.params.id, fields)
      : await courseService.updateByTeacher(req.user.id, req.params.id, fields);
  res.json(formatResponse(true, data, "Cập nhật khóa học thành công"));
};

exports.submit = async (req, res) => {
  const data = await courseService.submitForApproval(req.user.id, req.params.id);
  res.json(formatResponse(true, data, "Đã gửi khóa học chờ duyệt"));
};

exports.getAdminList = async (req, res) => {
  const data = await courseService.getAdminList({
    ...getPagination(req.query),
    q: req.query.q,
    status: req.query.status,
    categoryId: req.query.categoryId,
    teacherId: req.query.teacherId,
  });
  res.json(formatResponse(true, data, "Lấy danh sách khóa học thành công"));
};

exports.getAdminById = async (req, res) => {
  const data = await courseService.getAdminById(req.params.id);
  res.json(formatResponse(true, data, "Lấy thông tin khóa học thành công"));
};

exports.approve = async (req, res) => {
  const data = await courseService.approve(req.params.id);
  res.json(formatResponse(true, data, "Đã duyệt khóa học"));
};

exports.reject = async (req, res) => {
  const data = await courseService.reject(req.params.id, req.body.reason);
  res.json(formatResponse(true, data, "Đã từ chối khóa học, giáo viên có thể chỉnh sửa và gửi duyệt lại"));
};

exports.changeStatus = async (req, res) => {
  const data = await courseService.changeStatusByAdmin(req.params.id, req.body.status, req.body.reason);
  res.json(formatResponse(true, data, "Cập nhật trạng thái khóa học thành công"));
};

exports.getPublicList = async (req, res) => {
  const filters = parseListQuery(req.query);
  const data = await courseService.getPublicList({ ...getPagination(req.query), ...filters });
  res.json(formatResponse(true, data, "Lấy danh sách khóa học thành công"));
};

exports.getPublicById = async (req, res) => {
  const data = await courseService.getPublicById(req.params.id);
  res.json(formatResponse(true, data, "Lấy thông tin khóa học thành công"));
};

exports.uploadCover = async (req, res) => {
  if (!req.file) return res.status(400).json(formatResponse(false, null, 'Vui lòng chọn ảnh bìa (trường "cover")'));
  const coverImageUrl = await courseService.uploadCover(req.file);
  res.status(201).json(formatResponse(true, { coverImageUrl }, "Tải ảnh bìa thành công"));
};
