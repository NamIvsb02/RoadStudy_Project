# Graph Report - RoadStudy  (2026-12-05)

## Corpus Check
- 454 files · ~209,631 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 26 file(s) not represented in the graph (top: (none) 17, .example 2, .css 2)

## Summary
- 2458 nodes · 7650 edges · 107 communities (99 shown, 8 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 444 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b008bd31`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPagination
- Initial Database Migration
- axiosClient.js
- FE_RStudy/package.json
- Button.jsx
- cache.js
- formatResponse
- recommendationService.js
- ExamRoom.jsx
- courseService.js
- motion.js
- @prisma/client
- openapi.js
- invoiceService.js
- account.test.js
- reviewRepository.js
- useAuth
- Comment Repository
- TextField
- format.js
- ExamReviewPage.jsx
- couponService.js
- categoryService.js
- reportService.js
- notificationService.js
- storage.js
- lucide-react
- SoftLogoCanvas.jsx
- useFetch
- react
- permissionMiddleware.js
- react-router-dom
- adminService.js
- teacherService.js
- CourseExamTable.jsx
- database.js
- dependencies
- commentController.js
- Learning Sessions Backend
- Exam Submission Grading
- adminValidator.js
- Course Routes & Validation
- Exam Routes & Validation
- resourceService.js
- listByExam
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
- app.js
- AppRoutes.jsx
- backend
- useFetch.js
- invoice.test.js
- invoiceRoutes.js
- course.public.test.js
- Course Tests
- Avatar
- prisma
- reviewController.js
- swagger.test.js
- security.p0.test.js
- AuthContext.jsx
- exam.test.js
- HomeHero.jsx
- ResourceBrowser.jsx
- Test Auth Helpers
- package.json
- permissions
- accountRoutes.js
- CourseDetailPage.jsx
- sendOtp
- CouponForm.jsx
- hash.js
- enrollment.test.js
- authMiddleware.js
- hardening.p2.test.js
- reportRoutes.js
- review.test.js
- AdminDashboardPage.jsx
- coupon.test.js
- AdminCourseEditPage.jsx
- comment.test.js
- resourceRoutes.js
- @tanstack/react-query
- scripts
- PermissionsPage.jsx
- ProfileForm.jsx
- dotenv
- ref_zod
- scripts
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `AppError` - 166 edges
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
- `notifyStudent()` --calls--> `findAccountIdByStudentId()`  [EXTRACTED]
  BE_RStudy/src/services/notificationService.js → BE_RStudy/src/repositories/notificationRepository.js
- `updateAvatar()` --calls--> `updateAvatarIfCurrent()`  [EXTRACTED]
  BE_RStudy/src/services/accountService.js → BE_RStudy/src/repositories/accountRepository.js
- `parseListQuery()` --calls--> `AppError`  [EXTRACTED]
  BE_RStudy/src/controllers/courseController.js → BE_RStudy/src/utils/AppError.js
- `create()` --calls--> `formatResponse()`  [EXTRACTED]
  BE_RStudy/src/controllers/courseController.js → BE_RStudy/src/utils/response.js
- `getMyList()` --calls--> `getPagination()`  [EXTRACTED]
  BE_RStudy/src/controllers/courseController.js → BE_RStudy/src/utils/pagination.js

## Import Cycles
- None detected.

## Communities (107 total, 8 thin omitted)

### Community 0 - "getPagination"
Cohesion: 0.12
Nodes (22): changeStatus(), create(), getAdminById(), getAdminList(), getPublicById(), getPublicList(), remove(), update() (+14 more)

### Community 1 - "Initial Database Migration"
Cohesion: 0.05
Nodes (68): "Account", Account_email_key, "Administrator", Administrator_accountId_key, "AiConversation", "AiMessage", AiMessage_conversationId_idx, "AnswerOption" (+60 more)

### Community 2 - "axiosClient.js"
Cohesion: 0.14
Nodes (10): accountApi, axiosClient, NO_REFRESH_URLS, categoryApi, chatbotApi, couponApi, notificationApi, recommendationApi (+2 more)

### Community 3 - "FE_RStudy/package.json"
Cohesion: 0.11
Nodes (25): @tailwindcss/vite@^4.3.3, devDependencies, eslint@^10.10.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.6, globals@^17.12.0, @types/react@^19.2.18 (+17 more)

### Community 4 - "Button.jsx"
Cohesion: 0.16
Nodes (14): invoiceApi, ProofImage(), SIZES, VARIANTS, LoadingContext, useGlobalLoading(), useProofImage(), Body() (+6 more)

### Community 5 - "cache.js"
Cohesion: 0.06
Nodes (57): shutdown(), checkHealth(), close(), isEnabled(), isReady(), key(), Redis, url (+49 more)

### Community 6 - "formatResponse"
Cohesion: 0.08
Nodes (49): getConversation(), listConversations(), sendMessage(), changeStatus(), create(), getById(), list(), remove() (+41 more)

### Community 7 - "recommendationService.js"
Cohesion: 0.06
Nodes (66): AiError, buildOpenAiBody(), callGemini(), callOpenAiCompatible(), describeConfig(), failIfNotOk(), generateJson(), getConfig() (+58 more)

### Community 8 - "ExamRoom.jsx"
Cohesion: 0.29
Nodes (8): secondsLeft(), useCountdown(), ExamTakePage(), ExamRoom(), toList(), QuestionCard(), pad(), SidePanel()

### Community 9 - "courseService.js"
Cohesion: 0.06
Nodes (62): approve(), changeStatus(), create(), getAdminById(), getAdminList(), getMyById(), getMyList(), getMyStudents() (+54 more)

### Community 10 - "motion.js"
Cohesion: 0.10
Nodes (26): ChatInput(), ChatPanel(), followUpsFor(), SUGGESTIONS, TypingIndicator(), ChatSuggestions(), MessageBubble(), stepOf() (+18 more)

### Community 11 - "@prisma/client"
Cohesion: 0.16
Nodes (22): countPendingRefundByCourse(), countPendingRefundByRegistration(), createInvoice(), createRegistration(), db(), findById(), findCourseById(), findMine() (+14 more)

### Community 12 - "openapi.js"
Cohesion: 0.16
Nodes (14): version, buildOperation(), ERROR_TEXT, fs, inspect(), LIMITERS, METHODS, moduleOrder() (+6 more)

### Community 13 - "invoiceService.js"
Cohesion: 0.10
Nodes (49): hasSmtpConfig, nodemailer, sendMail(), getProof(), cancelRegistrationRecords(), countPendingRefundByRegistration(), createSupportRequest(), db() (+41 more)

### Community 14 - "account.test.js"
Cohesion: 0.57
Nodes (6): call(), callBoth(), check(), expectAllowed(), expectBlocked(), main()

### Community 15 - "reviewRepository.js"
Cohesion: 0.09
Nodes (36): { ContentStatus, ReviewStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createResponse(), createReview(), findActiveRegistration(), findAnyReviewByStudentAndCourse(), findCourseForReview() (+28 more)

### Community 16 - "useAuth"
Cohesion: 0.12
Nodes (29): AuthLayout(), ChatWidget(), GuestPrompt(), BottomNav(), Footer(), Header(), MainNav(), getNavItems() (+21 more)

### Community 17 - "Comment Repository"
Cohesion: 0.11
Nodes (33): authorSelect, commentSelect, { ContentStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createComment(), createReply(), findActiveRegistration() (+25 more)

### Community 18 - "TextField"
Cohesion: 0.11
Nodes (32): authApi, AuthIllustration(), AuthShell(), FormField(), inputClass(), PasswordInput, TextField, stepSlide (+24 more)

### Community 19 - "format.js"
Cohesion: 0.09
Nodes (31): StatusBadge(), TONES, GENDER_LABELS, ROLE_LABELS, CouponTable(), discountText(), RefundCard(), getTarget() (+23 more)

### Community 20 - "ExamReviewPage.jsx"
Cohesion: 0.20
Nodes (19): examApi, submissionApi, BackButton(), ResultBadge(), AttemptHistory(), ExamDetailPage(), InfoItem(), durationBetween() (+11 more)

### Community 21 - "couponService.js"
Cohesion: 0.12
Nodes (30): countInvoices(), countStudentUsage(), create(), db(), decrementUsedCount(), findByCode(), findById(), findCourseById() (+22 more)

### Community 22 - "categoryService.js"
Cohesion: 0.18
Nodes (20): buildWhere(), countRelations(), create(), findAndCount(), findByName(), remove(), update(), assertNameAvailable() (+12 more)

### Community 23 - "reportService.js"
Cohesion: 0.17
Nodes (19): create(), findAndCount(), findById(), findOpenDuplicate(), findTarget(), include, OPEN_STATUSES, resolveViolation() (+11 more)

### Community 24 - "notificationService.js"
Cohesion: 0.13
Nodes (27): list, markAllRead, markRead, unreadCount, countUnread(), create(), createMany(), findAccountIdByStudentId() (+19 more)

### Community 25 - "storage.js"
Cohesion: 0.12
Nodes (33): updateAvatar(), baseFolder(), crypto, driver(), EXTENSIONS, fs, getCloudinary(), isUrl() (+25 more)

### Community 26 - "lucide-react"
Cohesion: 0.21
Nodes (10): COURSES_ITEM, examPathFor(), getMenuItems(), HOME_ITEM, MY_COURSES_ITEM, RESOURCES_ITEM, SOCIAL_ICONS, FEATURED_TEACHER_IDS (+2 more)

### Community 27 - "SoftLogoCanvas.jsx"
Cohesion: 0.26
Nodes (12): GlobalLoadingOverlay(), OverlayContent(), drawShadow(), easeInOutCubic(), easeInQuad(), easeOutCubic(), easeOutQuad(), getSource() (+4 more)

### Community 28 - "useFetch"
Cohesion: 0.15
Nodes (24): enrollmentApi, ChatHistory(), Card(), COURSE_GRID_CLASS, CourseCardSkeleton(), EmptyState(), ErrorState(), ListSkeleton() (+16 more)

### Community 29 - "react"
Cohesion: 0.19
Nodes (21): commentApi, ContentForm(), schema, InlineConfirmDelete(), NoteForm(), ReportButton(), REPORTERS, ReportDialog() (+13 more)

### Community 30 - "permissionMiddleware.js"
Cohesion: 0.15
Nodes (13): PERMISSIONS, router, express, router, base, changeStatusSchema, createCouponSchema, updateCouponSchema (+5 more)

### Community 31 - "react-router-dom"
Cohesion: 0.18
Nodes (18): LeaderRoute(), ADMIN_NAV, getManageNav(), TEACHER_NAV, PermissionRoute(), ROLES, ROLE_HOME, ROUTES (+10 more)

### Community 32 - "adminService.js"
Cohesion: 0.13
Nodes (28): createAdministrator(), getAdministrator(), getMe(), listAdministrators(), listSystemFunctions(), setAdministratorPermissions(), setAdministratorStatus(), administratorInclude (+20 more)

### Community 33 - "teacherService.js"
Cohesion: 0.14
Nodes (22): getMyStats(), getPublic(), listForAdmin(), listPublic(), setApproval(), findApprovalTarget(), findByAccountId(), findPublicById() (+14 more)

### Community 34 - "CourseExamTable.jsx"
Cohesion: 0.24
Nodes (16): Switch(), ACTION_DANGER, ACTION_LINK, ACTIONS, TABLE, TBODY, TD, TD_ACTION (+8 more)

### Community 35 - "database.js"
Cohesion: 0.14
Nodes (17): buildDatasourceUrl(), client, { PrismaClient }, PUBLIC_ACCOUNT_FIELDS, PUBLIC_MODELS, setParam(), WRITE_OPERATIONS, { Prisma } (+9 more)

### Community 36 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, axios@^1.20.0, dayjs@^1.11.23, framer-motion@^14.9.1, @hookform/resolvers@^6.0.2, lucide-react@^1.68.0, react@^19.2.8, react-hook-form@^7.91.0 (+8 more)

### Community 37 - "commentController.js"
Cohesion: 0.42
Nodes (8): create(), currentUser(), listByCourse(), remove(), removeReply(), reply(), update(), updateReply()

### Community 38 - "Learning Sessions Backend"
Cohesion: 0.18
Nodes (19): createSession(), deleteSession(), findCourse(), findLearning(), findSession(), findSessions(), findStudentIdByAccountId(), hasPaidRegistration() (+11 more)

### Community 39 - "Exam Submission Grading"
Cohesion: 0.14
Nodes (35): findTeacherByAccountId(), attemptInclude, closeAttempt(), countAttempts(), createAttempt(), db(), findAttemptById(), findExamForStart() (+27 more)

### Community 40 - "adminValidator.js"
Cohesion: 0.29
Nodes (6): createAdminSchema, idParamSchema, listQuerySchema, updatePermissionsSchema, updateStatusSchema, { z }

### Community 41 - "Course Routes & Validation"
Cohesion: 0.11
Nodes (21): adminNeedsPermission(), adminOnly, checkCoursePermission, courseEditor, teacherOnly, categoryId, changeStatusSchema, courseName (+13 more)

### Community 42 - "Exam Routes & Validation"
Cohesion: 0.14
Nodes (18): adminNeedsPermission(), ALL, checkAdminPermission, MANAGER, router, changeStatusSchema, createExamSchema, createQuestionSchema (+10 more)

### Community 43 - "resourceService.js"
Cohesion: 0.22
Nodes (13): findById(), create(), findAndCount(), findById(), findTeacherByAccountId(), include, remove(), { CategoryStatus } (+5 more)

### Community 44 - "listByExam"
Cohesion: 0.67
Nodes (3): findExamBasic(), findManyByExam(), listByExam()

### Community 45 - "FormAlert"
Cohesion: 0.13
Nodes (22): learningApi, FormAlert(), dayFormatter, formatSessionTime(), fromInputValue(), inputFormatter, sessionState(), timeFormatter (+14 more)

### Community 46 - "Learning Routes & Validation"
Cohesion: 0.16
Nodes (13): adminNeedsPermission(), checkAdminPermission, router, teacherOnly, courseIdParamSchema, createSessionSchema, httpsUrl, optionalUrl (+5 more)

### Community 47 - "authRepository.js"
Cohesion: 0.08
Nodes (45): changePassword(), forgotPassword(), login(), logout(), me(), refresh(), register(), resendOtp() (+37 more)

### Community 48 - "steps"
Cohesion: 0.08
Nodes (30): defaults, env, runs-on, steps, run, DATABASE_URL, DIRECT_URL, VITE_API_URL (+22 more)

### Community 49 - "accountService.js"
Cohesion: 0.11
Nodes (21): changeStatus(), list(), updateAvatar(), updateProfile(), findByIdSafe(), list(), LIST_SELECT, revokeAllRefreshTokens() (+13 more)

### Community 50 - "Review Routes & Validation"
Cohesion: 0.17
Nodes (13): router, studentOnly, teacherOnly, courseIdParamSchema, createReviewSchema, idParamSchema, listQuerySchema, ratingValue (+5 more)

### Community 51 - "examService.js"
Cohesion: 0.11
Nodes (37): CONFIRMED_REGISTRATION, countAttemptsByExams(), createExam(), createQuestion(), deleteExam(), deleteQuestion(), findCourseById(), findExamById() (+29 more)

### Community 52 - "BE_RStudy/package.json"
Cohesion: 0.07
Nodes (41): author, dependencies, bcrypt@^6.0.0, cloudinary@^2.11.0, cors@^2.8.6, express@^5.2.1, express-rate-limit@^8.7.5, helmet@^8.3.0 (+33 more)

### Community 53 - "Auth Routes & Validation"
Cohesion: 0.14
Nodes (18): authCredentialLimiter, authIpLimiter, buildLimiter(), contentWriteLimiter, { rateLimit, ipKeyGenerator }, express, router, changePasswordSchema (+10 more)

### Community 54 - "TeacherExamsPage.jsx"
Cohesion: 0.14
Nodes (24): courseApi, toFormValues(), CourseSelect(), StatCard(), TableSkeleton(), useFetch(), AdminCourseEditPage(), AdminExamsPage() (+16 more)

### Community 55 - "categoryRoutes.js"
Cohesion: 0.21
Nodes (11): adminOnly, router, categoryName, { CategoryStatus }, changeStatusSchema, createCategorySchema, description, idParamSchema (+3 more)

### Community 56 - "Submission Routes & Validation"
Cohesion: 0.22
Nodes (11): adminNeedsPermission(), checkAdminPermission, router, answerSchema, answersField, saveAnswersSchema, startSchema, strictObject() (+3 more)

### Community 57 - "app.js"
Cohesion: 0.10
Nodes (19): app, cors, corsOrigins, express, helmet, morgan, path, server (+11 more)

### Community 58 - "AppRoutes.jsx"
Cohesion: 0.09
Nodes (37): ExamNewPage(), AccountsPage, AdminCategoriesPage, AdminCouponsPage, AdminCourseEditPage, AdminCoursesPage, AdminDashboardPage, AdminExamsPage (+29 more)

### Community 59 - "backend"
Cohesion: 0.06
Nodes (33): VITE_API_URL, VITE_ASSET_URL, build, container_name, env_file, environment, ports, restart (+25 more)

### Community 60 - "useFetch.js"
Cohesion: 0.13
Nodes (41): ConfirmDialog(), DashboardPanel(), NoteDialog(), getPages(), Pagination(), STATUS_MAPS, AccountsFilterBar(), AccountsTable() (+33 more)

### Community 61 - "invoice.test.js"
Cohesion: 0.16
Nodes (18): signAccessToken(), call(), check(), main(), call(), check(), main(), sleep() (+10 more)

### Community 63 - "invoiceRoutes.js"
Cohesion: 0.12
Nodes (19): buildUploader(), DOC_MIMES, hasValidSignature(), IMAGE_MIMES, multer, SIGNATURES, adminNeedsPermission(), canHandlePayment (+11 more)

### Community 64 - "course.public.test.js"
Cohesion: 0.33
Nodes (9): call(), check(), ids(), KEY, list(), main(), sameOrder(), sameSet() (+1 more)

### Community 65 - "Course Tests"
Cohesion: 0.31
Nodes (9): ADMIN, call(), check(), ids(), main(), makeTeacher(), stamp, STUDENT (+1 more)

### Community 66 - "Avatar"
Cohesion: 0.13
Nodes (16): ChatCourseCard(), CourseCard(), CourseCover(), CourseGrid(), SearchBox(), SearchSuggestions(), StatusRow(), Avatar() (+8 more)

### Community 67 - "prisma"
Cohesion: 0.31
Nodes (8): prisma, call(), check(), main(), names(), check(), main(), start()

### Community 68 - "reviewController.js"
Cohesion: 0.36
Nodes (9): create(), currentUser(), getMine(), listByCourse(), parseListQuery(), removeResponse(), respond(), update() (+1 more)

### Community 69 - "swagger.test.js"
Cohesion: 0.38
Nodes (10): buildOpenApi(), listRoutes(), parseSpec(), routeKey(), check(), main(), path, sleep() (+2 more)

### Community 70 - "security.p0.test.js"
Cohesion: 0.22
Nodes (12): sha256(), jwt, signRefreshToken(), bcrypt, call(), check(), countBy(), fs (+4 more)

### Community 71 - "AuthContext.jsx"
Cohesion: 0.24
Nodes (9): AUTH_LOGOUT_EVENT, App(), Toast(), AuthProvider(), fetchAccount(), AuthContext, LoadingProvider(), ToastProvider() (+1 more)

### Community 73 - "exam.test.js"
Cohesion: 0.46
Nodes (7): call(), check(), correctOf(), leaksAnswer(), main(), makeQ(), wrongOf()

### Community 75 - "HomeHero.jsx"
Cohesion: 0.08
Nodes (43): Reveal(), RevealGroup(), RoadPath(), SHAPES, SectionHeader(), UPCOMING_EXAMS, FAQ_ITEMS, accordion (+35 more)

### Community 76 - "ResourceBrowser.jsx"
Cohesion: 0.17
Nodes (17): resourceApi, FilterPanel(), FilterRadioList(), FilterSection(), PageColumns(), useDebouncedValue(), CourseFilterSidebar(), PRICE_PRESETS (+9 more)

### Community 77 - "Test Auth Helpers"
Cohesion: 0.12
Nodes (21): crypto, check(), main(), put(), stamp, call(), check(), crypto (+13 more)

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
Cohesion: 0.23
Nodes (10): LoadingState(), ScrollProgress(), ACTIVE, useMyRegistration(), CommentSection(), CourseEnrollBox(), CourseHero(), EnrollPanel() (+2 more)

### Community 91 - "sendOtp"
Cohesion: 0.25
Nodes (8): createOtp(), findLatestOtp(), sendOtp(), bcrypt, compareOtp(), crypto, generateOtpCode(), hashOtp()

### Community 92 - "CouponForm.jsx"
Cohesion: 0.38
Nodes (8): CouponForm(), couponSchema, EMPTY_COUPON, isNumber(), toBody(), toFormValues(), toIso(), vnDate

### Community 93 - "hash.js"
Cohesion: 0.18
Nodes (12): CATEGORIES, getDates(), main(), prisma, { PrismaClient }, TEACHERS, main(), prisma (+4 more)

### Community 94 - "enrollment.test.js"
Cohesion: 0.33
Nodes (8): call(), check(), fs, main(), path, PNG, proofForm(), tokenOf()

### Community 95 - "authMiddleware.js"
Cohesion: 0.18
Nodes (14): authenticate(), authorize(), optionalAuthenticate(), readToken(), router, writers, router, verifyAccessToken() (+6 more)

### Community 96 - "hardening.p2.test.js"
Cohesion: 0.15
Nodes (13): AVATAR_DIR, avatarForm(), BASE, call(), check(), countBy(), fs, main() (+5 more)

### Community 97 - "reportRoutes.js"
Cohesion: 0.33
Nodes (7): adminOnly, router, createReportSchema, idParamSchema, processReportSchema, rejectReportSchema, { z }

### Community 98 - "review.test.js"
Cohesion: 0.39
Nodes (8): authHeaders(), call(), check(), ids(), main(), sameOrder(), sleep(), stamp

### Community 100 - "AdminDashboardPage.jsx"
Cohesion: 0.28
Nodes (9): teacherApi, PERMISSIONS, AdminDashboardPage(), fetchPendingPayments(), fetchPendingTeachers(), PENDING_CARDS, TOTAL_CARDS, PaymentsTable() (+1 more)

### Community 101 - "coupon.test.js"
Cohesion: 0.53
Nodes (5): call(), check(), codes(), main(), valid

### Community 102 - "AdminCourseEditPage.jsx"
Cohesion: 0.15
Nodes (17): CourseForm(), courseSchema, EDITABLE_STATUSES, EMPTY_COURSE, isNumber(), toCourseBody(), loadImage(), toCoverFile() (+9 more)

### Community 103 - "comment.test.js"
Cohesion: 0.48
Nodes (6): call(), check(), ids(), main(), sleep(), stamp

### Community 104 - "resourceRoutes.js"
Cohesion: 0.31
Nodes (6): adminNeedsPermission(), checkAdminPermission, router, createResourceSchema, idParamSchema, { z }

### Community 106 - "@tanstack/react-query"
Cohesion: 0.40
Nodes (3): react-dom@^19.2.8, queryClient, react-dom

### Community 107 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, db:generate, db:migrate, db:studio, dev, postinstall, start, test

### Community 108 - "PermissionsPage.jsx"
Cohesion: 0.36
Nodes (7): adminApi, AdminList(), CreateAdminDialog(), PermissionEditor(), fetchAdmins(), fetchFunctions(), PermissionsPage()

### Community 109 - "ProfileForm.jsx"
Cohesion: 0.18
Nodes (13): ChangePasswordForm(), ProfileForm(), ProfileInfo(), toFormValues(), toNull(), toPayload(), baseShape, changePasswordSchema (+5 more)

### Community 110 - "dotenv"
Cohesion: 0.40
Nodes (4): dotenv@^18.0.3, prisma@^6.19.3, dotenv, prisma

### Community 111 - "ref_zod"
Cohesion: 0.14
Nodes (17): CategoryForm(), schema, toBody(), CreateAdminForm(), DEFAULT_VALUES, createAdminSchema, ExamForm(), EMPTY_QUESTION() (+9 more)

### Community 113 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `FE_RStudy/package.json`, `Button.jsx`, `ExamRoom.jsx`, `motion.js`, `useAuth`, `TextField`, `format.js`, `ExamReviewPage.jsx`, `SoftLogoCanvas.jsx`, `useFetch`, `react-router-dom`, `CourseExamTable.jsx`, `dependencies`, `FormAlert`, `TeacherExamsPage.jsx`, `AppRoutes.jsx`, `useFetch.js`, `Avatar`, `AuthContext.jsx`, `HomeHero.jsx`, `ResourceBrowser.jsx`, `CourseDetailPage.jsx`, `CouponForm.jsx`, `AdminCourseEditPage.jsx`, `@tanstack/react-query`, `PermissionsPage.jsx`, `ProfileForm.jsx`, `ref_zod`?**
  _High betweenness centrality (0.199) - this node is a cross-community bridge._
- **Should `getPagination` be split into smaller, more focused modules?**
  _Cohesion score 0.12318840579710146 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `Comment Repository` to `formatResponse`, `recommendationService.js`, `courseService.js`, `@prisma/client`, `invoiceService.js`, `reviewRepository.js`, `couponService.js`, `categoryService.js`, `reportService.js`, `notificationService.js`, `storage.js`, `adminService.js`, `teacherService.js`, `database.js`, `Learning Sessions Backend`, `Exam Submission Grading`, `adminValidator.js`, `resourceService.js`, `listByExam`, `authRepository.js`, `accountService.js`, `examService.js`, `app.js`, `invoiceRoutes.js`, `reviewController.js`, `accountRoutes.js`, `sendOtp`, `authMiddleware.js`?**
  _High betweenness centrality (0.195) - this node is a cross-community bridge._
- **Should `Initial Database Migration` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `database.js` to `Exam Submission Grading`, `courseService.js`, `Course Routes & Validation`, `@prisma/client`, `resourceService.js`, `invoiceService.js`, `reviewRepository.js`, `Comment Repository`, `examService.js`, `BE_RStudy/package.json`, `couponService.js`, `categoryService.js`, `reportService.js`, `categoryRoutes.js`, `hash.js`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `axiosClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14210526315789473 - nodes in this community are weakly interconnected._
- **Should `FE_RStudy/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._