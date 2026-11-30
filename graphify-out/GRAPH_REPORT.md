# Graph Report - RoadStudy  (2026-12-01)

## Corpus Check
- 452 files · ~207,778 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 24 file(s) not represented in the graph (top: (none) 17, .example 2, .css 2)

## Summary
- 2443 nodes · 7584 edges · 109 communities (101 shown, 8 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 442 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `84a1d93c`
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
- ExamRoom.jsx
- courseService.js
- ChatPanel.jsx
- @prisma/client
- openapi.js
- invoiceRepository.js
- prisma
- reviewRepository.js
- react-router-dom
- Comment Repository
- react
- TeacherShowcase.jsx
- TeacherProfilePage.jsx
- couponService.js
- categoryService.js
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
- HomePage.jsx
- recommendationRepository.js
- Learning Sessions Backend
- Exam Submission Grading
- motion.js
- Course Routes & Validation
- Exam Routes & Validation
- resourceService.js
- AccountsPage.jsx
- sessionFormat.js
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
- invoiceService.js
- invoiceRoutes.js
- course.public.test.js
- Course Tests
- format.js
- prisma
- reviewController.js
- swagger.test.js
- security.p0.test.js
- App.jsx
- sendOtp
- exam.test.js
- redis.test.js
- ForYouSection.jsx
- ResourceBrowser.jsx
- Test Auth Helpers
- package.json
- permissions
- authService.js
- generateJson
- accountRoutes.js
- CommentSection.jsx
- otp.js
- ref_zod
- hash.js
- enrollment.test.js
- authMiddleware.js
- hardening.p2.test.js
- reportRoutes.js
- review.test.js
- ExamCountdown.jsx
- AdminDashboardPage.jsx
- coupon.test.js
- CoverUploader.jsx
- comment.test.js
- resourceRoutes.js
- scripts
- dotenv
- ref_zod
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
- `completeRefund()` --calls--> `updateRegistration()`  [EXTRACTED]
  BE_RStudy/src/services/invoiceService.js → BE_RStudy/src/repositories/invoiceRepository.js
- `issueTokenPair()` --calls--> `createRefreshToken()`  [EXTRACTED]
  BE_RStudy/src/services/authService.js → BE_RStudy/src/repositories/authRepository.js
- `sendOtp()` --calls--> `sendMail()`  [EXTRACTED]
  BE_RStudy/src/services/authService.js → BE_RStudy/src/config/mail.js

## Import Cycles
- None detected.

## Communities (109 total, 8 thin omitted)

### Community 0 - "buildPaginationMeta"
Cohesion: 0.11
Nodes (29): getConversation(), listConversations(), sendMessage(), cancel(), create(), getMine(), listMine(), approve() (+21 more)

### Community 1 - "Initial Database Migration"
Cohesion: 0.05
Nodes (68): "Account", Account_email_key, "Administrator", Administrator_accountId_key, "AiConversation", "AiMessage", AiMessage_conversationId_idx, "AnswerOption" (+60 more)

### Community 2 - "axiosClient.js"
Cohesion: 0.14
Nodes (12): adminApi, AUTH_LOGOUT_EVENT, axiosClient, NO_REFRESH_URLS, couponApi, notificationApi, recommendationApi, reviewApi (+4 more)

### Community 3 - "FE_RStudy/package.json"
Cohesion: 0.05
Nodes (50): dependencies, axios@^1.20.0, dayjs@^1.11.23, framer-motion@^14.9.1, @hookform/resolvers@^6.0.2, lucide-react@^1.68.0, react@^19.2.8, react-dom@^19.2.8 (+42 more)

### Community 4 - "chatbotRepository.js"
Cohesion: 0.19
Nodes (19): countRecentStudentMessages(), createAiMessage(), createConversation(), createStudentMessage(), db(), findConversationById(), findConversations(), findMessages() (+11 more)

### Community 5 - "cache.js"
Cohesion: 0.07
Nodes (46): shutdown(), checkHealth(), close(), isEnabled(), isReady(), key(), Redis, url (+38 more)

### Community 6 - "formatResponse"
Cohesion: 0.09
Nodes (40): create(), currentUser(), listByCourse(), remove(), removeReply(), reply(), update(), updateReply() (+32 more)

### Community 7 - "recommendationService.js"
Cohesion: 0.22
Nodes (21): answerSchema, extractionSchema, extractNeed(), formatDate(), formatHistory(), formatVnd(), handleCompare(), handleQuestion() (+13 more)

### Community 8 - "ExamRoom.jsx"
Cohesion: 0.27
Nodes (9): submissionApi, secondsLeft(), useCountdown(), ExamTakePage(), ExamRoom(), toList(), QuestionCard(), pad() (+1 more)

### Community 9 - "courseService.js"
Cohesion: 0.10
Nodes (39): approve(), changeStatus(), create(), getAdminById(), getAdminList(), getMyById(), getMyList(), getPublicById() (+31 more)

### Community 10 - "ChatPanel.jsx"
Cohesion: 0.19
Nodes (13): chatbotApi, ChatInput(), ChatPanel(), followUpsFor(), SUGGESTIONS, TypingIndicator(), ChatSuggestions(), MessageBubble() (+5 more)

### Community 11 - "@prisma/client"
Cohesion: 0.14
Nodes (25): countPendingRefundByCourse(), countPendingRefundByRegistration(), createInvoice(), createRegistration(), db(), findById(), findCourseById(), findMine() (+17 more)

### Community 12 - "openapi.js"
Cohesion: 0.16
Nodes (14): version, buildOperation(), ERROR_TEXT, fs, inspect(), LIMITERS, METHODS, moduleOrder() (+6 more)

### Community 13 - "invoiceRepository.js"
Cohesion: 0.15
Nodes (25): countPendingRefundByRegistration(), createSupportRequest(), db(), findInvoiceById(), findInvoices(), findStudentIdByAccountId(), invoiceInclude, lockStudent() (+17 more)

### Community 14 - "prisma"
Cohesion: 0.18
Nodes (17): signAccessToken(), call(), callBoth(), check(), expectAllowed(), expectBlocked(), main(), call() (+9 more)

### Community 15 - "reviewRepository.js"
Cohesion: 0.09
Nodes (36): { ContentStatus, ReviewStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createResponse(), createReview(), findActiveRegistration(), findAnyReviewByStudentAndCourse(), findCourseForReview() (+28 more)

### Community 16 - "react-router-dom"
Cohesion: 0.08
Nodes (43): courseApi, learningApi, AuthLayout(), ChatWidget(), GuestPrompt(), BackButton(), BottomNav(), courseSchema (+35 more)

### Community 17 - "Comment Repository"
Cohesion: 0.11
Nodes (32): authorSelect, commentSelect, { ContentStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createComment(), createReply(), findActiveRegistration() (+24 more)

### Community 18 - "react"
Cohesion: 0.08
Nodes (65): authApi, AuthIllustration(), AuthShell(), CourseForm(), toCourseBody(), CoverUploader(), NoteForm(), ReportDialog() (+57 more)

### Community 19 - "TeacherShowcase.jsx"
Cohesion: 0.22
Nodes (11): ChatCourseCard(), CourseCover(), SearchSuggestions(), StatusRow(), Avatar(), SIZES, TeacherPhoto(), TeacherShowcase() (+3 more)

### Community 20 - "TeacherProfilePage.jsx"
Cohesion: 0.23
Nodes (11): CourseCard(), Card(), COURSE_GRID_CLASS, CourseCardSkeleton(), CourseGrid(), RevealGroup(), Skeleton(), fadeUp (+3 more)

### Community 21 - "couponService.js"
Cohesion: 0.13
Nodes (28): countInvoices(), countStudentUsage(), create(), db(), decrementUsedCount(), findByCode(), findById(), findCourseById() (+20 more)

### Community 22 - "categoryService.js"
Cohesion: 0.12
Nodes (28): changeStatus(), create(), getAdminById(), getAdminList(), getPublicById(), getPublicList(), remove(), update() (+20 more)

### Community 23 - "reportService.js"
Cohesion: 0.17
Nodes (19): create(), findAndCount(), findById(), findOpenDuplicate(), findTarget(), include, OPEN_STATUSES, resolveViolation() (+11 more)

### Community 24 - "notificationService.js"
Cohesion: 0.13
Nodes (28): list, markAllRead, markRead, unreadCount, countUnread(), create(), createMany(), findAccountIdByStudentId() (+20 more)

### Community 25 - "storage.js"
Cohesion: 0.09
Nodes (39): updateAvatarIfCurrent(), updateAvatar(), uploadCover(), baseFolder(), crypto, driver(), EXTENSIONS, fs (+31 more)

### Community 26 - "courseRepository.js"
Cohesion: 0.12
Nodes (9): buildPublicWhere(), buildWhere(), courseInclude, findAndCount(), findPublicAndCount(), PUBLIC_SORTS, publicBaseWhere, publicDetailSelect (+1 more)

### Community 27 - "SoftLogoCanvas.jsx"
Cohesion: 0.26
Nodes (12): GlobalLoadingOverlay(), OverlayContent(), drawShadow(), easeInOutCubic(), easeInQuad(), easeOutCubic(), easeOutQuad(), getSource() (+4 more)

### Community 28 - "EmptyState"
Cohesion: 0.13
Nodes (30): examApi, ChatHistory(), EmptyState(), ErrorState(), ListSkeleton(), PageSkeleton(), useConversations(), CommentSection() (+22 more)

### Community 29 - "react"
Cohesion: 0.36
Nodes (9): commentApi, ContentForm(), schema, InlineConfirmDelete(), ReportButton(), REPORTERS, CommentItem(), ReplyItem() (+1 more)

### Community 30 - "permissionMiddleware.js"
Cohesion: 0.16
Nodes (12): PERMISSIONS, router, express, router, base, changeStatusSchema, createCouponSchema, updateCouponSchema (+4 more)

### Community 31 - "useAuth"
Cohesion: 0.08
Nodes (42): accountApi, NotificationBell(), SHAKE, NotificationItem(), getMenuItems(), UserMenu(), LeaderRoute(), ADMIN_NAV (+34 more)

### Community 32 - "adminService.js"
Cohesion: 0.10
Nodes (34): createAdministrator(), getAdministrator(), getMe(), listAdministrators(), listSystemFunctions(), setAdministratorPermissions(), setAdministratorStatus(), administratorInclude (+26 more)

### Community 33 - "teacherService.js"
Cohesion: 0.14
Nodes (22): getMyStats(), getPublic(), listForAdmin(), listPublic(), setApproval(), findApprovalTarget(), findByAccountId(), findPublicById() (+14 more)

### Community 34 - "CourseExamTable.jsx"
Cohesion: 0.31
Nodes (13): ResultBadge(), ACTION_DANGER, ACTION_LINK, ACTIONS, TABLE, TBODY, TD, TD_ACTION (+5 more)

### Community 35 - "database.js"
Cohesion: 0.14
Nodes (17): buildDatasourceUrl(), client, { PrismaClient }, PUBLIC_ACCOUNT_FIELDS, PUBLIC_MODELS, setParam(), WRITE_OPERATIONS, { Prisma } (+9 more)

### Community 36 - "HomePage.jsx"
Cohesion: 0.22
Nodes (11): ScrollProgress(), FAQ_ITEMS, accordion, SITE_INFO, FaqItem(), FaqSection(), HomeHero(), LearningJourney() (+3 more)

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
Cohesion: 0.10
Nodes (24): RoadPath(), SHAPES, chatPanel, DURATION, EASE, heroLine, imageReveal, listItem (+16 more)

### Community 41 - "Course Routes & Validation"
Cohesion: 0.11
Nodes (21): adminNeedsPermission(), adminOnly, checkCoursePermission, courseEditor, teacherOnly, categoryId, changeStatusSchema, courseName (+13 more)

### Community 42 - "Exam Routes & Validation"
Cohesion: 0.14
Nodes (18): adminNeedsPermission(), ALL, checkAdminPermission, MANAGER, router, changeStatusSchema, createExamSchema, createQuestionSchema (+10 more)

### Community 43 - "resourceService.js"
Cohesion: 0.22
Nodes (13): findById(), create(), findAndCount(), findById(), findTeacherByAccountId(), include, remove(), { CategoryStatus } (+5 more)

### Community 44 - "AccountsPage.jsx"
Cohesion: 0.23
Nodes (9): TONES, GENDER_LABELS, ROLE_LABELS, STATUS_MAPS, AccountsFilterBar(), AccountsTable(), AccountsPage(), TOGGLEABLE (+1 more)

### Community 45 - "sessionFormat.js"
Cohesion: 0.19
Nodes (14): dayFormatter, formatSessionTime(), fromInputValue(), inputFormatter, sessionState(), timeFormatter, toInputValue(), BADGES (+6 more)

### Community 46 - "Learning Routes & Validation"
Cohesion: 0.16
Nodes (13): adminNeedsPermission(), checkAdminPermission, router, teacherOnly, courseIdParamSchema, createSessionSchema, httpsUrl, optionalUrl (+5 more)

### Community 47 - "authRepository.js"
Cohesion: 0.11
Nodes (27): changePassword(), logout(), me(), refresh(), resetPassword(), verifyEmail(), ACCOUNT_SAFE_SELECT, consumeOtp() (+19 more)

### Community 48 - "steps"
Cohesion: 0.08
Nodes (30): defaults, env, runs-on, steps, run, DATABASE_URL, DIRECT_URL, VITE_API_URL (+22 more)

### Community 49 - "accountService.js"
Cohesion: 0.15
Nodes (14): changeStatus(), list(), updateAvatar(), updateProfile(), list(), updateProfile(), COMMON_FIELDS, listAccounts() (+6 more)

### Community 50 - "Review Routes & Validation"
Cohesion: 0.17
Nodes (13): router, studentOnly, teacherOnly, courseIdParamSchema, createReviewSchema, idParamSchema, listQuerySchema, ratingValue (+5 more)

### Community 51 - "examService.js"
Cohesion: 0.10
Nodes (44): CONFIRMED_REGISTRATION, countAttemptsByExams(), createExam(), createQuestion(), deleteExam(), deleteQuestion(), findCourseById(), findExamBasic() (+36 more)

### Community 52 - "BE_RStudy/package.json"
Cohesion: 0.07
Nodes (38): author, dependencies, cloudinary@^2.11.0, cors@^2.8.6, express-rate-limit@^8.7.5, helmet@^8.3.0, ioredis@^6.1.0, jsonwebtoken@^9.0.3 (+30 more)

### Community 53 - "Auth Routes & Validation"
Cohesion: 0.14
Nodes (18): authCredentialLimiter, authIpLimiter, buildLimiter(), contentWriteLimiter, { rateLimit, ipKeyGenerator }, express, router, changePasswordSchema (+10 more)

### Community 54 - "TeacherExamsPage.jsx"
Cohesion: 0.21
Nodes (17): CourseSelect(), DashboardPanel(), TableSkeleton(), Switch(), useFetch(), AdminExamsPage(), fetchCourses(), byNewest() (+9 more)

### Community 55 - "categoryRoutes.js"
Cohesion: 0.21
Nodes (11): adminOnly, router, categoryName, { CategoryStatus }, changeStatusSchema, createCategorySchema, description, idParamSchema (+3 more)

### Community 56 - "Submission Routes & Validation"
Cohesion: 0.22
Nodes (11): adminNeedsPermission(), checkAdminPermission, router, answerSchema, answersField, saveAnswersSchema, startSchema, strictObject() (+3 more)

### Community 57 - "app.js"
Cohesion: 0.09
Nodes (19): app, cors, corsOrigins, express, helmet, morgan, path, server (+11 more)

### Community 58 - "AppRoutes.jsx"
Cohesion: 0.10
Nodes (35): AccountsPage, AdminCategoriesPage, AdminCouponsPage, AdminCourseEditPage, AdminCoursesPage, AdminDashboardPage, AdminExamsPage, AdminPaymentsPage (+27 more)

### Community 59 - "backend"
Cohesion: 0.06
Nodes (33): VITE_API_URL, VITE_ASSET_URL, build, container_name, env_file, environment, ports, restart (+25 more)

### Community 60 - "useFetch.js"
Cohesion: 0.10
Nodes (40): invoiceApi, resourceApi, ConfirmDialog(), NoteDialog(), getPages(), Pagination(), AdminCategoriesPage(), TABS (+32 more)

### Community 61 - "invoice.test.js"
Cohesion: 0.25
Nodes (10): call(), check(), crypto, fs, main(), path, png, pngForm() (+2 more)

### Community 62 - "invoiceService.js"
Cohesion: 0.15
Nodes (23): hasSmtpConfig, nodemailer, sendMail(), approveRefund(), completeRefund(), rejectRefund(), findSupportRequestById(), findSupportRequests() (+15 more)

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
Nodes (28): StatusBadge(), discountText(), AdminList(), CreateAdminDialog(), PermissionEditor(), fetchAdmins(), fetchFunctions(), PermissionsPage() (+20 more)

### Community 67 - "prisma"
Cohesion: 0.20
Nodes (11): prisma, findByIdSafe(), LIST_SELECT, revokeAllRefreshTokens(), SAFE_SELECT, updateStatus(), changeStatus(), call() (+3 more)

### Community 68 - "reviewController.js"
Cohesion: 0.36
Nodes (9): create(), currentUser(), getMine(), listByCourse(), parseListQuery(), removeResponse(), respond(), update() (+1 more)

### Community 69 - "swagger.test.js"
Cohesion: 0.38
Nodes (10): buildOpenApi(), listRoutes(), parseSpec(), routeKey(), check(), main(), path, sleep() (+2 more)

### Community 70 - "security.p0.test.js"
Cohesion: 0.27
Nodes (10): sha256(), bcrypt, call(), check(), countBy(), fs, main(), path (+2 more)

### Community 71 - "App.jsx"
Cohesion: 0.27
Nodes (7): App(), Toast(), TYPES, slideInRight, LoadingProvider(), LoadingContext, ToastProvider()

### Community 72 - "sendOtp"
Cohesion: 0.18
Nodes (14): forgotPassword(), register(), resendOtp(), createOtp(), createStudentAccount(), createTeacherAccount(), findByEmail(), findLatestOtp() (+6 more)

### Community 73 - "exam.test.js"
Cohesion: 0.46
Nodes (7): call(), check(), correctOf(), leaksAnswer(), main(), makeQ(), wrongOf()

### Community 74 - "redis.test.js"
Cohesion: 0.27
Nodes (11): check(), docker(), main(), path, ready(), sleep(), { spawn, execFileSync }, startServer() (+3 more)

### Community 75 - "ForYouSection.jsx"
Cohesion: 0.31
Nodes (9): Reveal(), SectionHeader(), REVEAL_PRESETS, stagger, staggerOf(), VIEWPORT, AiAdvisorSection(), POINTS (+1 more)

### Community 76 - "ResourceBrowser.jsx"
Cohesion: 0.14
Nodes (22): categoryApi, FilterPanel(), FilterRadioList(), FilterSection(), PageColumns(), fetchCategories(), useCategories(), useDebouncedValue() (+14 more)

### Community 77 - "Test Auth Helpers"
Cohesion: 0.19
Nodes (15): check(), main(), put(), stamp, asToken(), authHeaders(), buildCandidates(), cache (+7 more)

### Community 78 - "package.json"
Cohesion: 0.67
Nodes (3): devDependencies, prettier@^3.10.1, prettier

### Community 79 - "permissions"
Cohesion: 0.22
Nodes (8): hooks, PreToolUse, SessionStart, permissions, allow, ask, deny, $schema

### Community 80 - "authService.js"
Cohesion: 0.29
Nodes (10): login(), assertTeacherApproved(), crypto, issueTokenPair(), login(), comparePassword(), jwt, parseDurationToMs() (+2 more)

### Community 81 - "generateJson"
Cohesion: 0.31
Nodes (11): AiError, buildOpenAiBody(), callGemini(), callOpenAiCompatible(), describeConfig(), failIfNotOk(), generateJson(), getConfig() (+3 more)

### Community 89 - "accountRoutes.js"
Cohesion: 0.22
Nodes (8): express@^5.2.1, express, manageAccounts, router, updateProfileSchema, updateStatusSchema, { z }, express

### Community 90 - "CommentSection.jsx"
Cohesion: 0.11
Nodes (23): enrollmentApi, LoadingState(), ProofImage(), useGlobalLoading(), ACTIVE, useMyRegistration(), useProofImage(), CommentList() (+15 more)

### Community 91 - "otp.js"
Cohesion: 0.20
Nodes (7): bcrypt@^6.0.0, crypto, bcrypt, compareOtp(), crypto, generateOtpCode(), bcrypt

### Community 92 - "ref_zod"
Cohesion: 0.16
Nodes (12): couponSchema, EMPTY_COUPON, isNumber(), toBody(), toIso(), vnDate, createAdminSchema, examSchema (+4 more)

### Community 93 - "hash.js"
Cohesion: 0.18
Nodes (12): CATEGORIES, getDates(), main(), prisma, { PrismaClient }, TEACHERS, main(), prisma (+4 more)

### Community 94 - "enrollment.test.js"
Cohesion: 0.29
Nodes (8): call(), check(), fs, main(), path, PNG, proofForm(), tokenOf()

### Community 95 - "authMiddleware.js"
Cohesion: 0.18
Nodes (14): authenticate(), authorize(), optionalAuthenticate(), readToken(), router, writers, router, verifyAccessToken() (+6 more)

### Community 96 - "hardening.p2.test.js"
Cohesion: 0.29
Nodes (9): AVATAR_DIR, avatarForm(), BASE, call(), check(), countBy(), fs, main() (+1 more)

### Community 97 - "reportRoutes.js"
Cohesion: 0.33
Nodes (7): adminOnly, router, createReportSchema, idParamSchema, processReportSchema, rejectReportSchema, { z }

### Community 98 - "review.test.js"
Cohesion: 0.39
Nodes (8): authHeaders(), call(), check(), ids(), main(), sameOrder(), sleep(), stamp

### Community 99 - "ExamCountdown.jsx"
Cohesion: 0.33
Nodes (6): UPCOMING_EXAMS, CountdownCard(), ExamCountdown(), getParts(), pad(), TONES

### Community 100 - "AdminDashboardPage.jsx"
Cohesion: 0.16
Nodes (16): reportApi, teacherApi, StatCard(), PERMISSIONS, AdminDashboardPage(), CountCard(), fetchPendingPayments(), fetchPendingTeachers() (+8 more)

### Community 101 - "coupon.test.js"
Cohesion: 0.43
Nodes (6): consumeCoupon(), call(), check(), codes(), main(), valid

### Community 102 - "CoverUploader.jsx"
Cohesion: 0.60
Nodes (3): loadImage(), toCoverFile(), ALLOWED

### Community 103 - "comment.test.js"
Cohesion: 0.48
Nodes (6): call(), check(), ids(), main(), sleep(), stamp

### Community 104 - "resourceRoutes.js"
Cohesion: 0.20
Nodes (11): loadAdmin(), requireAdmin(), requireLeader(), requirePermission(), router, adminNeedsPermission(), checkAdminPermission, router (+3 more)

### Community 107 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, db:generate, db:migrate, db:studio, dev, postinstall, start, test

### Community 110 - "dotenv"
Cohesion: 0.40
Nodes (4): dotenv@^18.0.3, prisma@^6.19.3, dotenv, prisma

### Community 112 - "ref_zod"
Cohesion: 0.29
Nodes (9): StarRating(), STARS, FieldError(), MyReviewBox(), ReviewForm(), schema, ReviewSection(), FILTERS (+1 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `axiosClient.js`, `FE_RStudy/package.json`, `ExamRoom.jsx`, `ChatPanel.jsx`, `react-router-dom`, `TeacherShowcase.jsx`, `TeacherProfilePage.jsx`, `SoftLogoCanvas.jsx`, `EmptyState`, `react`, `useAuth`, `CourseExamTable.jsx`, `HomePage.jsx`, `motion.js`, `AccountsPage.jsx`, `sessionFormat.js`, `TeacherExamsPage.jsx`, `AppRoutes.jsx`, `useFetch.js`, `format.js`, `App.jsx`, `ForYouSection.jsx`, `ResourceBrowser.jsx`, `CommentSection.jsx`, `ExamCountdown.jsx`, `CoverUploader.jsx`, `ref_zod`?**
  _High betweenness centrality (0.190) - this node is a cross-community bridge._
- **Should `buildPaginationMeta` be split into smaller, more focused modules?**
  _Cohesion score 0.1126984126984127 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `examService.js` to `chatbotRepository.js`, `formatResponse`, `courseService.js`, `@prisma/client`, `invoiceRepository.js`, `reviewRepository.js`, `Comment Repository`, `couponService.js`, `categoryService.js`, `reportService.js`, `notificationService.js`, `storage.js`, `adminService.js`, `teacherService.js`, `database.js`, `recommendationRepository.js`, `Learning Sessions Backend`, `Exam Submission Grading`, `resourceService.js`, `authRepository.js`, `accountService.js`, `app.js`, `invoiceService.js`, `invoiceRoutes.js`, `prisma`, `reviewController.js`, `sendOtp`, `authService.js`, `authMiddleware.js`, `coupon.test.js`, `resourceRoutes.js`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Should `Initial Database Migration` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `database.js` to `Exam Submission Grading`, `courseService.js`, `Course Routes & Validation`, `@prisma/client`, `resourceService.js`, `reviewRepository.js`, `Comment Repository`, `examService.js`, `BE_RStudy/package.json`, `couponService.js`, `categoryService.js`, `reportService.js`, `categoryRoutes.js`, `hash.js`, `invoiceService.js`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `axiosClient.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._
- **Should `FE_RStudy/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05194805194805195 - nodes in this community are weakly interconnected._