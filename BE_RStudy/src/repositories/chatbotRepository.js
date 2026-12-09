const prisma = require("../config/database");
const { courseSelect } = require("./recommendationRepository");

const db = (tx) => tx || prisma;

const messageInclude = {
    recommendations: { include: { course: { select: courseSelect } } },
};

const findStudentIdByAccountId = async (accountId) => {
    const student = await prisma.student.findUnique({ where: { accountId }, select: { id: true } });
    return student ? student.id : null;
};

const createConversation = (studentId, tx) => db(tx).aiConversation.create({ data: { studentId } });

const withStudentLock = (studentId, work) =>
    prisma.$transaction(
        async (tx) => {
            const [{ locked }] = await tx.$queryRaw`SELECT pg_try_advisory_xact_lock(hashtext(${`chatbot:${studentId}`}::text)) AS locked`;
            return locked ? work(tx) : null;
        },
        { maxWait: 10000, timeout: 10000 }
    );

const findConversationById = (id) => prisma.aiConversation.findUnique({ where: { id } });

const findConversations = (where, { skip, take }) =>
    Promise.all([
        prisma.aiConversation.findMany({
            where,
            skip,
            take,
            orderBy: { startTime: "desc" },
            include: {
                _count: { select: { messages: true } },
                messages: { where: { senderType: "STUDENT" }, orderBy: { sentAt: "asc" }, take: 1, select: { content: true } },
            },
        }),
        prisma.aiConversation.count({ where }),
    ]);

const findMessages = (conversationId) =>
    prisma.aiMessage.findMany({ where: { conversationId }, orderBy: { sentAt: "asc" }, include: messageInclude });

const findRecentMessages = async (conversationId, take) => {
    const rows = await prisma.aiMessage.findMany({
        where: { conversationId },
        orderBy: { sentAt: "desc" },
        take,
        select: { senderType: true, content: true, recommendations: { select: { course: { select: { courseName: true } } } } },
    });
    return rows.reverse();
};

const countRecentStudentMessages = (studentId, since, tx) =>
    db(tx).aiMessage.count({
        where: { senderType: "STUDENT", sentAt: { gte: since }, conversation: { studentId } },
    });

const createStudentMessage = (conversationId, content, tx) =>
    db(tx).aiMessage.create({ data: { senderType: "STUDENT", content, conversationId }, include: messageInclude });

const createAiMessage = (conversationId, content, recommendations) =>
    prisma.aiMessage.create({
        data: {
            senderType: "AI",
            content,
            conversationId,
            recommendations: {
                create: recommendations.map((item) => ({ courseId: item.courseId, recommendationReason: item.reason })),
            },
        },
        include: messageInclude,
    });

module.exports = {
    findStudentIdByAccountId,
    createConversation,
    withStudentLock,
    findConversationById,
    findConversations,
    findMessages,
    findRecentMessages,
    countRecentStudentMessages,
    createStudentMessage,
    createAiMessage,
};