---
paths:
  - "BE_RStudy/**"
---

# Quy ước backend

Node v24, Express 5, Prisma 6.19, PostgreSQL (Supabase), CommonJS. Thư viện chính: `bcrypt` (không dùng `bcryptjs`), `jsonwebtoken`, `zod`, `multer`, `nodemailer`, `helmet`, `cors`, `morgan`.

Phân quyền và bảo vệ dữ liệu: `security.md`. Schema và migration: `database.md`. Nghiệp vụ: `business.md`.

## Phân tầng

19 module: auth, account, teacher, admin, category, course, resource, enrollment, coupon, invoice, review, comment, exam, submission, chatbot, recommendation, report, notification, learning. Mỗi module có đúng 5 file, phẳng theo tầng trong `src/`:

| Tầng       | File                                 | Được làm                                             |
| ---------- | ------------------------------------ | ---------------------------------------------------- |
| Route      | `routes/{module}Routes.js`           | Gắn URL, `validate`, middleware xác thực/phân quyền  |
| Controller | `controllers/{module}Controller.js`  | Nhận `req`/`res`, gọi service. Không có nghiệp vụ    |
| Service    | `services/{module}Service.js`        | Toàn bộ nghiệp vụ, kiểm tra quyền sở hữu, `AppError` |
| Repository | `repositories/{module}Repository.js` | Chỉ lệnh Prisma, không có nghiệp vụ                  |
| Validator  | `validators/{module}Validator.js`    | Zod schema cho body, query, params                   |

- Route → Controller → Service → Repository. Service được gọi service khác (ví dụ `notificationService`), không phụ thuộc vòng. Cần dùng chung thì tách ra `utils/`.
- Chỉ Repository `require("../config/database")`. Ngoại lệ duy nhất: Service mở `prisma.$transaction`.
- Mount ở `src/app.js` dạng số ít `/api/<module>`. Thêm đúng một dòng, không đụng dòng người khác.
- File camelCase + hậu tố tầng (`courseRepository.js`). Dùng `require`, không `import`. Tên biến/hàm tiếng Anh, thông báo tiếng Việt có dấu.

Tên module khác tên bảng:

| Module         | Bảng Prisma                                                                       |
| -------------- | --------------------------------------------------------------------------------- |
| account        | `Account` + `Student`                                                             |
| admin          | `Administrator`, `SystemFunction`, `PermissionAssignment`                         |
| coupon         | `DiscountCode`                                                                    |
| enrollment     | `CourseRegistration`                                                              |
| invoice        | `Invoice` + `SupportRequest` (yêu cầu hoàn tiền)                                  |
| submission     | `ExamAttempt`                                                                     |
| report         | `ViolationReport`                                                                 |
| chatbot        | `AiConversation`, `AiMessage`                                                     |
| recommendation | `CourseRecommendation`                                                            |
| learning       | `CourseLearning` (link lớp, link Drive, `showExams`) + `CourseSession` (lịch học) |

## Tiện ích có sẵn, không viết lại

| File                              | Dùng                                                                                                                                                            |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `utils/AppError.js`               | `throw new AppError("thông báo", status)`                                                                                                                       |
| `utils/response.js`               | `formatResponse(success, data, message)` → `{ success, message, data }`                                                                                         |
| `utils/pagination.js`             | `getPagination`, `buildPaginationMeta` (mặc định `page=1`, `limit=10`, tối đa 100)                                                                              |
| `utils/hash.js`, `utils/jwt.js`   | Băm mật khẩu, ký/kiểm tra token                                                                                                                                 |
| `middlewares/validateMiddleware`  | `validate(schema)` kiểm tra body; `validate(schema, "params")` cho params                                                                                       |
| `middlewares/uploadMiddleware`    | `uploadAvatar`, `uploadCover`, `uploadResource`, `buildUploader({...})` (lưu tạm trong RAM, chưa ghi đĩa)                                                       |
| `utils/storage.js`                | `save(file, folder, { isPrivate })`, `remove(ref)`, `readPrivate(ref)`: lưu local hoặc Cloudinary                                                               |
| `middlewares/errorHandler`        | Ánh xạ Prisma: P2002→409, P2003→400, P2025→404. Lỗi 500 kèm `req.id` trong message và log                                                                       |
| `middlewares/rateLimitMiddleware` | `authIpLimiter`, `authCredentialLimiter`, `contentWriteLimiter` (sau `authenticate`, trước multer; limiter mới truyền `name` riêng để khóa Redis không đè nhau) |
| `middlewares/requestId`           | Gán `req.id` và header `X-Request-Id`, dùng trong log                                                                                                           |
| `utils/cache.js`                  | `getOrSet(name, params, loader)` cache-aside qua Redis cho API đọc công khai; `bump()` làm mới. Xem mục Cache bên dưới                                          |
| `config/ai.js`                    | `generateJson({ system, prompt })`, ném `AiError` khi lỗi hoặc hết giờ                                                                                          |
| `services/notificationService.js` | `notify`, `notifyStudent`, `notifyTeacher`, `notifyCourseTeacher`, `notifyCourseStudents`, `notifyAdmins(functionName, …)`                                      |

