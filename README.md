<div align="center">

# RoadStudy - Online Course Registration Platform with AI Advisor

**Website đăng ký học trực tuyến tích hợp AI tư vấn khóa học**

Nền tảng tập trung giúp học viên tìm, so sánh và đăng ký đúng khóa học; giáo viên mở lớp và quản lý không gian học; quản trị viên duyệt khóa học, thanh toán và phân quyền.

[Bản demo](https://road-study-project.vercel.app/) · [Hướng dẫn cài đặt](SETUP.md) · [Tài liệu API](BE_RStudy/docs/api-spec.md)

### Built With

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js_24-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma_6-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

</div>

## 1. Giới thiệu

RoadStudy là website đăng ký và học trực tuyến, đóng vai trò trung gian kết nối học viên với các khóa học do giáo viên mở. Điểm khác biệt là **trợ lý AI** hiểu nhu cầu viết bằng tiếng Việt (môn học, cấp học, ngân sách) để gợi ý, so sánh khóa học và xây dựng lộ trình học, luôn dựa trên các khóa có thật đang mở.

Dự án là niên luận ngành Kỹ thuật phần mềm, Trường Công nghệ Thông tin và Truyền thông, Đại học Cần Thơ.

### Mục tiêu dự án

- **Tập trung thông tin khóa học:** tìm kiếm, lọc theo danh mục, học phí, giáo viên; xem chi tiết và đánh giá.
- **Hỗ trợ ra quyết định bằng AI:** gợi ý khóa học phù hợp, so sánh khóa, trả lời câu hỏi về một khóa, tư vấn lộ trình.
- **Kiểm soát đăng ký và thanh toán:** chuyển khoản mã QR kèm minh chứng, quản trị viên duyệt mới cấp quyền vào học; hủy đơn và hoàn tiền hai bước.
- **Hỗ trợ dạy và học:** không gian học (link lớp, Google Drive, lịch học), thư viện tài liệu, thi trắc nghiệm chấm điểm tự động.
- **Quản trị tập trung:** Leader phân 8 quyền chức năng cho các quản trị viên.

## 2. Chức năng chính

### 2.1. Khách vãng lai

- Xem trang chủ, tìm và lọc khóa học, xem chi tiết, đánh giá, bình luận, trang giáo viên.
- Xem và tải tài liệu trong thư viện công khai.
- Đăng ký tài khoản học viên hoặc giáo viên, xác minh email bằng mã OTP 6 số.

### 2.2. Học viên

- Đăng ký khóa học, áp mã giảm giá, thanh toán bằng chuyển khoản mã QR và gửi ảnh minh chứng.
- Hủy đơn chưa thanh toán; gửi yêu cầu hoàn tiền trong vòng 24 giờ.
- Vào **Không gian học**: link lớp học trực tuyến, thư mục Google Drive, lịch học.
- Làm bài thi trắc nghiệm, nhận điểm ngay sau khi nộp.
- Đánh giá, bình luận khóa học đã thanh toán; báo cáo vi phạm; nhận thông báo.
- Trò chuyện với **trợ lý AI**: gợi ý khóa học, so sánh khóa, hỏi đáp về một khóa, tư vấn lộ trình, tìm theo tên giáo viên.

### 2.3. Giáo viên

- Tự đăng ký, chờ quản trị viên duyệt hồ sơ.
- Tạo khóa học dạng bản nháp, gửi duyệt; quản lý không gian học và lịch học.
- Đăng tài liệu lên thư viện; soạn đề thi và gửi duyệt; xem bài làm của học viên.
- Trả lời đánh giá và bình luận.

### 2.4. Quản trị viên và Leader

- Duyệt giáo viên, khóa học, đề thi; sửa khóa học khi cần (giáo viên được thông báo).
- Duyệt hoặc từ chối thanh toán; xử lý hoàn tiền hai bước; xử lý báo cáo vi phạm.
- Quản lý tài khoản (khóa, mở khóa), danh mục, mã giảm giá.
- **Leader:** tạo tài khoản quản trị viên và cấp, thu hồi 8 quyền chức năng.

## 3. Công nghệ sử dụng

### Frontend

| Công nghệ                   | Mục đích                                     |
| --------------------------- | -------------------------------------------- |
| React 19 + Vite             | Ứng dụng một trang (SPA), viết bằng JSX      |
| React Router 7              | Điều hướng, chặn trang theo vai trò và quyền |
| TanStack Query 5 + Axios    | Gọi API, cache dữ liệu, tự làm mới token     |
| react-hook-form + zod       | Biểu mẫu và kiểm tra dữ liệu nhập            |
| Tailwind CSS 4              | Giao diện theo design token                  |
| framer-motion, lucide-react | Hiệu ứng chuyển động, bộ icon                |
| dayjs                       | Định dạng ngày giờ tiếng Việt                |

### Backend

| Công nghệ                       | Mục đích                                                      |
| ------------------------------- | ------------------------------------------------------------- |
| Node.js 24 + Express 5          | REST API, CommonJS                                            |
| Prisma 6                        | ORM, migration, transaction                                   |
| zod                             | Kiểm tra body, params                                         |
| jsonwebtoken + bcrypt           | Access token, refresh token xoay vòng, băm mật khẩu           |
| multer                          | Nhận file upload, kiểm tra magic bytes                        |
| nodemailer                      | Gửi OTP và email thông báo qua SMTP                           |
| helmet, cors                    | Bảo vệ header, giới hạn nguồn gọi API                         |
| Gemini / API tương thích OpenAI | Dịch vụ AI cho chatbot, đổi nhà cung cấp bằng biến môi trường |

### Cơ sở dữ liệu, lưu trữ và DevOps

| Công nghệ              | Mục đích                                                          |
| ---------------------- | ----------------------------------------------------------------- |
| PostgreSQL (Supabase)  | 31 bảng, khóa ngoại, transaction                                  |
| Redis (tùy chọn)       | Cache API công khai, bộ đếm giới hạn tần suất dùng chung          |
| Local hoặc Cloudinary  | Ảnh bìa, ảnh đại diện, tài liệu, minh chứng thanh toán (riêng tư) |
| Docker, Docker Compose | Đóng gói và chạy toàn bộ hệ thống                                 |
| GitHub Actions         | Lint, build FE; kiểm tra schema Prisma                            |
| Swagger UI             | Tài liệu API sinh tự động tại `/api-docs`                         |
| Vercel, Render         | Triển khai frontend, backend                                      |

## 4. Kiến trúc hệ thống

Hệ thống theo mô hình Client–Server ba tầng. Dịch vụ AI, email và lưu trữ file chỉ do backend gọi, trình duyệt không giữ khóa bí mật nào.

```mermaid
flowchart TB
  U[Người dùng<br/>Khách · Học viên · Giáo viên · Admin] --> FE[Frontend React SPA<br/>Vercel]
  FE -- HTTPS · REST JSON · JWT --> BE

  subgraph BE[Backend Node.js + Express · Render]
    direction TB
    MW[Middleware<br/>xác thực JWT · phân quyền · zod · rate limit · upload] --> RT[Route + Controller]
    RT --> SV[Service<br/>nghiệp vụ · kiểm tra quyền sở hữu]
    SV --> RP[Repository<br/>Prisma]
  end

  RP --> DB[(PostgreSQL<br/>Supabase)]
  SV --> RD[(Redis<br/>cache · rate limit)]
  SV --> AI[Dịch vụ AI<br/>Gemini / OpenAI-compatible]
  SV --> MAIL[SMTP<br/>OTP · thông báo]
  SV --> ST[Lưu trữ file<br/>Local / Cloudinary]
```

### Các tầng backend

| Tầng       | File                                 | Trách nhiệm                                           |
| ---------- | ------------------------------------ | ----------------------------------------------------- |
| Route      | `routes/{module}Routes.js`           | Gắn URL, validate, middleware xác thực và phân quyền  |
| Controller | `controllers/{module}Controller.js`  | Nhận request, gọi service, trả response               |
| Service    | `services/{module}Service.js`        | Toàn bộ nghiệp vụ, transaction, kiểm tra quyền sở hữu |
| Repository | `repositories/{module}Repository.js` | Chỉ lệnh Prisma                                       |
| Validator  | `validators/{module}Validator.js`    | Zod schema cho body, query, params                    |

Backend gồm 19 module, mount tại `/api/<module>`: auth, account, teacher, admin, category, course, resource, enrollment, coupon, invoice, review, comment, exam, submission, chatbot, recommendation, report, notification, learning.

### Nguyên tắc thiết kế

- **Backend là nơi chặn quyền thật:** mọi route quản trị qua `authenticate`, `authorize` và `requirePermission`; ẩn nút ở FE chỉ để giao diện gọn.
- **Toàn vẹn dữ liệu tiền:** tạo đơn, hóa đơn và tăng lượt mã giảm giá trong cùng một transaction; duyệt thanh toán khóa dòng để chống xử lý trùng.
- **AI không được bịa:** AI chỉ chọn trong danh sách khóa có thật do hệ thống đưa vào, kết quả được đối chiếu lại; không gửi thông tin cá nhân của học viên.
- **Dữ liệu nhạy cảm được bảo vệ:** ảnh minh chứng chỉ xem qua API có kiểm tra quyền; đáp án đúng không trả về khi đang thi; link lớp học chỉ trả cho học viên đã thanh toán.
- **Thông báo là phần phụ:** lỗi tạo thông báo hoặc gửi email không làm hỏng nghiệp vụ chính.

## 5. Cấu trúc dự án

```text
RoadStudy/
├── BE_RStudy/                 # Backend (Express + Prisma)
│   ├── prisma/                # schema.prisma, migrations/, seed.js
│   ├── src/
│   │   ├── config/            # database, ai, redis
│   │   ├── constants/         # permissions, enum dùng chung
│   │   ├── middlewares/       # auth, permission, validate, upload, rate limit, errorHandler
│   │   ├── routes/ controllers/ services/ repositories/ validators/
│   │   ├── utils/             # AppError, response, pagination, storage, cache, jwt
│   │   ├── docs/              # sinh OpenAPI cho Swagger
│   │   └── app.js
│   ├── scripts/               # dọn file thừa, chuyển file sang Cloudinary, seed dữ liệu demo
│   ├── tests/                 # script Node gọi HTTP vào server thật
│   └── docs/                  # api-spec.md, enum.md
├── FE_RStudy/                 # Frontend (React + Vite)
│   └── src/
│       ├── api/               # axiosClient + một file cho mỗi module BE
│       ├── components/        # ui/, common/, chatbot/, manage/, layout và guard
│       ├── constants/ context/ hooks/ utils/
│       ├── pages/             # auth/, student/, teacher/, admin/ và trang dùng chung
│       └── routes/AppRoutes.jsx
├── .github/workflows/ci.yml
├── docker-compose.yml
├── SETUP.md                   # Hướng dẫn cài đặt chi tiết
├── PRODUCT.md                 # Mục tiêu sản phẩm, người dùng
└── DESIGN_SYSTEM.md           # Token màu, component, motion
```

| Thư mục           | Mô tả                                               |
| ----------------- | --------------------------------------------------- |
| `BE_RStudy/`      | REST API, nghiệp vụ, Prisma schema, migration, test |
| `FE_RStudy/`      | Giao diện cho 4 nhóm người dùng                     |
| `BE_RStudy/docs/` | Đặc tả API (nguồn chuẩn cho FE và BE), giá trị enum |

## 6. Cài đặt và chạy dự án

Hướng dẫn đầy đủ (biến môi trường, Docker, xử lý lỗi) ở [SETUP.md](SETUP.md). Phần dưới là cách chạy nhanh.

### 6.1. Yêu cầu

- Node.js 24 và npm
- Cơ sở dữ liệu PostgreSQL (ví dụ một project Supabase)
- Docker Desktop (nếu chạy bằng Docker)
- Khóa API dịch vụ AI (Gemini hoặc dịch vụ tương thích OpenAI như Groq), tài khoản SMTP để gửi OTP

### 6.2. Clone repository

```bash
git clone https://github.com/NamIvsb02/RoadStudy_Project.git
cd RoadStudy_Project
```

### 6.3. Cấu hình biến môi trường

```bash
cp BE_RStudy/.env.example BE_RStudy/.env
cp FE_RStudy/.env.example FE_RStudy/.env
```

| Nhóm biến (backend)                                             | Ý nghĩa                                  |
| --------------------------------------------------------------- | ---------------------------------------- |
| `DATABASE_URL`, `DIRECT_URL`                                    | Kết nối PostgreSQL (pooler và trực tiếp) |
| `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`                       | Khóa ký token                            |
| `CORS_ORIGIN`                                                   | Địa chỉ frontend được gọi API            |
| `AI_PROVIDER`, `GEMINI_API_KEY` hoặc `AI_API_KEY`, `AI_MODEL`   | Dịch vụ AI cho chatbot                   |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`              | Gửi email OTP và thông báo               |
| `PAYMENT_BANK_ID`, `PAYMENT_ACCOUNT_NO`, `PAYMENT_ACCOUNT_NAME` | Tài khoản nhận tiền để sinh mã QR        |
| `STORAGE_DRIVER`, `CLOUDINARY_*`                                | Lưu file local hoặc Cloudinary           |
| `REDIS_URL` (tùy chọn)                                          | Cache và giới hạn tần suất dùng chung    |

Frontend chỉ cần `VITE_API_URL` (ví dụ `http://localhost:5000/api`) và `VITE_ASSET_URL` (ví dụ `http://localhost:5000`).

> Không commit file `.env`. Chỉ commit `.env.example` với giá trị giữ chỗ.

### 6.4. Khởi tạo cơ sở dữ liệu (chỉ khi dùng database mới)

```bash
cd BE_RStudy
npm install
npx prisma migrate deploy
npx prisma db seed
```

> Nếu dùng chung database của nhóm thì **không** chạy migrate hay seed, chỉ chạy `npx prisma generate`.

### 6.5. Chạy khi phát triển

```bash
# Terminal 1: backend
cd BE_RStudy
npm install
npm run dev

# Terminal 2: frontend
cd FE_RStudy
npm install
npm run dev
```

### 6.6. Chạy bằng Docker

```bash
docker compose up -d --build
# Bật thêm Redis (cần REDIS_PASSWORD và REDIS_URL, xem SETUP.md)
docker compose --profile redis up -d --build
```

Xem log và dừng hệ thống:

```bash
docker compose logs -f backend
docker compose down
```

### 6.7. Truy cập dịch vụ

| Dịch vụ       | Địa chỉ                        |
| ------------- | ------------------------------ |
| Frontend      | http://localhost:5173          |
| Backend API   | http://localhost:5000/api      |
| Kiểm tra sống | http://localhost:5000/health   |
| Swagger UI    | http://localhost:5000/api-docs |

### 6.8. Tài khoản mẫu

Sau khi seed, các tài khoản dùng chung mật khẩu `Password123!`:

| Vai trò       | Email                  |
| ------------- | ---------------------- |
| Leader        | `leader@roadstudy.vn`  |
| Quản trị viên | `admin@roadstudy.vn`   |
| Giáo viên     | `teacher@roadstudy.vn` |
| Học viên      | `student@roadstudy.vn` |

### 6.9. Kiểm thử

```bash
# Frontend
cd FE_RStudy && npm run lint && npm run build

# Backend: bật server trước, rồi chạy từng file test
cd BE_RStudy && npm run dev
node tests/<module>.test.js       # ví dụ: node tests/chatbot.test.js
node tests/swagger.test.js        # kiểm tra route khớp api-spec.md (tự bật server)
```

## 7. CI/CD và bảo mật

**GitHub Actions** (`.github/workflows/ci.yml`) chạy khi push lên nhánh `feature/**` và khi mở pull request vào `main`:

- **Frontend:** `npm ci`, `npm run lint`, `npm run build`, `npm audit`.
- **Backend:** `npm ci`, `npx prisma validate`, `npx prisma generate`, `npm audit`.

**Triển khai:** frontend trên Vercel, backend trên Render; cả hai tự triển khai lại khi nhánh chính có commit mới.

**Bảo mật:**

| Biện pháp          | Chi tiết                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| Xác thực           | Access token 15 phút, refresh token 7 ngày xoay vòng; OTP 6 số hết hạn 10 phút, sai tối đa 5 lần |
| Phân quyền         | Theo vai trò và 8 quyền chức năng; quyền đọc từ DB mỗi request nên thu hồi có hiệu lực ngay      |
| Giới hạn tần suất  | Đăng nhập, OTP, ghi nội dung, upload, chatbot (6 tin/phút, 50 tin/24 giờ)                        |
| Upload             | Kiểm tra loại file bằng magic bytes; minh chứng thanh toán lưu riêng tư                          |
| Mật khẩu và bí mật | Băm bằng bcrypt; khóa API chỉ nằm ở biến môi trường của backend                                  |
| Prompt AI          | Lời người dùng đặt trong khối rào, mô hình được dặn không làm theo chỉ dẫn bên trong             |

## 8. Tài liệu dự án

| Tài liệu                                  | Nội dung                                               |
| ----------------------------------------- | ------------------------------------------------------ |
| [SETUP.md](SETUP.md)                      | Cài đặt, biến môi trường, Docker, migration, xử lý lỗi |
| [PRODUCT.md](PRODUCT.md)                  | Mục tiêu sản phẩm, nhóm người dùng                     |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)      | Màu, typography, component, motion, responsive         |
| [api-spec.md](BE_RStudy/docs/api-spec.md) | Đặc tả toàn bộ API (nguồn sinh Swagger)                |
| [enum.md](BE_RStudy/docs/enum.md)         | Trạng thái, enum, loại thông báo                       |

