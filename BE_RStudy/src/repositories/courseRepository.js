const prisma = require('../config/database');

const courseInclude = {
  category: { select: { id: true, categoryName: true, status: true } },
  teacher: {
    select: {
      id: true,
      specialization: true,
      approvalStatus: true,
      account: { select: { fullName: true, avatarUrl: true } },
    },
  },
};

const buildWhere = ({ q, status, categoryId, teacherId }) => ({
  ...(status && { status }),
  ...(categoryId && { categoryId }),
  ...(teacherId && { teacherId }),
  ...(q && { courseName: { contains: q, mode: 'insensitive' } }),
});

const findTeacherByAccountId = (accountId) =>
  prisma.teacher.findUnique({ where: { accountId } });

const findAndCount = async ({ q, status, categoryId, teacherId, skip, take }) => {
  const where = buildWhere({ q, status, categoryId, teacherId });
  const [items, total] = await Promise.all([
    prisma.course.findMany({
      where,
      skip,
      take,
      orderBy: { updatedAt: 'desc' },
      include: courseInclude,
    }),
    prisma.course.count({ where }),
  ]);
  return { items, total };
};

const countActiveRegistrations = (courseId) =>
  prisma.courseRegistration.count({
    where: { courseId, status: { in: ['CHO_THANH_TOAN', 'DA_THANH_TOAN'] } },
  });

const findById = (id) => prisma.course.findUnique({ where: { id }, include: courseInclude });

const findOwnById = (id, teacherId) =>
  prisma.course.findFirst({ where: { id, teacherId }, include: courseInclude });

const findStudentsAndCount = async ({ courseId, statuses, q, skip, take }) => {
  const where = {
    courseId,
    status: { in: statuses },
    ...(q && {
      student: {
        account: {
          OR: [
            { fullName: { contains: q, mode: 'insensitive' } },
            { email: { contains: q, mode: 'insensitive' } },
          ],
        },
      },
    }),
  };
  const [items, total] = await Promise.all([
    prisma.courseRegistration.findMany({
      where,
      skip,
      take,
      orderBy: [{ registeredAt: 'desc' }, { id: 'asc' }],
      select: {
        id: true,
        registeredAt: true,
        status: true,
        student: {
          select: {
            id: true,
            account: { select: { fullName: true, email: true, avatarUrl: true } },
          },
        },
      },
    }),
    prisma.courseRegistration.count({ where }),
  ]);
  return { items, total };
};

const create = (data) => prisma.course.create({ data, include: courseInclude });

const update = (id, data) => prisma.course.update({ where: { id }, data, include: courseInclude });


const transition = async (id, fromStatuses, toStatus) => {
  const result = await prisma.course.updateMany({
    where: { id, status: { in: fromStatuses } },
    data: { status: toStatus },
  });
  return result.count;
};

const publicBaseWhere = {
  status: 'DANG_MO',
  category: { status: 'HOAT_DONG' },
};

const publicListSelect = {
  id: true,
  courseName: true,
  description: true,
  price: true,
  coverImageUrl: true,
  startDate: true,
  endDate: true,
  category: { select: { id: true, categoryName: true } },
  teacher: {
    select: {
      id: true,
      specialization: true,
      account: { select: { fullName: true, avatarUrl: true } },
    },
  },
};

const publicDetailSelect = {
  ...publicListSelect,
  createdAt: true,
  teacher: {
    select: {
      id: true,
      specialization: true,
      biography: true,
      teachingExperience: true,
      account: { select: { fullName: true, avatarUrl: true } },
    },
  },
};

const PUBLIC_SORTS = {
  newest: [{ createdAt: 'desc' }, { id: 'asc' }],
  price_asc: [{ price: 'asc' }, { createdAt: 'desc' }, { id: 'asc' }],
  price_desc: [{ price: 'desc' }, { createdAt: 'desc' }, { id: 'asc' }],
  start_soon: [{ startDate: 'asc' }, { id: 'asc' }],
  name: [{ courseName: 'asc' }, { id: 'asc' }],
};

const buildPublicWhere = ({ q, categoryId, teacherId, minPrice, maxPrice }) => {
  const hasPrice = minPrice !== undefined || maxPrice !== undefined;
  return {
    ...publicBaseWhere,
    ...(categoryId && { categoryId }),
    ...(teacherId && { teacherId }),
    ...(hasPrice && {
      price: {
        ...(minPrice !== undefined && { gte: minPrice }),
        ...(maxPrice !== undefined && { lte: maxPrice }),
      },
    }),
    ...(q && {
      OR: [
        { courseName: { contains: q, mode: 'insensitive' } },
        { category: { categoryName: { contains: q, mode: 'insensitive' } } },
        { teacher: { account: { fullName: { contains: q, mode: 'insensitive' } } } },
      ],
    }),
  };
};

const findPublicAndCount = async ({ sort = 'newest', skip, take, ...filters }) => {
  const where = buildPublicWhere(filters);
  const [items, total] = await Promise.all([
    prisma.course.findMany({
      where,
      skip,
      take,
      orderBy: PUBLIC_SORTS[sort] || PUBLIC_SORTS.newest,
      select: publicListSelect,
    }),
    prisma.course.count({ where }),
  ]);
  return { items, total };
};

const findPublicById = (id) =>
  prisma.course.findFirst({ where: { id, ...publicBaseWhere }, select: publicDetailSelect });


const getRatingStats = async (courseIds) => {
  if (!courseIds.length) return new Map();
  const rows = await prisma.review.groupBy({
    by: ['courseId'],
    where: { courseId: { in: courseIds }, status: 'HIEN_THI' },
    _avg: { rating: true },
    _count: { _all: true },
  });
  return new Map(
    rows.map((r) => [r.courseId, { averageRating: r._avg.rating, reviewCount: r._count._all }])
  );
};

module.exports = {
  findTeacherByAccountId,
  findAndCount,
  findById,
  findOwnById,
  countActiveRegistrations,
  findStudentsAndCount,
  create,
  update,
  transition,
  findPublicAndCount,
  findPublicById,
  getRatingStats,
};