## Response và lỗi

- Mọi API trả `res.status(code).json(formatResponse(true, data, "Thông báo"))`. Lỗi: `success: false`, `data: null`, `message` hiển thị được ở FE.
- Danh sách luôn phân trang: `data: { items, pagination: { total, page, limit, totalPages } }`, thứ tự ổn định (thường mới nhất trước).
- Service ném `AppError`, không tự gửi `res`. Express 5 tự chuyển lỗi async sang `errorHandler`, không cần `try/catch` hay `asyncHandler` trong controller.
- Mã HTTP: 400 dữ liệu sai/vi phạm nghiệp vụ, 401 chưa đăng nhập/token hết hạn, 403 không đủ quyền/tài khoản bị khóa, 404 không tìm thấy, 409 trùng hoặc xung đột trạng thái, 429 vượt tần suất, 500 lỗi hệ thống.
- Tiền (`Decimal`) trả JSON dạng chuỗi. Không bao giờ trả `passwordHash`.

## Validate

- Route gắn `validate(schema)` trước controller:

  ```js
  router.post(
    "/",
    authenticate,
    authorize("TEACHER"),
    validate(createCourseSchema),
    courseController.create,
  );
  ```

- Lỗi validate trả 400 dạng `"tênTrường: nội dung; tênTrường2: ..."`.
- Zod 4: dùng `z.strictObject(...)` (hoặc `.strict()`) để chặn trường không được gửi (ví dụ `usedCount`).
- Điều kiện schema không bao quát được (trạng thái, quyền sở hữu, ngày tháng) kiểm tra ở Service.

## Transaction

- Nghiệp vụ ghi nhiều bảng bọc trong `prisma.$transaction(async (tx) => { ... })`.
- Thông báo và email gửi **sau** khi transaction thành công, không đặt bên trong.

## Thông báo

- Sự kiện mới cần thông báo thì thêm hàm `notify*` trong `notificationService`, không tạo thông báo rải rác ở controller. Các hàm này tự nuốt lỗi.
- `payload = { type, title, body?, link? }`. `type` lấy trong `docs/enum.md`. `link` là đường dẫn FE có thật (ví dụ `/course/:id` lấy từ `comment.course.id`).

## Upload

| Loại             | Field    | Định dạng      | Tối đa | Thư mục (`folder`) | Công khai |
| ---------------- | -------- | -------------- | ------ | ------------------ | --------- |
| Ảnh đại diện     | `avatar` | jpg, png, webp | 2MB    | `avatars`          | Có        |
| Ảnh bìa khóa học | `cover`  | jpg, png, webp | 3MB    | `covers`           | Có        |
| Tài liệu         | `file`   | pdf, docx      | 10MB   | `resources`        | Có        |
| Minh chứng TT    | `proof`  | jpg, png, webp | 5MB    | `proofs`           | **Không** |

- Mọi upload đi qua `uploadMiddleware` / `buildUploader`: chỉ nhận và kiểm tra file (loại, kích thước, magic bytes), giữ trong RAM (`req.file.buffer`), **chưa lưu**.
- Việc lưu và xóa file nằm ở **service**, qua `utils/storage` (`save`, `remove`, `readPrivate`). Không dùng `fs` hay `cloudinary` trực tiếp ở nơi khác.
- `STORAGE_DRIVER=local` (mặc định) ghi vào `BE_RStudy/uploads`; `cloudinary` cần `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (thiếu thì server không khởi động). File nằm trong `roadstudy/dev|prod/<folder>`.
- Giá trị lưu trong DB: local công khai `/uploads/<folder>/<tên>`, local riêng tư `proofs/<tên>`, Cloudinary là URL `https://res.cloudinary.com/...`. Minh chứng trên Cloudinary dùng `type: authenticated`, chỉ xem qua `GET /invoice/:id/proof`.
- Thứ tự bắt buộc khi thay file: **lưu file mới → cập nhật DB → xóa file cũ**. DB lỗi thì xóa file mới vừa lưu. Cập nhật DB kiểu compare-and-set (`updateMany` có điều kiện giá trị cũ, ví dụ `updateAvatarIfCurrent`): request thua xóa file của mình và trả 409. Làm vậy sự cố giữa chừng (server sập, mất mạng) chỉ để lại file thừa, không bao giờ làm DB trỏ vào file không tồn tại.
- Gọi `storage.save` **sau** khi đã kiểm tra quyền và dữ liệu, không lưu trong middleware.
- File thừa dọn bằng `node scripts/cleanup-orphan-files.js` (mặc định chỉ liệt kê, `--apply` mới xóa; chỉ xóa file cũ hơn 24 giờ). Chuyển file local sang Cloudinary: `node scripts/migrate-uploads-to-cloudinary.js` (xem trước, `--apply` để ghi; ghi vào DB dùng chung nên cần Nam đồng ý).
- Thư mục tĩnh `avatars`, `covers`, `resources` (trong `app.js`) chỉ còn phục vụ file local cũ.

