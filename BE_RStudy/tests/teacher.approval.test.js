// Chạy: node tests/teacher.approval.test.js   (server phải đang chạy ở terminal khác)
// Kiểm tra duyệt giáo viên: giáo viên chưa xác minh email (CHO_XAC_MINH) không nằm trong danh sách duyệt
// và gọi thẳng API duyệt cũng bị chặn 409; cùng các nhánh 401/403/404.
// Test tự tạo dữ liệu tạm bằng Prisma và tự xóa khi xong.
require('dotenv').config();
const crypto = require('crypto');
const prisma = require('../src/config/database');
const { authHeaders } = require('./helpers/auth');

const BASE = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}/api/teacher`;
const stamp = Date.now();

let passed = 0;
let failed = 0;

const call = async (method, path, body, auth) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(auth ? authHeaders(auth) : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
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
  console.log(`Kiểm tra duyệt giáo viên tại ${BASE}\n`);
  const accounts = [];
  const makeAccount = async (tag, role, extra = {}) => {
    const account = await prisma.account.create({
      data: { fullName: `TeacherApproval ${tag}`, email: `teacherapproval.${tag}.${stamp}@example.com`, passwordHash: 'x', role, status: 'HOAT_DONG', ...extra },
      include: { teacher: true, administrator: true },
    });
    accounts.push(account.id);
    return account;
  };
  const teacherProfile = { create: { specialization: 'x', biography: 'x', teachingExperience: 'x', approvalStatus: 'CHO_DUYET' } };

  const unverified = await makeAccount('unverified', 'TEACHER', { status: 'CHO_XAC_MINH', teacher: teacherProfile });
  const verified = await makeAccount('verified', 'TEACHER', { teacher: teacherProfile });
  const student = await makeAccount('student', 'STUDENT', { student: { create: {} } });
  const adminNoPerm = await makeAccount('admin-noperm', 'ADMINISTRATOR', { administrator: { create: { isLeader: false } } });
  const adminWithPerm = await makeAccount('admin-perm', 'ADMINISTRATOR', { administrator: { create: { isLeader: false } } });
  const fn = await prisma.systemFunction.findUnique({ where: { functionName: 'DUYET_GIAO_VIEN' } });
  await prisma.permissionAssignment.create({ data: { administratorId: adminWithPerm.administrator.id, functionId: fn.id } });

  const admin = { who: adminWithPerm.id, role: 'ADMINISTRATOR' };
  const search = `teacherapproval.`;

  try {
    console.log('[Danh sách duyệt]');
    let r = await call('GET', `/admin/list?search=${encodeURIComponent(search)}&limit=100`, null, admin);
    const ids = (r.json?.data?.items || []).map((t) => t.id);
    check('GET /admin/list -> 200', r.status === 200, `${r.status} ${r.json?.message}`);
    check('Không có giáo viên chưa xác minh email', !ids.includes(unverified.teacher.id));
    check('Có giáo viên đã xác minh đang chờ duyệt', ids.includes(verified.teacher.id));

    console.log('\n[Duyệt qua API]');
    r = await call('PATCH', `/${unverified.teacher.id}/approval`, { approvalStatus: 'DA_DUYET' }, admin);
    check('Duyệt giáo viên chưa xác minh -> 409', r.status === 409, `${r.status} ${r.json?.message}`);
    r = await call('PATCH', `/${unverified.teacher.id}/approval`, { approvalStatus: 'TU_CHOI' }, admin);
    check('Từ chối giáo viên chưa xác minh -> 409', r.status === 409, `${r.status} ${r.json?.message}`);
    const after = await prisma.teacher.findUnique({ where: { id: unverified.teacher.id } });
    check('approvalStatus vẫn là CHO_DUYET', after.approvalStatus === 'CHO_DUYET', after.approvalStatus);

    r = await call('PATCH', `/${verified.teacher.id}/approval`, { approvalStatus: 'DA_DUYET' }, admin);
    check('Duyệt giáo viên đã xác minh -> 200 DA_DUYET', r.status === 200 && r.json?.data?.approvalStatus === 'DA_DUYET', `${r.status} ${r.json?.message}`);

    r = await call('PATCH', `/${crypto.randomUUID()}/approval`, { approvalStatus: 'DA_DUYET' }, admin);
    check('Giáo viên không tồn tại -> 404', r.status === 404, `${r.status} ${r.json?.message}`);

    console.log('\n[Phân quyền]');
    r = await call('PATCH', `/${verified.teacher.id}/approval`, { approvalStatus: 'TU_CHOI' }, null);
    check('Không có token -> 401', r.status === 401, `${r.status}`);
    r = await call('PATCH', `/${verified.teacher.id}/approval`, { approvalStatus: 'TU_CHOI' }, { who: adminNoPerm.id, role: 'ADMINISTRATOR' });
    check('Admin không có DUYET_GIAO_VIEN -> 403', r.status === 403, `${r.status}`);
    r = await call('PATCH', `/${verified.teacher.id}/approval`, { approvalStatus: 'TU_CHOI' }, { who: student.id, role: 'STUDENT' });
    check('Học viên -> 403', r.status === 403, `${r.status}`);
  } finally {
    await prisma.notification.deleteMany({ where: { accountId: { in: accounts } } });
    await prisma.permissionAssignment.deleteMany({ where: { administratorId: adminWithPerm.administrator.id } });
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