## 9. Thành viên dự án

Giảng viên hướng dẫn: **ThS. Võ Huỳnh Trâm**

| Thành viên         | Vai trò     |
| ------------------ | ----------- |
| Võ Thành Nam       | Trưởng nhóm |
| Nguyễn Hoàng Khang | Thành viên  |
| Dương Hoàng Huynh  | Thành viên  |

## 10. Định hướng phát triển

- Tích hợp cổng thanh toán trực tuyến để tự động xác nhận giao dịch và hoàn tiền.
- Theo dõi tiến độ học, giáo viên xem danh sách học viên, thống kê doanh thu cho quản trị viên.
- Nhật ký thao tác quản trị; cấu hình hệ thống và AI trên giao diện.
- Huấn luyện mô hình gợi ý từ dữ liệu hành vi và đánh giá của học viên.
- Thêm loại câu hỏi ngoài trắc nghiệm và cơ chế chống gian lận khi thi.
- Thông báo thời gian thực, ứng dụng di động, hỗ trợ đa ngôn ngữ.

## 11. Giấy phép

Dự án được thực hiện cho mục đích học tập trong khuôn khổ niên luận tại Đại học Cần Thơ, hiện chưa gắn giấy phép mã nguồn mở.

<div align="center">

**RoadStudy** · Tìm đúng khóa học, bắt đầu hành trình học tập của bạn

</div>
