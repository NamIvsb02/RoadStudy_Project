const router = require("express").Router();
const { authenticate, authorize } = require("../middlewares/authMiddleware");
const validate = require("../middlewares/validateMiddleware");
const { requirePermission } = require("../middlewares/permissionMiddleware");
const { PERMISSIONS } = require("../constants/permissions");
const controller = require("../controllers/submissionController");
const { startSchema, saveAnswersSchema, submitSchema } = require("../validators/submissionValidator");

router.use(authenticate);

const checkAdminPermission = requirePermission(PERMISSIONS.QUAN_LY_BAI_THI);
const adminNeedsPermission = (req, res, next) => (req.user.role === "ADMINISTRATOR" ? checkAdminPermission(req, res, next) : next());

router.post("/start", authorize("STUDENT"), validate(startSchema), controller.start);
router.get("/me", authorize("STUDENT"), controller.myAttempts);
router.put("/:id/answers", authorize("STUDENT"), validate(saveAnswersSchema), controller.saveAnswers);
router.post("/:id/submit", authorize("STUDENT"), validate(submitSchema), controller.submit);

router.get("/exam/:examId", authorize("TEACHER", "ADMINISTRATOR"), adminNeedsPermission, controller.listByExam);
router.get("/manage", authorize("TEACHER", "ADMINISTRATOR"), adminNeedsPermission, controller.listManage);
router.get("/:id", authorize("STUDENT", "TEACHER", "ADMINISTRATOR"), adminNeedsPermission, controller.getById);

module.exports = router;
