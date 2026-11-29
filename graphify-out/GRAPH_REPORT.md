# Graph Report - RoadStudy  (2026-11-29)

## Corpus Check
- 451 files · ~206,927 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: (none) 17, .example 2, .css 2)

## Summary
- 2436 nodes · 7581 edges · 109 communities (101 shown, 8 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 441 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a7ea8f94`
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
- ConfirmDialog
- Comment Repository
- react
- commentController.js
- ExamForm.jsx
- couponService.js
- categoryService.js
- reportService.js
- notificationService.js
- storage.js
- courseRepository.js
- SoftLogoCanvas.jsx
- EmptyState
- ProfileForm.jsx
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
- hardening.p2.test.js
- invoiceService.js
- invoiceRoutes.js
- course.public.test.js
- Course Tests
- format.js
- BE_RStudy/package.json
- reviewController.js
- swagger.test.js
- review.test.js
- list
- couponController.js
- exam.test.js
- dependencies
- resourceService.js
- ResourceBrowser.jsx
- Test Auth Helpers
- package.json
- permissions
- @tanstack/react-query
- generateJson
- listManage
- Button
- react-router-dom
- CouponForm.jsx
- hash.js
- cancelRegistrationTx
- authMiddleware.js
- reportRoutes.js
- AdminDashboardPage.jsx
- vite.config.js
- comment.test.js
- resourceRoutes.js
- TextField
- scripts
- App.jsx
- dotenv
- scripts
- react
- examRepository.js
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
- `recommend()` --calls--> `findStudentEnrolledCourses()`  [EXTRACTED]
  BE_RStudy/src/services/recommendationService.js → BE_RStudy/src/repositories/recommendationRepository.js
- `create()` --calls--> `createExam()`  [EXTRACTED]
  BE_RStudy/src/services/examService.js → BE_RStudy/src/repositories/examRepository.js
- `remove()` --calls--> `deleteExam()`  [EXTRACTED]
  BE_RStudy/src/services/examService.js → BE_RStudy/src/repositories/examRepository.js
- `loadExam()` --calls--> `findExamById()`  [EXTRACTED]
  BE_RStudy/src/services/examService.js → BE_RStudy/src/repositories/examRepository.js
- `listByCourse()` --calls--> `findManyByCourse()`  [EXTRACTED]
  BE_RStudy/src/services/examService.js → BE_RStudy/src/repositories/examRepository.js

## Import Cycles
- None detected.

## Communities (109 total, 8 thin omitted)

### Community 0 - "buildPaginationMeta"
Cohesion: 0.10
Nodes (33): list(), getConversation(), listConversations(), sendMessage(), cancel(), create(), getMine(), listMine() (+25 more)

### Community 1 - "Initial Database Migration"
Cohesion: 0.05
Nodes (68): "Account", Account_email_key, "Administrator", Administrator_accountId_key, "AiConversation", "AiMessage", AiMessage_conversationId_idx, "AnswerOption" (+60 more)

### Community 2 - "axiosClient.js"
Cohesion: 0.15
Nodes (11): AUTH_LOGOUT_EVENT, axiosClient, NO_REFRESH_URLS, couponApi, enrollmentApi, notificationApi, reportApi, AuthContext (+3 more)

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
Cohesion: 0.22
Nodes (18): examApi, PageSkeleton(), ResultBadge(), AttemptHistory(), ExamDetailPage(), InfoItem(), durationBetween(), formatDuration() (+10 more)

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
Cohesion: 0.07
Nodes (46): prisma, consumeCoupon(), sha256(), jwt, signAccessToken(), signRefreshToken(), call(), callBoth() (+38 more)

### Community 15 - "reviewRepository.js"
Cohesion: 0.09
Nodes (36): { ContentStatus, ReviewStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createResponse(), createReview(), findActiveRegistration(), findAnyReviewByStudentAndCourse(), findCourseForReview() (+28 more)

### Community 16 - "ConfirmDialog"
Cohesion: 0.31
Nodes (8): submissionApi, ConfirmDialog(), secondsLeft(), useCountdown(), ExamTakePage(), ExamRoom(), toList(), QuestionCard()

### Community 17 - "Comment Repository"
Cohesion: 0.11
Nodes (32): authorSelect, commentSelect, { ContentStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createComment(), createReply(), findActiveRegistration() (+24 more)

### Community 18 - "react"
Cohesion: 0.14
Nodes (25): authApi, AuthIllustration(), AuthShell(), FormAlert(), useToast(), commonShape, forgotPasswordSchema, GENDERS (+17 more)

### Community 19 - "commentController.js"
Cohesion: 0.42
Nodes (8): create(), currentUser(), listByCourse(), remove(), removeReply(), reply(), update(), updateReply()

### Community 20 - "ExamForm.jsx"
Cohesion: 0.30
Nodes (9): ExamForm(), EMPTY_QUESTION(), examSchema, isNumber(), numberField(), optionSchema, questionSchema, toExamBody() (+1 more)

### Community 21 - "couponService.js"
Cohesion: 0.13
Nodes (28): countInvoices(), countStudentUsage(), create(), db(), decrementUsedCount(), findByCode(), findById(), findCourseById() (+20 more)

### Community 22 - "categoryService.js"
Cohesion: 0.18
Nodes (20): buildWhere(), countRelations(), create(), findAndCount(), findByName(), remove(), update(), assertNameAvailable() (+12 more)

### Community 23 - "reportService.js"
Cohesion: 0.17
Nodes (19): create(), findAndCount(), findById(), findOpenDuplicate(), findTarget(), include, OPEN_STATUSES, resolveViolation() (+11 more)

### Community 24 - "notificationService.js"
Cohesion: 0.20
Nodes (19): markAllRead, create(), createMany(), findAccountIdByStudentId(), findAccountIdByTeacherId(), findAdminAccountIds(), findCourseStudentAccountIds(), findCourseTeacherAccountId() (+11 more)

### Community 25 - "storage.js"
Cohesion: 0.13
Nodes (25): getProof(), baseFolder(), crypto, driver(), EXTENSIONS, fs, getCloudinary(), isUrl() (+17 more)

### Community 26 - "courseRepository.js"
Cohesion: 0.12
Nodes (9): buildPublicWhere(), buildWhere(), courseInclude, findAndCount(), findPublicAndCount(), PUBLIC_SORTS, publicBaseWhere, publicDetailSelect (+1 more)

### Community 27 - "SoftLogoCanvas.jsx"
Cohesion: 0.27
Nodes (11): OverlayContent(), drawShadow(), easeInOutCubic(), easeInQuad(), easeOutCubic(), easeOutQuad(), getSource(), placement() (+3 more)

### Community 28 - "EmptyState"
Cohesion: 0.13
Nodes (36): ChatHistory(), Card(), COURSE_GRID_CLASS, CourseCardSkeleton(), CourseGrid(), EmptyState(), ErrorState(), ListSkeleton() (+28 more)

### Community 29 - "ProfileForm.jsx"
Cohesion: 0.14
Nodes (15): GENDER_LABELS, ROLE_LABELS, ProfileForm(), buildRows(), ProfileInfo(), toFormValues(), toNull(), toPayload() (+7 more)

### Community 30 - "permissionMiddleware.js"
Cohesion: 0.16
Nodes (12): PERMISSIONS, router, express, router, base, changeStatusSchema, createCouponSchema, updateCouponSchema (+4 more)

### Community 31 - "useAuth"
Cohesion: 0.08
Nodes (41): accountApi, ChatWidget(), GuestPrompt(), MainNav(), NotificationBell(), SHAKE, NotificationItem(), getMenuItems() (+33 more)

### Community 32 - "adminService.js"
Cohesion: 0.10
Nodes (34): createAdministrator(), getAdministrator(), getMe(), listAdministrators(), listSystemFunctions(), setAdministratorPermissions(), setAdministratorStatus(), administratorInclude (+26 more)

### Community 33 - "teacherService.js"
Cohesion: 0.14
Nodes (21): getMyStats(), getPublic(), listForAdmin(), listPublic(), setApproval(), findByAccountId(), findPublicById(), getStats() (+13 more)

### Community 34 - "CourseExamTable.jsx"
Cohesion: 0.21
Nodes (22): DashboardPanel(), StatusBadge(), TONES, fetchPendingTeachers(), TeachersTable(), ACTION_DANGER, ACTION_LINK, ACTIONS (+14 more)

### Community 35 - "database.js"
Cohesion: 0.11
Nodes (21): buildDatasourceUrl(), client, { PrismaClient }, PUBLIC_ACCOUNT_FIELDS, PUBLIC_MODELS, setParam(), WRITE_OPERATIONS, { Prisma } (+13 more)

### Community 36 - "CourseLearningPage.jsx"
Cohesion: 0.23
Nodes (11): learningApi, Switch(), fromInputValue(), toInputValue(), CourseLearningPage(), ShowAnswersSwitch(), LinksForm(), schema (+3 more)

### Community 37 - "recommendationRepository.js"
Cohesion: 0.18
Nodes (16): getRatingStats(), byPopularity, courseSelect, detailSelect, findByTeacherName(), findCandidates(), findOpenByName(), findOpenCourses() (+8 more)

### Community 38 - "Learning Sessions Backend"
Cohesion: 0.18
Nodes (19): createSession(), deleteSession(), findCourse(), findLearning(), findSession(), findSessions(), findStudentIdByAccountId(), hasPaidRegistration() (+11 more)

### Community 39 - "Exam Submission Grading"
Cohesion: 0.16
Nodes (32): attemptInclude, closeAttempt(), countAttempts(), createAttempt(), db(), findAttemptById(), findExamForStart(), findInProgress() (+24 more)

### Community 40 - "motion.js"
Cohesion: 0.05
Nodes (54): recommendationApi, AuthLayout(), BottomNav(), Footer(), Header(), COURSES_ITEM, examPathFor(), getMenuItems() (+46 more)

### Community 41 - "Course Routes & Validation"
Cohesion: 0.10
Nodes (22): adminNeedsPermission(), adminOnly, checkCoursePermission, courseEditor, router, teacherOnly, categoryId, changeStatusSchema (+14 more)

### Community 42 - "Exam Routes & Validation"
Cohesion: 0.14
Nodes (18): adminNeedsPermission(), ALL, checkAdminPermission, MANAGER, router, changeStatusSchema, createExamSchema, createQuestionSchema (+10 more)

### Community 43 - "PermissionsPage.jsx"
Cohesion: 0.24
Nodes (10): adminApi, AdminList(), CreateAdminDialog(), CreateAdminForm(), DEFAULT_VALUES, createAdminSchema, PermissionEditor(), fetchAdmins() (+2 more)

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
Cohesion: 0.08
Nodes (48): hasSmtpConfig, nodemailer, sendMail(), logout(), ACCOUNT_SAFE_SELECT, consumeOtp(), createOtp(), createRefreshToken() (+40 more)

### Community 48 - "steps"
Cohesion: 0.08
Nodes (30): defaults, env, runs-on, steps, run, DATABASE_URL, DIRECT_URL, VITE_API_URL (+22 more)

### Community 49 - "accountService.js"
Cohesion: 0.10
Nodes (28): changeStatus(), findByIdSafe(), LIST_SELECT, revokeAllRefreshTokens(), SAFE_SELECT, updateAvatarIfCurrent(), updateProfile(), updateStatus() (+20 more)

### Community 50 - "Review Routes & Validation"
Cohesion: 0.17
Nodes (13): router, studentOnly, teacherOnly, courseIdParamSchema, createReviewSchema, idParamSchema, listQuerySchema, ratingValue (+5 more)

### Community 51 - "examService.js"
Cohesion: 0.21
Nodes (20): countAttemptsByExams(), findCourseById(), findStudentIdByAccountId(), hasConfirmedRegistration(), updateExam(), assertCanManageCourse(), assertStudentCanAccess(), BOTH (+12 more)

### Community 52 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, bcrypt@^6.0.0, cloudinary@^2.11.0, cors@^2.8.6, express-rate-limit@^8.7.5, helmet@^8.3.0, jsonwebtoken@^9.0.3, npm@^11.21.1 (+12 more)

### Community 53 - "Auth Routes & Validation"
Cohesion: 0.11
Nodes (21): authCredentialLimiter, authIpLimiter, buildLimiter(), contentWriteLimiter, { rateLimit, ipKeyGenerator }, express, router, { MemoryStore } (+13 more)

### Community 54 - "TeacherExamsPage.jsx"
Cohesion: 0.30
Nodes (10): CourseSelect(), TableSkeleton(), AdminExamsPage(), fetchCourses(), byNewest(), CourseExamTable(), fetchMyCourses(), TeacherExamsPage() (+2 more)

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
Cohesion: 0.09
Nodes (41): getPages(), Pagination(), STATUS_MAPS, AccountsFilterBar(), AccountsTable(), AccountsPage(), TOGGLEABLE, toParams() (+33 more)

### Community 61 - "hardening.p2.test.js"
Cohesion: 0.25
Nodes (9): AVATAR_DIR, avatarForm(), BASE, call(), check(), countBy(), fs, main() (+1 more)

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
Cohesion: 0.11
Nodes (25): ChatCourseCard(), CourseCard(), CourseCover(), SearchSuggestions(), StatusRow(), UPCOMING_EXAMS, CourseEnrollBox(), CourseHero() (+17 more)

### Community 67 - "BE_RStudy/package.json"
Cohesion: 0.11
Nodes (18): author, ioredis@^6.1.0, morgan@^1.12.1, multer@^2.4.0, nodemailer@^10.1.2, description, devDependencies, nodemon@^3.1.14 (+10 more)

### Community 68 - "reviewController.js"
Cohesion: 0.36
Nodes (9): create(), currentUser(), getMine(), listByCourse(), parseListQuery(), removeResponse(), respond(), update() (+1 more)

### Community 69 - "swagger.test.js"
Cohesion: 0.38
Nodes (10): buildOpenApi(), listRoutes(), parseSpec(), routeKey(), check(), main(), path, sleep() (+2 more)

### Community 70 - "review.test.js"
Cohesion: 0.39
Nodes (8): authHeaders(), call(), check(), ids(), main(), sameOrder(), sleep(), stamp

### Community 71 - "list"
Cohesion: 0.22
Nodes (9): list, markRead, unreadCount, countUnread(), findAndCount(), markRead(), list(), markRead() (+1 more)

### Community 72 - "couponController.js"
Cohesion: 0.25
Nodes (7): changeStatus(), create(), getById(), list(), remove(), update(), validate()

### Community 73 - "exam.test.js"
Cohesion: 0.46
Nodes (7): call(), check(), correctOf(), leaksAnswer(), main(), makeQ(), wrongOf()

### Community 74 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, axios@^1.20.0, dayjs@^1.11.23, framer-motion@^14.9.1, @hookform/resolvers@^6.0.2, lucide-react@^1.68.0, react@^19.2.8, react-hook-form@^7.91.0 (+7 more)

### Community 75 - "resourceService.js"
Cohesion: 0.15
Nodes (17): create(), getById(), remove(), findById(), create(), findAndCount(), findById(), findTeacherByAccountId() (+9 more)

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

### Community 89 - "listManage"
Cohesion: 0.67
Nodes (3): findTeacherByAccountId(), findManyForManage(), listManage()

### Community 90 - "Button"
Cohesion: 0.11
Nodes (28): invoiceApi, NoteDialog(), NoteForm(), ProofImage(), ReportDialog(), ReportForm(), schema, Button() (+20 more)

### Community 91 - "react-router-dom"
Cohesion: 0.11
Nodes (27): courseApi, BackButton(), courseSchema, EDITABLE_STATUSES, EMPTY_COURSE, isNumber(), toFormValues(), ProtectedRoute() (+19 more)

### Community 92 - "CouponForm.jsx"
Cohesion: 0.32
Nodes (9): CouponDialog(), CouponForm(), couponSchema, EMPTY_COUPON, isNumber(), toBody(), toFormValues(), toIso() (+1 more)

### Community 93 - "hash.js"
Cohesion: 0.13
Nodes (14): CATEGORIES, getDates(), main(), prisma, { PrismaClient }, TEACHERS, main(), prisma (+6 more)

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
Nodes (19): teacherApi, StatCard(), LeaderRoute(), ADMIN_NAV, getManageNav(), TEACHER_NAV, PermissionRoute(), PERMISSIONS (+11 more)

### Community 101 - "vite.config.js"
Cohesion: 0.29
Nodes (6): @tailwindcss/vite@^4.3.3, vite@^8.3.6, @vitejs/plugin-react@^6.1.1, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 103 - "comment.test.js"
Cohesion: 0.48
Nodes (6): call(), check(), ids(), main(), sleep(), stamp

### Community 104 - "resourceRoutes.js"
Cohesion: 0.20
Nodes (11): loadAdmin(), requireAdmin(), requireLeader(), requirePermission(), router, adminNeedsPermission(), checkAdminPermission, router (+3 more)

### Community 106 - "TextField"
Cohesion: 0.11
Nodes (26): categoryApi, resourceApi, CourseForm(), toCourseBody(), loadImage(), toCoverFile(), ALLOWED, CoverUploader() (+18 more)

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

### Community 112 - "react"
Cohesion: 0.16
Nodes (21): commentApi, reviewApi, ContentForm(), schema, InlineConfirmDelete(), ReportButton(), REPORTERS, StarRating() (+13 more)

### Community 113 - "examRepository.js"
Cohesion: 0.12
Nodes (20): CONFIRMED_REGISTRATION, createExam(), createQuestion(), deleteExam(), deleteQuestion(), findExamBasic(), findExamById(), findManyByCourse() (+12 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `axiosClient.js`, `FE_RStudy/package.json`, `ExamReviewPage.jsx`, `ChatPanel.jsx`, `ConfirmDialog`, `react`, `ExamForm.jsx`, `SoftLogoCanvas.jsx`, `EmptyState`, `ProfileForm.jsx`, `useAuth`, `CourseExamTable.jsx`, `CourseLearningPage.jsx`, `motion.js`, `PermissionsPage.jsx`, `sessionFormat.js`, `TeacherExamsPage.jsx`, `AppRoutes.jsx`, `useFetch.js`, `format.js`, `dependencies`, `ResourceBrowser.jsx`, `@tanstack/react-query`, `Button`, `react-router-dom`, `CouponForm.jsx`, `TextField`, `App.jsx`?**
  _High betweenness centrality (0.205) - this node is a cross-community bridge._
- **Should `buildPaginationMeta` be split into smaller, more focused modules?**
  _Cohesion score 0.09743589743589744 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `buildPaginationMeta`, `chatbotRepository.js`, `courseService.js`, `@prisma/client`, `invoiceRepository.js`, `prisma`, `reviewRepository.js`, `Comment Repository`, `couponService.js`, `categoryService.js`, `reportService.js`, `notificationService.js`, `storage.js`, `adminService.js`, `teacherService.js`, `database.js`, `recommendationRepository.js`, `Learning Sessions Backend`, `Exam Submission Grading`, `completeRefund`, `accountService.js`, `examService.js`, `invoiceService.js`, `invoiceRoutes.js`, `reviewController.js`, `list`, `resourceService.js`, `listManage`, `cancelRegistrationTx`, `authMiddleware.js`, `reportRoutes.js`, `resourceRoutes.js`, `examRepository.js`?**
  _High betweenness centrality (0.193) - this node is a cross-community bridge._
- **Should `Initial Database Migration` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `database.js` to `BE_RStudy/package.json`, `Exam Submission Grading`, `courseService.js`, `Course Routes & Validation`, `@prisma/client`, `resourceService.js`, `reviewRepository.js`, `Comment Repository`, `examService.js`, `dependencies`, `couponService.js`, `categoryService.js`, `reportService.js`, `categoryRoutes.js`, `hash.js`, `invoiceService.js`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `axiosClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1471861471861472 - nodes in this community are weakly interconnected._
- **Should `FE_RStudy/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._