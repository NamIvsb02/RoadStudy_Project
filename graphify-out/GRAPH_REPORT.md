# Graph Report - RoadStudy  (2026-11-29)

## Corpus Check
- 452 files · ~206,399 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: (none) 16, .example 2, .css 2)

## Summary
- 2456 nodes · 7612 edges · 115 communities (107 shown, 8 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 442 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7c8894a9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- buildPaginationMeta
- Initial Database Migration
- react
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
- authService.js
- prisma
- reviewRepository.js
- FormAlert
- Comment Repository
- react
- commentController.js
- jwt.js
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
- getPagination
- signAccessToken
- Learning Routes & Validation
- authRepository.js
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
- scripts.test.js
- enrollment.test.js
- exam.test.js
- dependencies
- resourceService.js
- ResourceBrowser.jsx
- Test Auth Helpers
- package.json
- permissions
- SearchBox.jsx
- generateJson
- commentRoutes.js
- PaymentDetailDialog.jsx
- AdminCoursesPage.jsx
- CouponForm.jsx
- hash.js
- redis.test.js
- authMiddleware.js
- TeacherDashboardPage.jsx
- reportRoutes.js
- ExamCountdown.jsx
- adminValidator.js
- react-router-dom
- vite.config.js
- account.test.js
- comment.test.js
- resourceRoutes.js
- category.test.js
- TextField
- scripts
- lucide-react
- GlobalLoadingOverlay.jsx
- dotenv
- scripts
- Button
- listByExam
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `AppError` - 167 edges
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
- `notifyStudent()` --calls--> `findAccountIdByStudentId()`  [EXTRACTED]
  BE_RStudy/src/services/notificationService.js → BE_RStudy/src/repositories/notificationRepository.js
- `updateAvatar()` --calls--> `updateAvatarIfCurrent()`  [EXTRACTED]
  BE_RStudy/src/services/accountService.js → BE_RStudy/src/repositories/accountRepository.js
- `create()` --calls--> `create()`  [EXTRACTED]
  BE_RStudy/src/services/resourceService.js → BE_RStudy/src/repositories/resourceRepository.js
- `extractNeed()` --calls--> `generateJson()`  [EXTRACTED]
  BE_RStudy/src/services/recommendationService.js → BE_RStudy/src/config/ai.js

## Import Cycles
- None detected.

## Communities (115 total, 8 thin omitted)

### Community 0 - "buildPaginationMeta"
Cohesion: 0.10
Nodes (25): getConversation(), sendMessage(), changeStatus(), create(), getById(), list(), remove(), update() (+17 more)

### Community 1 - "Initial Database Migration"
Cohesion: 0.05
Nodes (68): "Account", Account_email_key, "Administrator", Administrator_accountId_key, "AiConversation", "AiMessage", AiMessage_conversationId_idx, "AnswerOption" (+60 more)

### Community 2 - "react"
Cohesion: 0.13
Nodes (15): AUTH_LOGOUT_EVENT, axiosClient, NO_REFRESH_URLS, resourceApi, App(), Toast(), TYPES, slideInRight (+7 more)

### Community 3 - "FE_RStudy/package.json"
Cohesion: 0.15
Nodes (19): devDependencies, eslint@^10.10.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.6, globals@^17.12.0, @types/react@^19.2.18, @types/react-dom@^19.2.7 (+11 more)

### Community 4 - "chatbotRepository.js"
Cohesion: 0.19
Nodes (19): countRecentStudentMessages(), createAiMessage(), createConversation(), createStudentMessage(), db(), findConversationById(), findConversations(), findMessages() (+11 more)

### Community 5 - "cache.js"
Cohesion: 0.07
Nodes (44): shutdown(), checkHealth(), close(), isEnabled(), isReady(), key(), Redis, url (+36 more)

### Community 6 - "formatResponse"
Cohesion: 0.07
Nodes (41): changeStatus(), updateAvatar(), changePassword(), forgotPassword(), login(), logout(), me(), refresh() (+33 more)

### Community 7 - "recommendationService.js"
Cohesion: 0.22
Nodes (21): answerSchema, extractionSchema, extractNeed(), formatDate(), formatHistory(), formatVnd(), handleCompare(), handleQuestion() (+13 more)

### Community 8 - "ExamReviewPage.jsx"
Cohesion: 0.20
Nodes (17): submissionApi, BackButton(), ResultBadge(), AttemptHistory(), ExamDetailPage(), InfoItem(), durationBetween(), formatDuration() (+9 more)

### Community 9 - "courseService.js"
Cohesion: 0.10
Nodes (40): approve(), changeStatus(), create(), getAdminById(), getAdminList(), getMyById(), getMyList(), getPublicById() (+32 more)

### Community 10 - "ChatPanel.jsx"
Cohesion: 0.15
Nodes (16): chatbotApi, ChatInput(), ChatPanel(), followUpsFor(), SUGGESTIONS, TypingIndicator(), ChatSuggestions(), ChatWidget() (+8 more)

### Community 11 - "@prisma/client"
Cohesion: 0.15
Nodes (24): countPendingRefundByCourse(), countPendingRefundByRegistration(), createInvoice(), createRegistration(), db(), findById(), findCourseById(), findMine() (+16 more)

### Community 12 - "openapi.js"
Cohesion: 0.16
Nodes (14): version, buildOperation(), ERROR_TEXT, fs, inspect(), LIMITERS, METHODS, moduleOrder() (+6 more)

### Community 13 - "authService.js"
Cohesion: 0.13
Nodes (19): hasSmtpConfig, nodemailer, sendMail(), crypto, createOtp(), findLatestOtp(), assertTeacherApproved(), crypto (+11 more)

### Community 14 - "prisma"
Cohesion: 0.17
Nodes (17): prisma, signAccessToken(), call(), check(), main(), call(), check(), codes() (+9 more)

### Community 15 - "reviewRepository.js"
Cohesion: 0.09
Nodes (36): { ContentStatus, ReviewStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createResponse(), createReview(), findActiveRegistration(), findAnyReviewByStudentAndCourse(), findCourseForReview() (+28 more)

### Community 16 - "FormAlert"
Cohesion: 0.20
Nodes (12): examApi, FormAlert(), secondsLeft(), useCountdown(), ExamTakePage(), ExamRoom(), toList(), QuestionCard() (+4 more)

### Community 17 - "Comment Repository"
Cohesion: 0.11
Nodes (32): authorSelect, commentSelect, { ContentStatus, RegistrationStatus }, COUNTED_REGISTRATION, courseGuardSelect, createComment(), createReply(), findActiveRegistration() (+24 more)

### Community 18 - "react"
Cohesion: 0.16
Nodes (22): authApi, AuthIllustration(), AuthShell(), useToast(), commonShape, forgotPasswordSchema, GENDERS, loginSchema (+14 more)

### Community 19 - "commentController.js"
Cohesion: 0.42
Nodes (8): create(), currentUser(), listByCourse(), remove(), removeReply(), reply(), update(), updateReply()

### Community 20 - "jwt.js"
Cohesion: 0.20
Nodes (14): createRefreshToken(), issueTokenPair(), sha256(), parseDurationToMs(), signRefreshToken(), bcrypt, call(), check() (+6 more)

### Community 21 - "couponService.js"
Cohesion: 0.12
Nodes (31): countInvoices(), countStudentUsage(), create(), db(), decrementUsedCount(), findByCode(), findById(), findCourseById() (+23 more)

### Community 22 - "categoryService.js"
Cohesion: 0.18
Nodes (20): buildWhere(), countRelations(), create(), findAndCount(), findByName(), remove(), update(), assertNameAvailable() (+12 more)

### Community 23 - "reportService.js"
Cohesion: 0.15
Nodes (20): PERMISSIONS, create(), findAndCount(), findById(), findOpenDuplicate(), findTarget(), include, OPEN_STATUSES (+12 more)

### Community 24 - "notificationService.js"
Cohesion: 0.13
Nodes (27): list, markAllRead, markRead, unreadCount, countUnread(), create(), createMany(), findAccountIdByStudentId() (+19 more)

### Community 25 - "storage.js"
Cohesion: 0.10
Nodes (38): updateAvatar(), create(), baseFolder(), crypto, driver(), EXTENSIONS, fs, getCloudinary() (+30 more)

### Community 26 - "courseRepository.js"
Cohesion: 0.12
Nodes (9): buildPublicWhere(), buildWhere(), courseInclude, findAndCount(), findPublicAndCount(), PUBLIC_SORTS, publicBaseWhere, publicDetailSelect (+1 more)

### Community 27 - "SoftLogoCanvas.jsx"
Cohesion: 0.32
Nodes (10): drawShadow(), easeInOutCubic(), easeInQuad(), easeOutCubic(), easeOutQuad(), getSource(), placement(), poseAt() (+2 more)

### Community 28 - "EmptyState"
Cohesion: 0.09
Nodes (42): categoryApi, enrollmentApi, ChatHistory(), Card(), COURSE_GRID_CLASS, CourseCardSkeleton(), CourseGrid(), EmptyState() (+34 more)

### Community 29 - "ProfileForm.jsx"
Cohesion: 0.18
Nodes (13): ChangePasswordForm(), ProfileForm(), ProfileInfo(), toFormValues(), toNull(), toPayload(), baseShape, changePasswordSchema (+5 more)

### Community 30 - "permissionMiddleware.js"
Cohesion: 0.29
Nodes (7): router, base, changeStatusSchema, createCouponSchema, updateCouponSchema, validateCouponSchema, { z }

### Community 31 - "useAuth"
Cohesion: 0.14
Nodes (18): accountApi, notificationApi, NotificationBell(), SHAKE, ProtectedRoute(), useAuth(), useMyRegistration(), useMarkRead() (+10 more)

### Community 32 - "adminService.js"
Cohesion: 0.13
Nodes (28): createAdministrator(), getAdministrator(), getMe(), listAdministrators(), listSystemFunctions(), setAdministratorPermissions(), setAdministratorStatus(), administratorInclude (+20 more)

### Community 33 - "teacherService.js"
Cohesion: 0.14
Nodes (21): getMyStats(), getPublic(), listForAdmin(), listPublic(), setApproval(), findByAccountId(), findPublicById(), getStats() (+13 more)

### Community 34 - "CourseExamTable.jsx"
Cohesion: 0.13
Nodes (32): StatusBadge(), TONES, CouponTable(), discountText(), fetchPendingPayments(), PaymentsTable(), PaymentTable(), AdminList() (+24 more)

### Community 35 - "database.js"
Cohesion: 0.17
Nodes (14): buildDatasourceUrl(), client, { PrismaClient }, PUBLIC_ACCOUNT_FIELDS, PUBLIC_MODELS, setParam(), WRITE_OPERATIONS, check() (+6 more)

### Community 36 - "CourseLearningPage.jsx"
Cohesion: 0.14
Nodes (19): learningApi, dayFormatter, formatSessionTime(), fromInputValue(), inputFormatter, sessionState(), timeFormatter, toInputValue() (+11 more)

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
Nodes (51): recommendationApi, Reveal(), RoadPath(), SHAPES, ScrollProgress(), SectionHeader(), FAQ_ITEMS, accordion (+43 more)

### Community 41 - "Course Routes & Validation"
Cohesion: 0.10
Nodes (22): adminNeedsPermission(), adminOnly, checkCoursePermission, courseEditor, router, teacherOnly, categoryId, changeStatusSchema (+14 more)

### Community 42 - "Exam Routes & Validation"
Cohesion: 0.14
Nodes (18): adminNeedsPermission(), ALL, checkAdminPermission, MANAGER, router, changeStatusSchema, createExamSchema, createQuestionSchema (+10 more)

### Community 43 - "PermissionsPage.jsx"
Cohesion: 0.27
Nodes (9): adminApi, CreateAdminDialog(), CreateAdminForm(), DEFAULT_VALUES, createAdminSchema, PermissionEditor(), fetchAdmins(), fetchFunctions() (+1 more)

### Community 44 - "getPagination"
Cohesion: 0.12
Nodes (22): list(), listConversations(), approve(), approveRefund(), completeRefund(), getById(), listAll(), listMine() (+14 more)

### Community 45 - "signAccessToken"
Cohesion: 0.23
Nodes (10): call(), check(), crypto, fs, main(), path, png, pngForm() (+2 more)

### Community 46 - "Learning Routes & Validation"
Cohesion: 0.16
Nodes (13): adminNeedsPermission(), checkAdminPermission, router, teacherOnly, courseIdParamSchema, createSessionSchema, httpsUrl, optionalUrl (+5 more)

### Community 47 - "authRepository.js"
Cohesion: 0.13
Nodes (25): ACCOUNT_SAFE_SELECT, consumeOtp(), createStudentAccount(), createTeacherAccount(), findByEmail(), findById(), findByIdSafe(), findLatestValidOtp() (+17 more)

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
Cohesion: 0.11
Nodes (37): CONFIRMED_REGISTRATION, countAttemptsByExams(), createExam(), createQuestion(), deleteExam(), deleteQuestion(), findCourseById(), findExamById() (+29 more)

### Community 52 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, bcrypt@^6.0.0, cloudinary@^2.11.0, cors@^2.8.6, express-rate-limit@^8.7.5, helmet@^8.3.0, jsonwebtoken@^9.0.3, npm@^11.21.1 (+12 more)

### Community 53 - "Auth Routes & Validation"
Cohesion: 0.11
Nodes (21): authCredentialLimiter, authIpLimiter, buildLimiter(), contentWriteLimiter, { rateLimit, ipKeyGenerator }, express, router, { MemoryStore } (+13 more)

### Community 54 - "TeacherExamsPage.jsx"
Cohesion: 0.23
Nodes (12): CourseSelect(), TableSkeleton(), Switch(), AdminExamsPage(), fetchCourses(), byNewest(), CourseExamTable(), ExamPreviewDialog() (+4 more)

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
Cohesion: 0.13
Nodes (35): ConfirmDialog(), DashboardPanel(), getPages(), Pagination(), STATUS_MAPS, AccountsFilterBar(), AccountsTable(), AccountsPage() (+27 more)

### Community 61 - "hardening.p2.test.js"
Cohesion: 0.29
Nodes (9): AVATAR_DIR, avatarForm(), BASE, call(), check(), countBy(), fs, main() (+1 more)

### Community 62 - "invoiceService.js"
Cohesion: 0.11
Nodes (44): getProof(), countPendingRefundByRegistration(), createSupportRequest(), db(), findInvoiceById(), findInvoices(), findStudentIdByAccountId(), findSupportRequestById() (+36 more)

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
Nodes (31): commentApi, reviewApi, ChatCourseCard(), ContentForm(), CourseCard(), CourseCover(), InlineConfirmDelete(), NotificationItem() (+23 more)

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

### Community 71 - "scripts.test.js"
Cohesion: 0.15
Nodes (16): asset(), check(), cloudStorage, fakeCloudinary(), fakePrisma(), fakeStorage(), FIELD_OF, fs (+8 more)

### Community 72 - "enrollment.test.js"
Cohesion: 0.29
Nodes (8): call(), check(), fs, main(), path, PNG, proofForm(), tokenOf()

### Community 73 - "exam.test.js"
Cohesion: 0.46
Nodes (7): call(), check(), correctOf(), leaksAnswer(), main(), makeQ(), wrongOf()

### Community 74 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, axios@^1.20.0, dayjs@^1.11.23, framer-motion@^14.9.1, @hookform/resolvers@^6.0.2, lucide-react@^1.68.0, react@^19.2.8, react-hook-form@^7.91.0 (+8 more)

### Community 75 - "resourceService.js"
Cohesion: 0.19
Nodes (13): findById(), create(), findAndCount(), findById(), findTeacherByAccountId(), include, remove(), { CategoryStatus } (+5 more)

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

### Community 80 - "SearchBox.jsx"
Cohesion: 0.23
Nodes (6): SearchBox(), SearchSuggestions(), StatusRow(), dropdown, queryClient, @tanstack/react-query

### Community 81 - "generateJson"
Cohesion: 0.31
Nodes (11): AiError, buildOpenAiBody(), callGemini(), callOpenAiCompatible(), describeConfig(), failIfNotOk(), generateJson(), getConfig() (+3 more)

### Community 89 - "commentRoutes.js"
Cohesion: 0.25
Nodes (8): router, writers, content, contentBodySchema, courseIdParamSchema, idParamSchema, replyIdParamSchema, { z }

### Community 90 - "PaymentDetailDialog.jsx"
Cohesion: 0.21
Nodes (13): invoiceApi, NoteDialog(), NoteForm(), ProofImage(), LoadingContext, useGlobalLoading(), useProofImage(), Body() (+5 more)

### Community 91 - "AdminCoursesPage.jsx"
Cohesion: 0.20
Nodes (14): courseApi, courseSchema, EDITABLE_STATUSES, EMPTY_COURSE, isNumber(), toFormValues(), AdminCourseEditPage(), TABS (+6 more)

### Community 92 - "CouponForm.jsx"
Cohesion: 0.38
Nodes (8): CouponForm(), couponSchema, EMPTY_COUPON, isNumber(), toBody(), toFormValues(), toIso(), vnDate

### Community 93 - "hash.js"
Cohesion: 0.17
Nodes (13): CATEGORIES, getDates(), main(), prisma, { PrismaClient }, TEACHERS, main(), prisma (+5 more)

### Community 94 - "redis.test.js"
Cohesion: 0.35
Nodes (11): check(), docker(), main(), path, ready(), sleep(), { spawn, execFileSync }, startServer() (+3 more)

### Community 95 - "authMiddleware.js"
Cohesion: 0.11
Nodes (18): authenticate(), authorize(), optionalAuthenticate(), readToken(), validate(), router, express, router (+10 more)

### Community 96 - "TeacherDashboardPage.jsx"
Cohesion: 0.33
Nodes (7): teacherApi, StatCard(), CountCard(), MyCoursesPanel(), RecentAttemptsPanel(), fetchStats(), TeacherDashboardPage()

### Community 97 - "reportRoutes.js"
Cohesion: 0.33
Nodes (7): adminOnly, router, createReportSchema, idParamSchema, processReportSchema, rejectReportSchema, { z }

### Community 98 - "ExamCountdown.jsx"
Cohesion: 0.33
Nodes (6): UPCOMING_EXAMS, CountdownCard(), ExamCountdown(), getParts(), pad(), TONES

### Community 99 - "adminValidator.js"
Cohesion: 0.29
Nodes (6): createAdminSchema, idParamSchema, listQuerySchema, updatePermissionsSchema, updateStatusSchema, { z }

### Community 100 - "react-router-dom"
Cohesion: 0.11
Nodes (30): couponApi, getMenuItems(), UserMenu(), LeaderRoute(), ADMIN_NAV, getManageNav(), TEACHER_NAV, APPROVAL_NOTICE (+22 more)

### Community 101 - "vite.config.js"
Cohesion: 0.29
Nodes (6): @tailwindcss/vite@^4.3.3, vite@^8.3.6, @vitejs/plugin-react@^6.1.1, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 102 - "account.test.js"
Cohesion: 0.57
Nodes (6): call(), callBoth(), check(), expectAllowed(), expectBlocked(), main()

### Community 103 - "comment.test.js"
Cohesion: 0.48
Nodes (6): call(), check(), ids(), main(), sleep(), stamp

### Community 104 - "resourceRoutes.js"
Cohesion: 0.20
Nodes (11): loadAdmin(), requireAdmin(), requireLeader(), requirePermission(), router, adminNeedsPermission(), checkAdminPermission, router (+3 more)

### Community 105 - "category.test.js"
Cohesion: 0.70
Nodes (4): call(), check(), main(), names()

### Community 106 - "TextField"
Cohesion: 0.12
Nodes (28): CourseForm(), toCourseBody(), loadImage(), toCoverFile(), ALLOWED, CoverUploader(), FormField(), inputClass() (+20 more)

### Community 107 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, db:generate, db:migrate, db:studio, dev, postinstall, start, test

### Community 108 - "lucide-react"
Cohesion: 0.14
Nodes (20): AuthLayout(), BottomNav(), Footer(), Header(), MainNav(), COURSES_ITEM, examPathFor(), getMenuItems() (+12 more)

### Community 109 - "GlobalLoadingOverlay.jsx"
Cohesion: 0.50
Nodes (4): react-dom@^19.2.8, GlobalLoadingOverlay(), OverlayContent(), react-dom

### Community 110 - "dotenv"
Cohesion: 0.40
Nodes (4): dotenv@^18.0.3, prisma@^6.19.3, dotenv, prisma

### Community 111 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 112 - "Button"
Cohesion: 0.13
Nodes (18): reportApi, schema, ReportDialog(), ReportForm(), schema, Button(), SIZES, VARIANTS (+10 more)

### Community 113 - "listByExam"
Cohesion: 0.67
Nodes (3): findExamBasic(), findManyByExam(), listByExam()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `couponService.js` to `chatbotRepository.js`, `courseService.js`, `@prisma/client`, `authService.js`, `reviewRepository.js`, `Comment Repository`, `categoryService.js`, `reportService.js`, `notificationService.js`, `storage.js`, `adminService.js`, `teacherService.js`, `database.js`, `recommendationRepository.js`, `Learning Sessions Backend`, `Exam Submission Grading`, `getPagination`, `authRepository.js`, `accountService.js`, `examService.js`, `invoiceService.js`, `invoiceRoutes.js`, `reviewController.js`, `resourceService.js`, `authMiddleware.js`, `adminValidator.js`, `resourceRoutes.js`, `listByExam`?**
  _High betweenness centrality (0.190) - this node is a cross-community bridge._
- **Should `buildPaginationMeta` be split into smaller, more focused modules?**
  _Cohesion score 0.0962566844919786 - nodes in this community are weakly interconnected._
- **Why does `react` connect `PaymentDetailDialog.jsx` to `react`, `FE_RStudy/package.json`, `ExamReviewPage.jsx`, `ChatPanel.jsx`, `FormAlert`, `react`, `SoftLogoCanvas.jsx`, `EmptyState`, `ProfileForm.jsx`, `useAuth`, `CourseExamTable.jsx`, `CourseLearningPage.jsx`, `motion.js`, `PermissionsPage.jsx`, `TeacherExamsPage.jsx`, `AppRoutes.jsx`, `useFetch.js`, `format.js`, `dependencies`, `ResourceBrowser.jsx`, `SearchBox.jsx`, `AdminCoursesPage.jsx`, `CouponForm.jsx`, `ExamCountdown.jsx`, `react-router-dom`, `TextField`, `lucide-react`, `GlobalLoadingOverlay.jsx`, `Button`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Should `Initial Database Migration` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._
- **Why does `@prisma/client` connect `resourceService.js` to `buildPaginationMeta`, `database.js`, `BE_RStudy/package.json`, `Exam Submission Grading`, `courseService.js`, `Course Routes & Validation`, `@prisma/client`, `reviewRepository.js`, `Comment Repository`, `examService.js`, `dependencies`, `couponService.js`, `categoryService.js`, `reportService.js`, `categoryRoutes.js`, `hash.js`, `invoiceService.js`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.12615384615384614 - nodes in this community are weakly interconnected._
- **Should `FE_RStudy/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14761904761904762 - nodes in this community are weakly interconnected._