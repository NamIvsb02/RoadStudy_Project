// Chạy: node tests/course.students.test.js   (server phải đang chạy ở terminal khác)
// Kiểm tra GET /course/mine/:id/students: giáo viên chỉ xem học viên đã thanh toán của khóa mình,
// không lộ số điện thoại, cùng các nhánh 400/401/403/404.
// Test tự tạo dữ liệu tạm bằng Prisma và tự xóa khi xong.
require('dotenv').config();
const crypto = require('crypto');
const prisma = require('../src/config/database');
const { authHeaders } = require('./helpers/auth');

const BASE = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}/api/course`;
const stamp = Date.now();

let passed = 0;
let failed = 0;

const call = async (path, auth) => {
  const res = await fetch(`${BASE}${path}`, { headers: auth ? authHeaders(auth) : {} });
  let json = null;
  try {
    json = await res.json();
  } catch (_) {}
  return { status: res.status, json };
};

const check = (name, condition, detail = '') => {
  if (condition) {
    passed++;
    console.log(`  PASS  ${name}`);
  } else {
    failed++;
    console.log(`  FAIL  ${name}${detail ? `  -> ${detail}` : ''}`);
  }
};

async function main() {
  console.log(`Kiểm tra danh sách học viên của khóa tại ${BASE}\n`);
  const accounts = [];
  const registrations = [];
  let course = null;

  const makeAccount = async (tag, role, extra = {}) => {
    const account = await prisma.account.create({
      data: {
        fullName: `CourseStudents ${tag}`,
        email: `coursestudents.${tag}.${stamp}@example.com`,
        phoneNumber: '0900000000',
        passwordHash: 'x',
        role,
        status: 'HOAT_DONG',
        ...extra,
      },
      include: { teacher: true, student: true },
    });
    accounts.push(account.id);
    return account;
  };
  const teacherProfile = (approvalStatus) => ({
    create: { specialization: 'x', biography: 'x', teachingExperience: 'x', approvalStatus },
  });

  try {
    const owner = await makeAccount('owner', 'TEACHER', { teacher: teacherProfile('DA_DUYET') });
    const other = await makeAccount('other', 'TEACHER', { teacher: teacherProfile('DA_DUYET') });
    const pending = await makeAccount('pending', 'TEACHER', { teacher: teacherProfile('CHO_DUYET') });
    const admin = await makeAccount('admin', 'ADMINISTRATOR', { administrator: { create: { isLeader: false } } });
    const paid = await makeAccount('paid', 'STUDENT', { student: { create: {} } });
    const waiting = await makeAccount('waiting', 'STUDENT', { student: { create: {} } });
    const cancelled = await makeAccount('cancelled', 'STUDENT', { student: { create: {} } });
    const refunded = await makeAccount('refunded', 'STUDENT', { student: { create: {} } });

    const category = await prisma.category.findFirst({ where: { status: 'HOAT_DONG' } });
    course = await prisma.course.create({
      data: {
        courseName: `CourseStudents ${stamp}`,
        description: 'Khóa tạm cho test',
        price: 0,
        status: 'DANG_MO',
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 3600 * 1000),
        categoryId: category.id,
        teacherId: owner.teacher.id,
      },
    });
    for (const [student, status] of [
      [paid, 'DA_THANH_TOAN'],
      [waiting, 'CHO_THANH_TOAN'],
      [cancelled, 'DA_HUY'],
      [refunded, 'HOAN_TIEN'],
    ]) {
      const reg = await prisma.courseRegistration.create({
        data: { studentId: student.student.id, courseId: course.id, status },
      });
      registrations.push(reg.id);
    }

    const ownerAuth = { who: owner.id, role: 'TEACHER' };

    console.log('[Luồng chính]');
    let r = await call(`/mine/${course.id}/students`, ownerAuth);
    const items = r.json?.data?.items || [];
    check('Giáo viên phụ trách -> 200', r.status === 200, `${r.status} ${r.json?.message}`);
    check('Chỉ có học viên đã thanh toán (1 người)', items.length === 1 && r.json?.data?.pagination?.total === 1, JSON.stringify(items.map((i) => i.status)));
    check('Đúng học viên đã thanh toán', items[0]?.student?.id === paid.student.id);
    check('Trả kèm tên khóa học', r.json?.data?.course?.courseName === course.courseName);
    check('Có họ tên và email', items[0]?.student?.account?.fullName === paid.fullName && items[0]?.student?.account?.email === paid.email);
    const raw = JSON.stringify(r.json?.data || {});
    check('Không lộ số điện thoại và passwordHash', !raw.includes('phoneNumber') && !raw.includes('passwordHash'));

    r = await call(`/mine/${course.id}/students?q=${encodeURIComponent(paid.email.toUpperCase())}`, ownerAuth);
    check('Tìm theo email (không phân biệt hoa thường) -> 1', r.json?.data?.items?.length === 1, `${r.status}`);
    r = await call(`/mine/${course.id}/students?q=${encodeURIComponent('khong-ai-ten-nay')}`, ownerAuth);
    check('Tìm không khớp -> danh sách rỗng', r.status === 200 && r.json?.data?.items?.length === 0, `${r.status}`);
    r = await call(`/mine/${course.id}/students?q=${encodeURIComponent(waiting.email)}`, ownerAuth);
    check('Tìm học viên chưa thanh toán -> không có', r.status === 200 && r.json?.data?.items?.length === 0);

    console.log('\n[Phân quyền và lỗi]');
    r = await call(`/mine/${course.id}/students`, null);
    check('Không có token -> 401', r.status === 401, `${r.status}`);
    r = await call(`/mine/${course.id}/students`, { who: paid.id, role: 'STUDENT' });
    check('Học viên -> 403', r.status === 403, `${r.status}`);
    r = await call(`/mine/${course.id}/students`, { who: admin.id, role: 'ADMINISTRATOR' });
    check('Quản trị viên -> 403', r.status === 403, `${r.status}`);
    r = await call(`/mine/${course.id}/students`, { who: pending.id, role: 'TEACHER' });
    check('Giáo viên chưa được duyệt -> 403', r.status === 403, `${r.status} ${r.json?.message}`);
    r = await call(`/mine/${course.id}/students`, { who: other.id, role: 'TEACHER' });
    check('Giáo viên khác -> 404', r.status === 404, `${r.status} ${r.json?.message}`);
    r = await call(`/mine/${crypto.randomUUID()}/students`, ownerAuth);
    check('Khóa không tồn tại -> 404', r.status === 404, `${r.status}`);
    r = await call('/mine/khong-phai-uuid/students', ownerAuth);
    check('Id không phải UUID -> 404 (như các route khác của course)', r.status === 404, `${r.status}`);
    r = await call(`/mine/${'x'.repeat(37)}/students`, ownerAuth);
    check('Id dài quá 36 ký tự -> 400', r.status === 400, `${r.status}`);
  } finally {
    await prisma.courseRegistration.deleteMany({ where: { id: { in: registrations } } });
    if (course) await prisma.course.deleteMany({ where: { id: course.id } });
    await prisma.notification.deleteMany({ where: { accountId: { in: accounts } } });
    await prisma.administrator.deleteMany({ where: { accountId: { in: accounts } } });
    await prisma.teacher.deleteMany({ where: { accountId: { in: accounts } } });
    await prisma.student.deleteMany({ where: { accountId: { in: accounts } } });
    await prisma.account.deleteMany({ where: { id: { in: accounts } } });
  }

  console.log(`\nKẾT QUẢ: ${passed} đạt, ${failed} lỗi`);
  process.exitCode = failed ? 1 : 0;
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
