const prisma = require("../config/database");

const db = (tx) => tx || prisma;

const RELEASED_INVOICE_STATUSES = ["THAT_BAI", "DA_HUY"];

const findMany = (where, { skip, take }) =>
    Promise.all([
        prisma.discountCode.findMany({ where, skip, take, orderBy: { startDate: "desc" } }),
        prisma.discountCode.count({ where }),
    ]);

const findById = (id, tx) => db(tx).discountCode.findUnique({ where: { id } });

const findByCode = (code, tx) => db(tx).discountCode.findUnique({ where: { code } });

const create = (data) => prisma.discountCode.create({ data });

const update = (id, data) => prisma.discountCode.update({ where: { id }, data });

const remove = (id) => prisma.discountCode.delete({ where: { id } });

const countInvoices = (discountCodeId) => prisma.invoice.count({ where: { discountCodeId } });

const countStudentUsage = (discountCodeId, studentId, tx) =>
    db(tx).invoice.count({
        where: { discountCodeId, studentId, status: { notIn: RELEASED_INVOICE_STATUSES } },
    });

const findStudentIdByAccountId = async (accountId) => {
    const student = await prisma.student.findUnique({ where: { accountId }, select: { id: true } });
    return student ? student.id : null;
};

const findCourseById = (id) =>
    prisma.course.findUnique({ where: { id }, select: { id: true, price: true } });

const incrementUsedCount = async (id, usageLimit, tx) => {
    const result = await db(tx).discountCode.updateMany({
        where: { id, usedCount: { lt: usageLimit } },
        data: { usedCount: { increment: 1 } },
    });
    return result.count === 1;
};

const decrementUsedCount = (id, tx) =>
    db(tx).discountCode.updateMany({
        where: { id, usedCount: { gt: 0 } },
        data: { usedCount: { decrement: 1 } },
    });

module.exports = {
    decrementUsedCount,
    findMany,
    findById,
    findByCode,
    create,
    update,
    remove,
    countInvoices,
    countStudentUsage,
    findStudentIdByAccountId,
    findCourseById,
    incrementUsedCount,
};