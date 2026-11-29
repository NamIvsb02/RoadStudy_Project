# Graph Report - RoadStudy  (2026-11-30)

## Corpus Check
- 451 files · ~206,966 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: (none) 17, .example 2, .css 2)

## Summary
- 2436 nodes · 7573 edges · 106 communities (98 shown, 8 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 441 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ff987984`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- buildPaginationMeta
- Initial Database Migration
- axiosClient.js
- FE_RStudy/package.json
- chatbotRepository.js
- cache.js
- formatResponse
- recommendationService.js
- ExamReviewPage.jsx
- courseService.js
- ChatPanel.jsx
- @prisma/client
- openapi.js
- invoiceRepository.js
- prisma
- reviewRepository.js
- navItems.js
- Comment Repository
- react
- commentController.js
- ExamForm.jsx
- couponService.js
- AppError
- reportService.js
- notificationService.js
- storage.js
- courseRepository.js
- SoftLogoCanvas.jsx
- EmptyState
- react
- permissionMiddleware.js
- useAuth
- adminService.js
- teacherService.js
- CourseExamTable.jsx
- database.js
- CourseLearningPage.jsx
- recommendationRepository.js
- Learning Sessions Backend
- Exam Submission Grading
- motion.js
- Course Routes & Validation
- Exam Routes & Validation
- PermissionsPage.jsx
- completeRefund
- sessionFormat.js
- Learning Routes & Validation
- AppError
- steps
- accountService.js
- Review Routes & Validation
- examService.js
- dependencies
- Auth Routes & Validation
- TeacherExamsPage.jsx
- categoryRoutes.js
- Submission Routes & Validation
- app.js
- AppRoutes.jsx
- backend
- useFetch.js
- invoice.test.js
- invoiceService.js
- invoiceRoutes.js
- course.public.test.js
- Course Tests
- format.js
- BE_RStudy/package.json
- reviewController.js
- swagger.test.js
- security.p0.test.js
- ToastContext.jsx
- couponController.js
- exam.test.js
- dependencies
- ResourceBrowser.jsx
- Test Auth Helpers
- package.json
- permissions
- @tanstack/react-query
- generateJson
- PaymentDetailDialog.jsx
- AdminCourseEditPage.jsx
- CouponForm.jsx
- seed-courses.js
- cancelRegistrationTx
- authMiddleware.js
- reportRoutes.js
- AdminDashboardPage.jsx
- vite.config.js
- comment.test.js
- resourceRoutes.js
- scripts
- App.jsx
- dotenv
- scripts
- ref_zod
- listByExam
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `AppError` - 166 edges
2. `formatResponse()` - 131 edges
3. `react` - 125 edges
4. `useFetch()` - 83 edges
5. `Button()` - 79 edges
6. `react-router-dom` - 77 edges
7. `useAuth()` - 73 edges
8. `ROUTES` - 64 edges
9. `FormAlert()` - 53 edges
10. `AppRoutes()` - 53 edges

## Surprising Connections (you probably didn't know these)
- `getProof()` --calls--> `getProof()`  [EXTRACTED]
  BE_RStudy/src/controllers/invoiceController.js → BE_RStudy/src/services/invoiceService.js
- `recommend()` --calls--> `findStudentEnrolledCourses()`  [EXTRACTED]
  BE_RStudy/src/services/recommendationService.js → BE_RStudy/src/repositories/recommendationRepository.js
- `PaymentPage()` --calls--> `BackButton()`  [EXTRACTED]
  FE_RStudy/src/pages/payment/PaymentPage.jsx → FE_RStudy/src/components/common/BackButton.jsx
- `PaymentPage()` --calls--> `ErrorState()`  [EXTRACTED]
  FE_RStudy/src/pages/payment/PaymentPage.jsx → FE_RStudy/src/components/common/ErrorState.jsx
- `PaymentPage()` --calls--> `PageSkeleton()`  [EXTRACTED]
  FE_RStudy/src/pages/payment/PaymentPage.jsx → FE_RStudy/src/components/common/PageSkeleton.jsx

## Import Cycles
- None detected.

## Communities (106 total, 8 thin omitted)

### Community 0 - "buildPaginationMeta"
Cohesion: 0.10
Nodes (33): list(), getConversation(), listConversations(), sendMessage(), cancel(), create(), getMine(), listMine() (+25 more)

### Community 1 - "Initial Database Migration"
Cohesion: 0.05
Nodes (68): "Account", Account_email_key, "Administrator", Administrator_accountId_key, "AiConversation", "AiMessage", AiMessage_conversationId_idx, "AnswerOption" (+60 more)

### Community 2 - "axiosClient.js"
Cohesion: 0.12
Nodes (16): AUTH_LOGOUT_EVENT, axiosClient, NO_REFRESH_URLS, categoryApi, couponApi, notificationApi, resourceApi, reviewApi (+8 more)

### Community 3 - "FE_RStudy/package.json"
Cohesion: 0.15
Nodes (19): devDependencies, eslint@^10.10.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.6, globals@^17.12.0, @types/react@^19.2.18, @types/react-dom@^19.2.7 (+11 more)

### Community 4 - "chatbotRepository.js"
Cohesion: 0.19
Nodes (19): countRecentStudentMessages(), createAiMessage(), createConversation(), createStudentMessage(), db(), findConversationById(), findConversations(), findMessages() (+11 more)

### Community 5 - "cache.js"
Cohesion: 0.05
Nodes (63): shutdown(), checkHealth(), close(), isEnabled(), isReady(), key(), Redis, url (+55 more)

### Community 6 - "formatResponse"
Cohesion: 0.08
Nodes (40): updateAvatar(), updateProfile(), changePassword(), forgotPassword(), login(), me(), refresh(), register() (+32 more)

### Community 7 - "recommendationService.js"
Cohesion: 0.22
Nodes (21): answerSchema, extractionSchema, extractNeed(), formatDate(), formatHistory(), formatVnd(), handleCompare(), handleQuestion() (+13 more)

### Community 8 - "ExamReviewPage.jsx"
Cohesion: 0.15
Nodes (24): submissionApi, PageSkeleton(), ResultBadge(), secondsLeft(), useCountdown(), AttemptHistory(), ExamDetailPage(), InfoItem() (+16 more)

### Community 9 - "courseService.js"
Cohesion: 0.10
Nodes (40): approve(), changeStatus(), create(), getAdminById(), getAdminList(), getMyById(), getMyList(), getPublicById() (+32 more)

### Community 10 - "ChatPanel.jsx"
Cohesion: 0.19
Nodes (13): chatbotApi, ChatInput(), ChatPanel(), followUpsFor(), SUGGESTIONS, TypingIndicator(), ChatSuggestions(), MessageBubble() (+5 more)

### Community 11 - "@prisma/client"
Cohesion: 0.16
Nodes (22): countPendingRefundByCourse(), countPendingRefundByRegistration(), createInvoice(), createRegistration(), db(), findById(), findCourseById(), findMine() (+14 more)

### Community 12 - "openapi.js"
Cohesion: 0.16
Nodes (14): version, buildOperation(), ERROR_TEXT, fs, inspect(), LIMITERS, METHODS, moduleOrder() (+6 more)

### Community 13 - "invoiceRepository.js"
Cohesion: 0.24
Nodes (16): countPendingRefundByRegistration(), createSupportRequest(), db(), findInvoiceById(), invoiceInclude, lockStudent(), studentSelect, supportInclude (+8 more)

### Community 14 - "prisma"
Cohesion: 0.10
Nodes (33): prisma, consumeCoupon(), jwt, signAccessToken(), call(), callBoth(), check(), expectAllowed() (+25 more)

### Community 15 - "reviewRepository.js"
Cohesion: 0.09
Nodes (36): { ContentStatus, ReviewStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createResponse(), createReview(), findActiveRegistration(), findAnyReviewByStudentAndCourse(), findCourseForReview() (+28 more)

### Community 16 - "navItems.js"
Cohesion: 0.13
Nodes (18): AuthLayout(), BottomNav(), Footer(), Header(), COURSES_ITEM, examPathFor(), getMenuItems(), getNavItems() (+10 more)

### Community 17 - "Comment Repository"
Cohesion: 0.11
Nodes (32): authorSelect, commentSelect, { ContentStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createComment(), createReply(), findActiveRegistration() (+24 more)

### Community 18 - "react"
Cohesion: 0.10
Nodes (39): authApi, AuthIllustration(), AuthShell(), CourseForm(), toCourseBody(), loadImage(), toCoverFile(), ALLOWED (+31 more)

### Community 19 - "commentController.js"
Cohesion: 0.42
Nodes (8): create(), currentUser(), listByCourse(), remove(), removeReply(), reply(), update(), updateReply()

### Community 20 - "ExamForm.jsx"
Cohesion: 0.30
Nodes (9): ExamForm(), EMPTY_QUESTION(), examSchema, isNumber(), numberField(), optionSchema, questionSchema, toExamBody() (+1 more)

### Community 21 - "couponService.js"
Cohesion: 0.13
Nodes (28): countInvoices(), countStudentUsage(), create(), db(), decrementUsedCount(), findByCode(), findById(), findCourseById() (+20 more)

### Community 22 - "AppError"
Cohesion: 0.09
Nodes (38): create(), getById(), remove(), buildWhere(), countRelations(), create(), findAndCount(), findById() (+30 more)

### Community 23 - "reportService.js"
Cohesion: 0.17
Nodes (19): create(), findAndCount(), findById(), findOpenDuplicate(), findTarget(), include, OPEN_STATUSES, resolveViolation() (+11 more)

### Community 24 - "notificationService.js"
Cohesion: 0.13
Nodes (28): list, markAllRead, markRead, unreadCount, countUnread(), create(), createMany(), findAccountIdByStudentId() (+20 more)

### Community 25 - "storage.js"
Cohesion: 0.09
Nodes (36): getProof(), baseFolder(), crypto, driver(), EXTENSIONS, fs, getCloudinary(), isUrl() (+28 more)

### Community 26 - "courseRepository.js"
Cohesion: 0.12
Nodes (9): buildPublicWhere(), buildWhere(), courseInclude, findAndCount(), findPublicAndCount(), PUBLIC_SORTS, publicBaseWhere, publicDetailSelect (+1 more)

### Community 27 - "SoftLogoCanvas.jsx"
Cohesion: 0.27
Nodes (11): OverlayContent(), drawShadow(), easeInOutCubic(), easeInQuad(), easeOutCubic(), easeOutQuad(), getSource(), placement() (+3 more)

### Community 28 - "EmptyState"
Cohesion: 0.14
Nodes (31): examApi, ChatHistory(), Card(), COURSE_GRID_CLASS, CourseCardSkeleton(), CourseGrid(), EmptyState(), ErrorState() (+23 more)

### Community 29 - "react"
Cohesion: 0.27
Nodes (14): commentApi, ContentForm(), InlineConfirmDelete(), ReportButton(), REPORTERS, Avatar(), SIZES, fadeUp (+6 more)

### Community 30 - "permissionMiddleware.js"
Cohesion: 0.16
Nodes (12): PERMISSIONS, router, express, router, base, changeStatusSchema, createCouponSchema, updateCouponSchema (+4 more)

### Community 31 - "useAuth"
Cohesion: 0.07
Nodes (50): accountApi, ChatWidget(), GuestPrompt(), MainNav(), NotificationBell(), SHAKE, NotificationItem(), getMenuItems() (+42 more)

### Community 32 - "adminService.js"
Cohesion: 0.10
Nodes (34): createAdministrator(), getAdministrator(), getMe(), listAdministrators(), listSystemFunctions(), setAdministratorPermissions(), setAdministratorStatus(), administratorInclude (+26 more)

### Community 33 - "teacherService.js"
Cohesion: 0.14
Nodes (21): getMyStats(), getPublic(), listForAdmin(), listPublic(), setApproval(), findByAccountId(), findPublicById(), getStats() (+13 more)

### Community 34 - "CourseExamTable.jsx"
Cohesion: 0.21
Nodes (23): DashboardPanel(), StatusBadge(), TONES, TABS, fetchPendingTeachers(), TeachersTable(), ACTION_DANGER, ACTION_LINK (+15 more)

### Community 35 - "database.js"
Cohesion: 0.11
Nodes (21): buildDatasourceUrl(), client, { PrismaClient }, PUBLIC_ACCOUNT_FIELDS, PUBLIC_MODELS, setParam(), WRITE_OPERATIONS, { Prisma } (+13 more)

### Community 36 - "CourseLearningPage.jsx"
Cohesion: 0.19
Nodes (13): learningApi, Switch(), fromInputValue(), toInputValue(), CourseLearningPage(), ShowAnswersSwitch(), httpsOrEmpty, LinksForm() (+5 more)

### Community 37 - "recommendationRepository.js"
Cohesion: 0.18
Nodes (16): getRatingStats(), byPopularity, courseSelect, detailSelect, findByTeacherName(), findCandidates(), findOpenByName(), findOpenCourses() (+8 more)

### Community 38 - "Learning Sessions Backend"
Cohesion: 0.18
Nodes (19): createSession(), deleteSession(), findCourse(), findLearning(), findSession(), findSessions(), findStudentIdByAccountId(), hasPaidRegistration() (+11 more)

### Community 39 - "Exam Submission Grading"
Cohesion: 0.14
Nodes (35): findTeacherByAccountId(), attemptInclude, closeAttempt(), countAttempts(), createAttempt(), db(), findAttemptById(), findExamForStart() (+27 more)

### Community 40 - "motion.js"
Cohesion: 0.07
Nodes (45): recommendationApi, Reveal(), RevealGroup(), RoadPath(), SHAPES, ScrollProgress(), SectionHeader(), UPCOMING_EXAMS (+37 more)

### Community 41 - "Course Routes & Validation"
Cohesion: 0.10
Nodes (22): adminNeedsPermission(), adminOnly, checkCoursePermission, courseEditor, router, teacherOnly, categoryId, changeStatusSchema (+14 more)

### Community 42 - "Exam Routes & Validation"
Cohesion: 0.14
Nodes (18): adminNeedsPermission(), ALL, checkAdminPermission, MANAGER, router, changeStatusSchema, createExamSchema, createQuestionSchema (+10 more)

### Community 43 - "PermissionsPage.jsx"
Cohesion: 0.14
Nodes (19): adminApi, reportApi, ReportDialog(), ReportForm(), schema, Button(), SIZES, VARIANTS (+11 more)

### Community 44 - "completeRefund"
Cohesion: 0.27
Nodes (11): approveRefund(), completeRefund(), rejectRefund(), findSupportRequestById(), updateInvoice(), updateRegistration(), updateSupportIfStatus(), approveRefund() (+3 more)

### Community 45 - "sessionFormat.js"
Cohesion: 0.25
Nodes (8): dayFormatter, formatSessionTime(), inputFormatter, sessionState(), timeFormatter, BADGES, DOTS, SessionList()

### Community 46 - "Learning Routes & Validation"
Cohesion: 0.16
Nodes (13): adminNeedsPermission(), checkAdminPermission, router, teacherOnly, courseIdParamSchema, createSessionSchema, httpsUrl, optionalUrl (+5 more)

### Community 47 - "AppError"
Cohesion: 0.06
Nodes (55): main(), prisma, { PrismaClient }, hasSmtpConfig, nodemailer, sendMail(), logout(), crypto (+47 more)

### Community 48 - "steps"
Cohesion: 0.08
Nodes (30): defaults, env, runs-on, steps, run, DATABASE_URL, DIRECT_URL, VITE_API_URL (+22 more)

### Community 49 - "accountService.js"
Cohesion: 0.14
Nodes (17): changeStatus(), findByIdSafe(), LIST_SELECT, revokeAllRefreshTokens(), SAFE_SELECT, updateAvatarIfCurrent(), updateProfile(), updateStatus() (+9 more)

### Community 50 - "Review Routes & Validation"
Cohesion: 0.17
Nodes (13): router, studentOnly, teacherOnly, courseIdParamSchema, createReviewSchema, idParamSchema, listQuerySchema, ratingValue (+5 more)

### Community 51 - "examService.js"
Cohesion: 0.11
Nodes (37): CONFIRMED_REGISTRATION, countAttemptsByExams(), createExam(), createQuestion(), deleteExam(), deleteQuestion(), findCourseById(), findExamById() (+29 more)

### Community 52 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, bcrypt@^6.0.0, cloudinary@^2.11.0, cors@^2.8.6, express-rate-limit@^8.7.5, helmet@^8.3.0, jsonwebtoken@^9.0.3, npm@^11.21.1 (+12 more)

### Community 53 - "Auth Routes & Validation"
Cohesion: 0.11
Nodes (21): authCredentialLimiter, authIpLimiter, buildLimiter(), contentWriteLimiter, { rateLimit, ipKeyGenerator }, express, router, { MemoryStore } (+13 more)

### Community 54 - "TeacherExamsPage.jsx"
Cohesion: 0.24
Nodes (12): CourseSelect(), TableSkeleton(), Skeleton(), AdminExamsPage(), fetchCourses(), LatestCourseCard(), byNewest(), CourseExamTable() (+4 more)

### Community 55 - "categoryRoutes.js"
Cohesion: 0.21
Nodes (11): adminOnly, router, categoryName, { CategoryStatus }, changeStatusSchema, createCategorySchema, description, idParamSchema (+3 more)

### Community 56 - "Submission Routes & Validation"
Cohesion: 0.22
Nodes (11): adminNeedsPermission(), checkAdminPermission, router, answerSchema, answersField, saveAnswersSchema, startSchema, strictObject() (+3 more)

### Community 57 - "app.js"
Cohesion: 0.10
Nodes (19): express@^5.2.1, app, cors, corsOrigins, express, helmet, morgan, path (+11 more)

### Community 58 - "AppRoutes.jsx"
Cohesion: 0.10
Nodes (35): AccountsPage, AdminCategoriesPage, AdminCouponsPage, AdminCourseEditPage, AdminCoursesPage, AdminDashboardPage, AdminExamsPage, AdminPaymentsPage (+27 more)

### Community 59 - "backend"
Cohesion: 0.06
Nodes (33): VITE_API_URL, VITE_ASSET_URL, build, container_name, env_file, environment, ports, restart (+25 more)

### Community 60 - "useFetch.js"
Cohesion: 0.10
Nodes (40): ConfirmDialog(), NoteDialog(), getPages(), Pagination(), STATUS_MAPS, AccountsFilterBar(), AccountsTable(), AccountsPage() (+32 more)

### Community 61 - "invoice.test.js"
Cohesion: 0.13
Nodes (19): AVATAR_DIR, avatarForm(), BASE, call(), check(), countBy(), fs, main() (+11 more)

### Community 62 - "invoiceService.js"
Cohesion: 0.20
Nodes (17): findInvoices(), findStudentIdByAccountId(), findSupportRequests(), buildPaymentInfo(), getById(), INVOICE_STATUSES, listAll(), listMine() (+9 more)

### Community 63 - "invoiceRoutes.js"
Cohesion: 0.13
Nodes (19): buildUploader(), DOC_MIMES, hasValidSignature(), IMAGE_MIMES, multer, SIGNATURES, adminNeedsPermission(), canHandlePayment (+11 more)

### Community 64 - "course.public.test.js"
Cohesion: 0.33
Nodes (9): call(), check(), ids(), KEY, list(), main(), sameOrder(), sameSet() (+1 more)

### Community 65 - "Course Tests"
Cohesion: 0.31
Nodes (9): ADMIN, call(), check(), ids(), main(), makeTeacher(), stamp, STUDENT (+1 more)

### Community 66 - "format.js"
Cohesion: 0.08
Nodes (38): ChatCourseCard(), CourseCard(), CourseCover(), LoadingState(), SearchSuggestions(), StatusRow(), PermissionRoute(), ProtectedRoute() (+30 more)

### Community 67 - "BE_RStudy/package.json"
Cohesion: 0.11
Nodes (18): author, ioredis@^6.1.0, morgan@^1.12.1, multer@^2.4.0, nodemailer@^10.1.2, description, devDependencies, nodemon@^3.1.14 (+10 more)

### Community 68 - "reviewController.js"
Cohesion: 0.36
Nodes (9): create(), currentUser(), getMine(), listByCourse(), parseListQuery(), removeResponse(), respond(), update() (+1 more)

### Community 69 - "swagger.test.js"
Cohesion: 0.38
Nodes (10): buildOpenApi(), listRoutes(), parseSpec(), routeKey(), check(), main(), path, sleep() (+2 more)

### Community 70 - "security.p0.test.js"
Cohesion: 0.26
Nodes (11): sha256(), signRefreshToken(), bcrypt, call(), check(), countBy(), fs, main() (+3 more)

### Community 71 - "ToastContext.jsx"
Cohesion: 0.38
Nodes (4): Toast(), TYPES, slideInRight, ToastContext

### Community 72 - "couponController.js"
Cohesion: 0.25
Nodes (7): changeStatus(), create(), getById(), list(), remove(), update(), validate()

### Community 73 - "exam.test.js"
Cohesion: 0.46
Nodes (7): call(), check(), correctOf(), leaksAnswer(), main(), makeQ(), wrongOf()

### Community 74 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, axios@^1.20.0, dayjs@^1.11.23, framer-motion@^14.9.1, @hookform/resolvers@^6.0.2, lucide-react@^1.68.0, react@^19.2.8, react-hook-form@^7.91.0 (+7 more)

### Community 76 - "ResourceBrowser.jsx"
Cohesion: 0.18
Nodes (16): FilterPanel(), FilterRadioList(), FilterSection(), PageColumns(), useDebouncedValue(), CourseFilterSidebar(), PRICE_PRESETS, priceLabel() (+8 more)

### Community 77 - "Test Auth Helpers"
Cohesion: 0.29
Nodes (10): check(), main(), put(), stamp, asToken(), authHeaders(), buildCandidates(), cache (+2 more)

### Community 78 - "package.json"
Cohesion: 0.67
Nodes (3): devDependencies, prettier@^3.10.1, prettier

### Community 79 - "permissions"
Cohesion: 0.22
Nodes (8): hooks, PreToolUse, SessionStart, permissions, allow, ask, deny, $schema

### Community 80 - "@tanstack/react-query"
Cohesion: 0.32
Nodes (5): react-dom@^19.2.8, @tanstack/react-query@^5.107.1, queryClient, react-dom, @tanstack/react-query

### Community 81 - "generateJson"
Cohesion: 0.31
Nodes (11): AiError, buildOpenAiBody(), callGemini(), callOpenAiCompatible(), describeConfig(), failIfNotOk(), generateJson(), getConfig() (+3 more)

### Community 90 - "PaymentDetailDialog.jsx"
Cohesion: 0.20
Nodes (11): enrollmentApi, invoiceApi, ProofImage(), LoadingContext, useGlobalLoading(), useProofImage(), EnrollForm(), PaymentActions() (+3 more)

### Community 91 - "AdminCourseEditPage.jsx"
Cohesion: 0.18
Nodes (15): courseApi, BackButton(), courseSchema, EDITABLE_STATUSES, EMPTY_COURSE, isNumber(), toFormValues(), AdminCourseEditPage() (+7 more)

### Community 92 - "CouponForm.jsx"
Cohesion: 0.16
Nodes (16): fadeIn, scaleIn, CategoryDialog(), CategoryForm(), toBody(), CouponDialog(), CouponForm(), couponSchema (+8 more)

### Community 93 - "seed-courses.js"
Cohesion: 0.33
Nodes (6): CATEGORIES, getDates(), main(), prisma, { PrismaClient }, TEACHERS

### Community 94 - "cancelRegistrationTx"
Cohesion: 0.67
Nodes (3): cancelRegistrationRecords(), releaseCoupon(), cancelRegistrationTx()

### Community 95 - "authMiddleware.js"
Cohesion: 0.13
Nodes (17): authenticate(), authorize(), optionalAuthenticate(), readToken(), router, writers, router, router (+9 more)

### Community 97 - "reportRoutes.js"
Cohesion: 0.18
Nodes (11): validate(), router, adminOnly, router, idParamSchema, { z }, createReportSchema, idParamSchema (+3 more)

### Community 100 - "AdminDashboardPage.jsx"
Cohesion: 0.14
Nodes (17): teacherApi, StatCard(), LeaderRoute(), ADMIN_NAV, getManageNav(), TEACHER_NAV, PERMISSIONS, AdminDashboardPage() (+9 more)

### Community 101 - "vite.config.js"
Cohesion: 0.29
Nodes (6): @tailwindcss/vite@^4.3.3, vite@^8.3.6, @vitejs/plugin-react@^6.1.1, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 103 - "comment.test.js"
Cohesion: 0.48
Nodes (6): call(), check(), ids(), main(), sleep(), stamp

### Community 104 - "resourceRoutes.js"
Cohesion: 0.20
Nodes (11): loadAdmin(), requireAdmin(), requireLeader(), requirePermission(), router, adminNeedsPermission(), checkAdminPermission, router (+3 more)

### Community 107 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, db:generate, db:migrate, db:studio, dev, postinstall, start, test

### Community 109 - "App.jsx"
Cohesion: 0.43
Nodes (6): App(), GlobalLoadingOverlay(), AuthProvider(), fetchAccount(), LoadingProvider(), ToastProvider()

### Community 110 - "dotenv"
Cohesion: 0.40
Nodes (4): dotenv@^18.0.3, prisma@^6.19.3, dotenv, prisma

### Community 111 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 112 - "ref_zod"
Cohesion: 0.19
Nodes (12): schema, StarRating(), STARS, FieldError(), schema, MyReviewBox(), ReviewForm(), schema (+4 more)

### Community 113 - "listByExam"
Cohesion: 0.67
Nodes (3): findExamBasic(), findManyByExam(), listByExam()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `buildPaginationMeta`, `chatbotRepository.js`, `courseService.js`, `@prisma/client`, `invoiceRepository.js`, `prisma`, `reviewRepository.js`, `Comment Repository`, `couponService.js`, `reportService.js`, `notificationService.js`, `storage.js`, `adminService.js`, `teacherService.js`, `database.js`, `recommendationRepository.js`, `Learning Sessions Backend`, `Exam Submission Grading`, `completeRefund`, `AppError`, `accountService.js`, `examService.js`, `invoiceService.js`, `invoiceRoutes.js`, `reviewController.js`, `cancelRegistrationTx`, `authMiddleware.js`, `reportRoutes.js`, `resourceRoutes.js`, `listByExam`?**
  _High betweenness centrality (0.206) - this node is a cross-community bridge._
- **Should `buildPaginationMeta` be split into smaller, more focused modules?**
  _Cohesion score 0.09743589743589744 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `axiosClient.js`, `FE_RStudy/package.json`, `ExamReviewPage.jsx`, `ChatPanel.jsx`, `navItems.js`, `react`, `ExamForm.jsx`, `SoftLogoCanvas.jsx`, `EmptyState`, `useAuth`, `CourseExamTable.jsx`, `CourseLearningPage.jsx`, `motion.js`, `PermissionsPage.jsx`, `sessionFormat.js`, `TeacherExamsPage.jsx`, `AppRoutes.jsx`, `useFetch.js`, `format.js`, `ToastContext.jsx`, `dependencies`, `ResourceBrowser.jsx`, `@tanstack/react-query`, `PaymentDetailDialog.jsx`, `AdminCourseEditPage.jsx`, `CouponForm.jsx`, `App.jsx`, `ref_zod`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Should `Initial Database Migration` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `database.js` to `BE_RStudy/package.json`, `Exam Submission Grading`, `courseService.js`, `Course Routes & Validation`, `@prisma/client`, `AppError`, `reviewRepository.js`, `Comment Repository`, `examService.js`, `dependencies`, `couponService.js`, `AppError`, `reportService.js`, `categoryRoutes.js`, `seed-courses.js`, `invoiceService.js`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `axiosClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.11822660098522167 - nodes in this community are weakly interconnected._
- **Should `FE_RStudy/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._