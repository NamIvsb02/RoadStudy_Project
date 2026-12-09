# Graph Report - RoadStudy  (2026-12-06)

## Corpus Check
- 454 files · ~201,646 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 26 file(s) not represented in the graph (top: (none) 17, .example 2, .css 2)

## Summary
- 2458 nodes · 7578 edges · 103 communities (94 shown, 9 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 444 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5f437074`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- Initial Database Migration
- TextField
- FE_RStudy/package.json
- Button.jsx
- cache.js
- formatResponse
- recommendationService.js
- ExamRoom.jsx
- courseService.js
- ChatPanel.jsx
- @prisma/client
- openapi.js
- invoiceRepository.js
- account.test.js
- reviewRepository.js
- useAuth
- Comment Repository
- RegisterPage.jsx
- format.js
- ExamReviewPage.jsx
- couponService.js
- categoryService.js
- reportService.js
- notificationService.js
- storage.js
- LearnPage.jsx
- axiosClient.js
- useFetch
- roles.js
- permissionMiddleware.js
- react-router-dom
- adminService.js
- teacherService.js
- CourseExamTable.jsx
- database.js
- AppError
- invoiceService.js
- Exam Submission Grading
- PaymentPage.jsx
- Course Routes & Validation
- Exam Routes & Validation
- prisma
- app.js
- FormAlert
- Learning Routes & Validation
- authRepository.js
- steps
- accountService.js
- Review Routes & Validation
- examService.js
- BE_RStudy/package.json
- Auth Routes & Validation
- TeacherExamsPage.jsx
- categoryRoutes.js
- Submission Routes & Validation
- authMiddleware.js
- AppRoutes.jsx
- backend
- useFetch.js
- invoice.test.js
- cloudinary.integration.test.js
- invoiceRoutes.js
- course.public.test.js
- Course Tests
- @hookform/resolvers
- learningService.js
- reviewController.js
- ExamCountdown.jsx
- signAccessToken
- completeRefund
- mail.js
- exam.test.js
- HomeHero.jsx
- ResourceBrowser.jsx
- Test Auth Helpers
- package.json
- permissions
- accountRoutes.js
- CourseDetailPage.jsx
- authService.js
- CouponForm.jsx
- hash.js
- authMiddleware.js
- hardening.p2.test.js
- reportRoutes.js
- review.test.js
- AdminDashboardPage.jsx
- AdminCourseEditPage.jsx
- comment.test.js
- resourceRoutes.js
- scripts
- ProfileForm.jsx
- ref_zod
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `AppError` - 148 edges
2. `formatResponse()` - 132 edges
3. `react` - 126 edges
4. `useFetch()` - 85 edges
5. `Button()` - 79 edges
6. `react-router-dom` - 78 edges
7. `useAuth()` - 73 edges
8. `ROUTES` - 65 edges
9. `AppRoutes()` - 54 edges
10. `FormAlert()` - 53 edges

## Surprising Connections (you probably didn't know these)
- `updateAvatar()` --calls--> `updateAvatarIfCurrent()`  [EXTRACTED]
  BE_RStudy/src/services/accountService.js → BE_RStudy/src/repositories/accountRepository.js
- `sendOtp()` --calls--> `createOtp()`  [EXTRACTED]
  BE_RStudy/src/services/authService.js → BE_RStudy/src/repositories/authRepository.js
- `sendOtp()` --calls--> `findLatestOtp()`  [EXTRACTED]
  BE_RStudy/src/services/authService.js → BE_RStudy/src/repositories/authRepository.js
- `completeRefund()` --calls--> `updateRegistration()`  [EXTRACTED]
  BE_RStudy/src/services/invoiceService.js → BE_RStudy/src/repositories/invoiceRepository.js
- `handle()` --calls--> `formatResponse()`  [EXTRACTED]
  BE_RStudy/src/controllers/notificationController.js → BE_RStudy/src/utils/response.js

## Import Cycles
- None detected.

## Communities (103 total, 9 thin omitted)

### Community 0 - "Button"
Cohesion: 0.14
Nodes (24): NoteForm(), ProofImage(), ReportDialog(), ReportForm(), schema, Button(), SIZES, VARIANTS (+16 more)

### Community 1 - "Initial Database Migration"
Cohesion: 0.05
Nodes (68): "Account", Account_email_key, "Administrator", Administrator_accountId_key, "AiConversation", "AiMessage", AiMessage_conversationId_idx, "AnswerOption" (+60 more)

### Community 2 - "TextField"
Cohesion: 0.21
Nodes (15): FormField(), inputClass(), PasswordInput, TextField, fetchCategories(), useCategories(), CommonRegisterFields(), LoginPage() (+7 more)

### Community 3 - "FE_RStudy/package.json"
Cohesion: 0.06
Nodes (47): dependencies, axios@^1.20.0, dayjs@^1.11.23, framer-motion@^14.9.1, @hookform/resolvers@^6.0.2, lucide-react@^1.68.0, react@^19.2.8, react-dom@^19.2.8 (+39 more)

### Community 4 - "Button.jsx"
Cohesion: 0.27
Nodes (8): invoiceApi, LoadingContext, useGlobalLoading(), useProofImage(), PaymentActions(), canRefundPaid(), ALLOWED, react

### Community 5 - "cache.js"
Cohesion: 0.05
Nodes (58): shutdown(), checkHealth(), close(), isEnabled(), isReady(), key(), Redis, url (+50 more)

### Community 6 - "formatResponse"
Cohesion: 0.06
Nodes (77): changeStatus(), list(), updateAvatar(), getConversation(), listConversations(), sendMessage(), create(), currentUser() (+69 more)

### Community 7 - "recommendationService.js"
Cohesion: 0.06
Nodes (66): AiError, buildOpenAiBody(), callGemini(), callOpenAiCompatible(), describeConfig(), failIfNotOk(), generateJson(), getConfig() (+58 more)

### Community 8 - "ExamRoom.jsx"
Cohesion: 0.38
Nodes (6): secondsLeft(), useCountdown(), ExamTakePage(), ExamRoom(), toList(), QuestionCard()

### Community 9 - "courseService.js"
Cohesion: 0.06
Nodes (62): approve(), changeStatus(), create(), getAdminById(), getAdminList(), getMyById(), getMyList(), getMyStudents() (+54 more)

### Community 10 - "ChatPanel.jsx"
Cohesion: 0.21
Nodes (12): ChatInput(), ChatPanel(), followUpsFor(), SUGGESTIONS, TypingIndicator(), ChatSuggestions(), MessageBubble(), stepOf() (+4 more)

### Community 11 - "@prisma/client"
Cohesion: 0.13
Nodes (26): countPendingRefundByCourse(), countPendingRefundByRegistration(), createInvoice(), createRegistration(), db(), findById(), findCourseById(), findMine() (+18 more)

### Community 12 - "openapi.js"
Cohesion: 0.15
Nodes (23): buildOpenApi(), buildOperation(), ERROR_TEXT, fs, inspect(), LIMITERS, listRoutes(), METHODS (+15 more)

### Community 13 - "invoiceRepository.js"
Cohesion: 0.22
Nodes (18): countPendingRefundByRegistration(), createSupportRequest(), db(), findInvoiceById(), invoiceInclude, lockStudent(), studentSelect, supportInclude (+10 more)

### Community 14 - "account.test.js"
Cohesion: 0.57
Nodes (6): call(), callBoth(), check(), expectAllowed(), expectBlocked(), main()

### Community 15 - "reviewRepository.js"
Cohesion: 0.09
Nodes (36): { ContentStatus, ReviewStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createResponse(), createReview(), findActiveRegistration(), findAnyReviewByStudentAndCourse(), findCourseForReview() (+28 more)

### Community 16 - "useAuth"
Cohesion: 0.12
Nodes (30): AuthLayout(), ChatWidget(), GuestPrompt(), BottomNav(), Footer(), Header(), NotificationBell(), SHAKE (+22 more)

### Community 17 - "Comment Repository"
Cohesion: 0.11
Nodes (6): authorSelect, commentSelect, { ContentStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, replySelect

### Community 18 - "RegisterPage.jsx"
Cohesion: 0.13
Nodes (19): authApi, AuthIllustration(), AuthShell(), stepSlide, commonShape, forgotPasswordSchema, GENDERS, loginSchema (+11 more)

### Community 19 - "format.js"
Cohesion: 0.08
Nodes (33): adminApi, ChatCourseCard(), CourseCover(), SearchSuggestions(), StatusRow(), StatusBadge(), TONES, GENDER_LABELS (+25 more)

### Community 20 - "ExamReviewPage.jsx"
Cohesion: 0.20
Nodes (21): examApi, submissionApi, BackButton(), ResultBadge(), useFetch(), AttemptHistory(), ExamDetailPage(), InfoItem() (+13 more)

### Community 21 - "couponService.js"
Cohesion: 0.13
Nodes (28): countInvoices(), countStudentUsage(), create(), db(), decrementUsedCount(), findByCode(), findById(), findCourseById() (+20 more)

### Community 22 - "categoryService.js"
Cohesion: 0.12
Nodes (29): changeStatus(), create(), getAdminById(), getAdminList(), getPublicById(), getPublicList(), remove(), update() (+21 more)

### Community 23 - "reportService.js"
Cohesion: 0.17
Nodes (19): create(), findAndCount(), findById(), findOpenDuplicate(), findTarget(), include, OPEN_STATUSES, resolveViolation() (+11 more)

### Community 24 - "notificationService.js"
Cohesion: 0.12
Nodes (29): handle(), list, markAllRead, markRead, unreadCount, countUnread(), create(), createMany() (+21 more)

### Community 25 - "storage.js"
Cohesion: 0.14
Nodes (27): updateAvatar(), create(), baseFolder(), crypto, driver(), EXTENSIONS, fs, getCloudinary() (+19 more)

### Community 26 - "LearnPage.jsx"
Cohesion: 0.17
Nodes (17): MainNav(), COURSES_ITEM, examPathFor(), getMenuItems(), getNavItems(), HOME_ITEM, MY_COURSES_ITEM, RESOURCES_ITEM (+9 more)

### Community 27 - "axiosClient.js"
Cohesion: 0.08
Nodes (26): AUTH_LOGOUT_EVENT, NO_REFRESH_URLS, chatbotApi, notificationApi, recommendationApi, App(), GlobalLoadingOverlay(), OverlayContent() (+18 more)

### Community 28 - "useFetch"
Cohesion: 0.11
Nodes (33): ChatHistory(), CourseCard(), Card(), COURSE_GRID_CLASS, CourseCardSkeleton(), CourseGrid(), EmptyState(), ErrorState() (+25 more)

### Community 29 - "roles.js"
Cohesion: 0.29
Nodes (11): commentApi, reviewApi, ContentForm(), InlineConfirmDelete(), ReportButton(), REPORTERS, ROLES, CommentItem() (+3 more)

### Community 30 - "permissionMiddleware.js"
Cohesion: 0.29
Nodes (7): router, base, changeStatusSchema, createCouponSchema, updateCouponSchema, validateCouponSchema, { z }

### Community 31 - "react-router-dom"
Cohesion: 0.20
Nodes (12): SOCIAL_ICONS, dropdown, tabIndicator, ROLE_HOME, ROUTES, ACCEPTED_TYPES, AvatarUploader(), ItemContent() (+4 more)

### Community 32 - "adminService.js"
Cohesion: 0.10
Nodes (34): createAdministrator(), getAdministrator(), getMe(), listAdministrators(), listSystemFunctions(), setAdministratorPermissions(), setAdministratorStatus(), administratorInclude (+26 more)

### Community 33 - "teacherService.js"
Cohesion: 0.14
Nodes (22): getMyStats(), getPublic(), listForAdmin(), listPublic(), setApproval(), findApprovalTarget(), findByAccountId(), findPublicById() (+14 more)

### Community 34 - "CourseExamTable.jsx"
Cohesion: 0.19
Nodes (20): Switch(), ACTION_DANGER, ACTION_LINK, ACTIONS, TABLE, TBODY, TD, TD_ACTION (+12 more)

### Community 35 - "database.js"
Cohesion: 0.17
Nodes (14): buildDatasourceUrl(), client, { PrismaClient }, PUBLIC_ACCOUNT_FIELDS, PUBLIC_MODELS, setParam(), WRITE_OPERATIONS, check() (+6 more)

### Community 36 - "AppError"
Cohesion: 0.18
Nodes (20): assertCanParticipate(), assertCourseOpen(), buildPagination(), { ContentStatus, CourseStatus, CategoryStatus, Role }, createComment(), createReply(), getVisibleCommentOrThrow(), getVisibleReplyOrThrow() (+12 more)

### Community 37 - "invoiceService.js"
Cohesion: 0.17
Nodes (17): getProof(), findInvoices(), findStudentIdByAccountId(), findSupportRequests(), buildPaymentInfo(), getById(), getProof(), INVOICE_STATUSES (+9 more)

### Community 39 - "Exam Submission Grading"
Cohesion: 0.14
Nodes (35): findExamBasic(), attemptInclude, closeAttempt(), countAttempts(), createAttempt(), db(), findAttemptById(), findExamForStart() (+27 more)

### Community 40 - "PaymentPage.jsx"
Cohesion: 0.21
Nodes (10): enrollmentApi, ACTIVE, PaymentPage(), getStage(), NOTICES, TONES, CURRENT, PaymentSteps() (+2 more)

### Community 41 - "Course Routes & Validation"
Cohesion: 0.11
Nodes (21): adminNeedsPermission(), adminOnly, checkCoursePermission, courseEditor, teacherOnly, categoryId, changeStatusSchema, courseName (+13 more)

### Community 42 - "Exam Routes & Validation"
Cohesion: 0.15
Nodes (17): adminNeedsPermission(), ALL, checkAdminPermission, MANAGER, changeStatusSchema, createExamSchema, createQuestionSchema, examShape (+9 more)

### Community 43 - "prisma"
Cohesion: 0.14
Nodes (11): prisma, include, call(), check(), main(), names(), call(), check() (+3 more)

### Community 44 - "app.js"
Cohesion: 0.14
Nodes (12): express@^5.2.1, app, cors, corsOrigins, express, helmet, morgan, path (+4 more)

### Community 45 - "FormAlert"
Cohesion: 0.14
Nodes (19): learningApi, dayFormatter, formatSessionTime(), fromInputValue(), inputFormatter, sessionState(), timeFormatter, toInputValue() (+11 more)

### Community 46 - "Learning Routes & Validation"
Cohesion: 0.16
Nodes (13): adminNeedsPermission(), checkAdminPermission, router, teacherOnly, courseIdParamSchema, createSessionSchema, httpsUrl, optionalUrl (+5 more)

### Community 47 - "authRepository.js"
Cohesion: 0.09
Nodes (30): changePassword(), logout(), me(), refresh(), resendOtp(), resetPassword(), verifyEmail(), ACCOUNT_SAFE_SELECT (+22 more)

### Community 48 - "steps"
Cohesion: 0.08
Nodes (30): defaults, env, runs-on, steps, run, DATABASE_URL, DIRECT_URL, VITE_API_URL (+22 more)

### Community 49 - "accountService.js"
Cohesion: 0.13
Nodes (16): updateProfile(), findByIdSafe(), LIST_SELECT, revokeAllRefreshTokens(), SAFE_SELECT, updateAvatarIfCurrent(), updateProfile(), updateStatus() (+8 more)

### Community 50 - "Review Routes & Validation"
Cohesion: 0.17
Nodes (13): router, studentOnly, teacherOnly, courseIdParamSchema, createReviewSchema, idParamSchema, listQuerySchema, ratingValue (+5 more)

### Community 51 - "examService.js"
Cohesion: 0.10
Nodes (40): CONFIRMED_REGISTRATION, countAttemptsByExams(), createExam(), createQuestion(), deleteExam(), deleteQuestion(), findCourseById(), findExamById() (+32 more)

### Community 52 - "BE_RStudy/package.json"
Cohesion: 0.07
Nodes (40): author, dependencies, cloudinary@^2.11.0, cors@^2.8.6, dotenv@^18.0.3, express-rate-limit@^8.7.5, helmet@^8.3.0, ioredis@^6.1.0 (+32 more)

### Community 53 - "Auth Routes & Validation"
Cohesion: 0.15
Nodes (17): authCredentialLimiter, authIpLimiter, contentWriteLimiter, { rateLimit, ipKeyGenerator }, express, router, changePasswordSchema, forgotPasswordSchema (+9 more)

### Community 54 - "TeacherExamsPage.jsx"
Cohesion: 0.17
Nodes (17): courseApi, toFormValues(), CourseSelect(), TableSkeleton(), AdminCourseEditPage(), AdminExamsPage(), fetchCourses(), AdminCourseActions() (+9 more)

### Community 55 - "categoryRoutes.js"
Cohesion: 0.13
Nodes (16): PERMISSIONS, adminOnly, router, express, router, categoryName, { CategoryStatus }, changeStatusSchema (+8 more)

### Community 56 - "Submission Routes & Validation"
Cohesion: 0.22
Nodes (11): adminNeedsPermission(), checkAdminPermission, router, answerSchema, answersField, saveAnswersSchema, startSchema, strictObject() (+3 more)

### Community 57 - "authMiddleware.js"
Cohesion: 0.16
Nodes (12): authenticate(), authorize(), optionalAuthenticate(), readToken(), router, router, router, verifyAccessToken() (+4 more)

### Community 58 - "AppRoutes.jsx"
Cohesion: 0.09
Nodes (37): ExamNewPage(), AccountsPage, AdminCategoriesPage, AdminCouponsPage, AdminCourseEditPage, AdminCoursesPage, AdminDashboardPage, AdminExamsPage (+29 more)

### Community 59 - "backend"
Cohesion: 0.06
Nodes (33): VITE_API_URL, VITE_ASSET_URL, build, container_name, env_file, environment, ports, restart (+25 more)

### Community 60 - "useFetch.js"
Cohesion: 0.13
Nodes (40): couponApi, ConfirmDialog(), DashboardPanel(), NoteDialog(), getPages(), Pagination(), STATUS_MAPS, AccountsFilterBar() (+32 more)

### Community 61 - "invoice.test.js"
Cohesion: 0.25
Nodes (10): call(), check(), crypto, fs, main(), path, png, pngForm() (+2 more)

### Community 62 - "cloudinary.integration.test.js"
Cohesion: 0.29
Nodes (11): bodies, call(), check(), DOCX_MIN, formOf(), httpStatus(), main(), PDF_MIN (+3 more)

### Community 63 - "invoiceRoutes.js"
Cohesion: 0.13
Nodes (19): buildUploader(), DOC_MIMES, hasValidSignature(), IMAGE_MIMES, multer, SIGNATURES, adminNeedsPermission(), canHandlePayment (+11 more)

### Community 64 - "course.public.test.js"
Cohesion: 0.33
Nodes (9): call(), check(), ids(), KEY, list(), main(), sameOrder(), sameSet() (+1 more)

### Community 65 - "Course Tests"
Cohesion: 0.31
Nodes (9): ADMIN, call(), check(), ids(), main(), makeTeacher(), stamp, STUDENT (+1 more)

### Community 66 - "@hookform/resolvers"
Cohesion: 0.30
Nodes (8): schema, StarRating(), STARS, FieldError(), MyReviewBox(), ReviewForm(), schema, @hookform/resolvers

### Community 67 - "learningService.js"
Cohesion: 0.38
Nodes (9): assertCanView(), assertTimes(), createSession(), formatTime(), getLearning(), loadSession(), removeSession(), updateLearning() (+1 more)

### Community 68 - "reviewController.js"
Cohesion: 0.36
Nodes (9): create(), currentUser(), getMine(), listByCourse(), parseListQuery(), removeResponse(), respond(), update() (+1 more)

### Community 69 - "ExamCountdown.jsx"
Cohesion: 0.33
Nodes (6): UPCOMING_EXAMS, CountdownCard(), ExamCountdown(), getParts(), pad(), TONES

### Community 70 - "signAccessToken"
Cohesion: 0.12
Nodes (26): createRefreshToken(), issueTokenPair(), sha256(), jwt, parseDurationToMs(), signAccessToken(), signRefreshToken(), call() (+18 more)

### Community 71 - "completeRefund"
Cohesion: 0.57
Nodes (8): findSupportRequestById(), updateSupportIfStatus(), approveRefund(), completeRefund(), loadRequest(), notify(), rejectRefund(), toRequestDto()

### Community 72 - "mail.js"
Cohesion: 0.40
Nodes (4): nodemailer@^10.1.2, hasSmtpConfig, nodemailer, nodemailer

### Community 73 - "exam.test.js"
Cohesion: 0.46
Nodes (7): call(), check(), correctOf(), leaksAnswer(), main(), makeQ(), wrongOf()

### Community 75 - "HomeHero.jsx"
Cohesion: 0.06
Nodes (51): Reveal(), RoadPath(), SHAPES, SearchBox(), SectionHeader(), TYPES, FAQ_ITEMS, accordion (+43 more)

### Community 76 - "ResourceBrowser.jsx"
Cohesion: 0.17
Nodes (16): resourceApi, FilterPanel(), FilterRadioList(), FilterSection(), useDebouncedValue(), CourseFilterSidebar(), PRICE_PRESETS, priceLabel() (+8 more)

### Community 77 - "Test Auth Helpers"
Cohesion: 0.14
Nodes (20): check(), main(), put(), stamp, call(), check(), crypto, main() (+12 more)

### Community 78 - "package.json"
Cohesion: 0.67
Nodes (3): devDependencies, prettier@^3.10.1, prettier

### Community 79 - "permissions"
Cohesion: 0.22
Nodes (8): hooks, PreToolUse, SessionStart, permissions, allow, ask, deny, $schema

### Community 89 - "accountRoutes.js"
Cohesion: 0.19
Nodes (11): loadAdmin(), requireAdmin(), requireLeader(), requirePermission(), express, manageAccounts, router, router (+3 more)

### Community 90 - "CourseDetailPage.jsx"
Cohesion: 0.29
Nodes (8): LoadingState(), ScrollProgress(), useMyRegistration(), CommentSection(), CourseEnrollBox(), CourseHero(), EnrollPanel(), CourseDetailPage()

### Community 91 - "authService.js"
Cohesion: 0.13
Nodes (22): sendMail(), forgotPassword(), login(), register(), crypto, createStudentAccount(), createTeacherAccount(), findByEmail() (+14 more)

### Community 92 - "CouponForm.jsx"
Cohesion: 0.38
Nodes (8): CouponForm(), couponSchema, EMPTY_COUPON, isNumber(), toBody(), toFormValues(), toIso(), vnDate

### Community 93 - "hash.js"
Cohesion: 0.14
Nodes (16): bcrypt@^6.0.0, @prisma/client@^6.19.3, CATEGORIES, getDates(), main(), prisma, { PrismaClient }, TEACHERS (+8 more)

### Community 95 - "authMiddleware.js"
Cohesion: 0.16
Nodes (12): validate(), router, writers, router, content, contentBodySchema, courseIdParamSchema, idParamSchema (+4 more)

### Community 96 - "hardening.p2.test.js"
Cohesion: 0.14
Nodes (17): call(), check(), fs, main(), path, PNG, proofForm(), tokenOf() (+9 more)

### Community 97 - "reportRoutes.js"
Cohesion: 0.33
Nodes (7): adminOnly, router, createReportSchema, idParamSchema, processReportSchema, rejectReportSchema, { z }

### Community 98 - "review.test.js"
Cohesion: 0.39
Nodes (8): authHeaders(), call(), check(), ids(), main(), sameOrder(), sleep(), stamp

### Community 100 - "AdminDashboardPage.jsx"
Cohesion: 0.14
Nodes (18): accountApi, axiosClient, categoryApi, reportApi, teacherApi, StatCard(), AdminDashboardPage(), CountCard() (+10 more)

### Community 102 - "AdminCourseEditPage.jsx"
Cohesion: 0.22
Nodes (12): CourseForm(), courseSchema, EDITABLE_STATUSES, EMPTY_COURSE, isNumber(), toCourseBody(), loadImage(), toCoverFile() (+4 more)

### Community 103 - "comment.test.js"
Cohesion: 0.48
Nodes (6): call(), check(), ids(), main(), sleep(), stamp

### Community 104 - "resourceRoutes.js"
Cohesion: 0.31
Nodes (6): adminNeedsPermission(), checkAdminPermission, router, createResourceSchema, idParamSchema, { z }

### Community 107 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, db:generate, db:migrate, db:studio, dev, postinstall, start, test

### Community 109 - "ProfileForm.jsx"
Cohesion: 0.16
Nodes (15): ToastContext, useToast(), ChangePasswordForm(), ProfileForm(), ProfileInfo(), toFormValues(), toNull(), toPayload() (+7 more)

### Community 111 - "ref_zod"
Cohesion: 0.28
Nodes (10): ExamForm(), EMPTY_QUESTION(), examSchema, isNumber(), numberField(), optionSchema, questionSchema, toExamBody() (+2 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Button.jsx` to `Button`, `TextField`, `FE_RStudy/package.json`, `ExamRoom.jsx`, `ChatPanel.jsx`, `useAuth`, `RegisterPage.jsx`, `format.js`, `ExamReviewPage.jsx`, `LearnPage.jsx`, `axiosClient.js`, `useFetch`, `roles.js`, `react-router-dom`, `CourseExamTable.jsx`, `PaymentPage.jsx`, `FormAlert`, `TeacherExamsPage.jsx`, `AppRoutes.jsx`, `useFetch.js`, `@hookform/resolvers`, `ExamCountdown.jsx`, `HomeHero.jsx`, `ResourceBrowser.jsx`, `CourseDetailPage.jsx`, `CouponForm.jsx`, `AdminCourseEditPage.jsx`, `ProfileForm.jsx`, `ref_zod`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.1365079365079365 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `formatResponse`, `recommendationService.js`, `courseService.js`, `@prisma/client`, `invoiceRepository.js`, `reviewRepository.js`, `couponService.js`, `categoryService.js`, `reportService.js`, `notificationService.js`, `storage.js`, `adminService.js`, `teacherService.js`, `database.js`, `invoiceService.js`, `Exam Submission Grading`, `authRepository.js`, `accountService.js`, `examService.js`, `authMiddleware.js`, `invoiceRoutes.js`, `learningService.js`, `reviewController.js`, `completeRefund`, `accountRoutes.js`, `authService.js`, `authMiddleware.js`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `Initial Database Migration` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `hash.js` to `database.js`, `AppError`, `invoiceService.js`, `formatResponse`, `Exam Submission Grading`, `courseService.js`, `Course Routes & Validation`, `@prisma/client`, `reviewRepository.js`, `Comment Repository`, `examService.js`, `BE_RStudy/package.json`, `couponService.js`, `categoryService.js`, `reportService.js`, `categoryRoutes.js`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `FE_RStudy/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0563265306122449 - nodes in this community are weakly interconnected._
- **Should `cache.js` be split into smaller, more focused modules?**
  _Cohesion score 0.054773082942097026 - nodes in this community are weakly interconnected._