## AI

- `AI_PROVIDER=gemini` dùng `GEMINI_API_KEY`, `GEMINI_MODEL`. `AI_PROVIDER=openai` dùng mọi API tương thích OpenAI (mặc định Groq) với `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`. Không đặt `AI_PROVIDER` thì tự chọn `gemini` khi chỉ có `GEMINI_API_KEY`. `AI_TIMEOUT_MS` mặc định 20000.
- Chỉ chatbot gọi AI (`generateJson` trong `recommendationService.recommend`). `GET /recommendation/me` không gọi AI.
- Mọi lời gọi LLM đi qua `config/ai.js`, có timeout và câu trả lời dự phòng khi lỗi. Lỗi quá tải tạm thời (HTTP 502, 503, 504) được thử lại một lần trong cùng thời gian chờ.
- Chatbot nhận diện 4 ý định (gợi ý, so sánh, hỏi về một khóa, lộ trình) ngay ở bước trích xuất, nên mỗi tin nhắn vẫn gọi AI tối đa 2 lần.

## Cache (Redis)

- Cache chỉ dành cho API **đọc công khai, dữ liệu giống nhau với mọi người**: `GET /category`, `GET /teacher`, `GET /course`, `GET /course/:id`. Bọc ở service bằng `cache.getOrSet("tên:nhóm", params, () => loader())`. Không cache API có `authenticate`, dữ liệu theo người dùng, hoặc yêu cầu có từ khóa tìm kiếm (số khóa không giới hạn).
- Làm mới tự động ở `config/database.js`: mọi lệnh ghi vào `Course`, `Category`, `Teacher`, `Review` (và `Account` khi đổi `fullName`, `avatarUrl`, `status`) đều gọi `cache.bump()`. Service **không** tự bump. Thêm bảng mới ảnh hưởng API công khai thì thêm vào `PUBLIC_MODELS` ở đó.
- Độ cũ tối đa: ghi trong `prisma.$transaction` bump trước khi commit nên một request đọc đúng lúc đó có thể cache dữ liệu cũ, tối đa `CACHE_TTL_SECONDS` (60 giây). Redis tắt hoặc lỗi thì đọc thẳng DB.
- Lỗi (404...) không bao giờ được cache. Cache chỉ chạy khi `REDIS_URL` có giá trị.

## Swagger (OpenAPI)

- `src/docs/openapi.js` **sinh tự động** tài liệu, không khai báo tay: route đọc từ `src/routes`, body và params từ `validate(schema)` trên route, vai trò/quyền/upload/rate limit từ middleware (thuộc tính `apiDoc`), mô tả từ mục `### METHOD /đường-dẫn` trong `docs/api-spec.md`.
- Mở ở `/api-docs` (JSON: `/api-docs.json`). Mặc định bật khi dev, tắt khi `NODE_ENV=production`; ghi đè bằng `SWAGGER_ENABLED=true|false`.
- Viết spec giữ đúng định dạng để bộ sinh đọc được: heading `### GET /course/:id` (không có `/api`), các dòng `- Quyền: ...`, ``- Query: `tên` (`A` | `B`)`` hoặc bảng ngay sau `- Query:`, `- Lỗi: 404 ... | 409 ...`.
- Query string không có validator nên chỉ lấy từ dòng `- Query:` của spec. Middleware mới cần hiện trong Swagger thì gắn `apiDoc` như `authorize`, `requirePermission`.
- `node tests/swagger.test.js` FAIL khi route và `api-spec.md` lệch nhau (thiếu hoặc thừa endpoint).

## Thêm một module mới

```mermaid
flowchart LR
  A[Schema<br/>báo Nam] --> B[Migration<br/>Nam chạy] --> C[Repository] --> D[Service] --> E[Validator] --> F[Controller + Route] --> G[Mount app.js] --> H[api-spec.md] --> I[Test]
```

1. Cần bảng/cột mới thì báo Nam (xem `database.md`).
2. Viết theo thứ tự Repository → Service → Validator → Controller → Route, rồi mount một dòng trong `app.js`.
3. Ghi mục API vào `docs/api-spec.md` (quyền, body, response, lỗi, ghi chú) và cập nhật bảng ở mục cuối (trạng thái tài liệu theo module). **API chưa có trong `api-spec.md` thì chưa tính là xong.** Swagger tự cập nhật theo, chạy `node tests/swagger.test.js` để chắc route và spec khớp.
4. Enum mới thì cập nhật `docs/enum.md` cùng lúc.
5. Viết test theo `testing.md`.

## Tài liệu tham khảo (đọc khi cần, không nạp sẵn)

- `BE_RStudy/docs/api-spec.md`: nguồn chuẩn endpoint cho cả FE và BE. Swagger UI (`/api-docs`) sinh tự động từ route, validator và file này (xem mục Swagger).
- `BE_RStudy/docs/enum.md`: giá trị enum, trạng thái, loại thông báo.
