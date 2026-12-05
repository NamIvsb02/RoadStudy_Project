import { useCallback, useState } from "react";
import { useParams } from "react-router-dom";
import { courseApi } from "../../api/courseApi";
import BackButton from "../../components/common/BackButton";
import DashboardPanel from "../../components/common/DashboardPanel";
import Pagination from "../../components/common/Pagination";
import Avatar from "../../components/ui/Avatar";
import { ROUTES } from "../../constants/routes";
import { useFetch } from "../../hooks/useFetch";
import { formatDateTime } from "../../utils/format";
import SearchField from "../manage/SearchField";
import { TABLE, TBODY, TD, TH, TR } from "../manage/tableStyles";

const LIMIT = 10;

export default function TeacherCourseStudentsPage() {
  const { id } = useParams();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const request = useCallback(
    () =>
      courseApi.getMyStudents(id, {
        ...(search && { q: search }),
        page,
        limit: LIMIT,
      }),
    [id, search, page],
  );
  const { data, loading, error } = useFetch(request);
  const items = data?.items ?? [];
  const total = data?.pagination?.total;

  const handleSearch = (keyword) => {
    setSearch(keyword);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      <BackButton fallback={ROUTES.TEACHER.COURSES}>Quay lại danh sách khóa học</BackButton>
      {data && <h1 className="text-xl font-semibold text-ink">{data.course.courseName}: Học viên</h1>}
      <SearchField placeholder="Tìm họ tên hoặc email, nhấn Enter" label="Tìm học viên" onSearch={handleSearch} />
      <DashboardPanel
        title={total === undefined ? "Học viên đã thanh toán" : `Học viên đã thanh toán (${total})`}
        skeleton="table"
        flush
        loading={loading}
        error={error}
        empty={items.length === 0}
        emptyText={search ? "Không tìm thấy học viên phù hợp." : "Khóa học chưa có học viên nào thanh toán."}
      >
        <table className={`${TABLE} min-w-[560px]`}>
          <thead>
            <tr>
              <th className={TH}>Học viên</th>
              <th className={TH}>Email</th>
              <th className={TH}>Ngày đăng ký</th>
            </tr>
          </thead>
          <tbody className={TBODY}>
            {items.map((registration) => {
              const { fullName, email, avatarUrl } = registration.student.account;
              return (
                <tr key={registration.id} className={TR}>
                  <td className={TD}>
                    <div className="flex items-center gap-3">
                      <Avatar name={fullName} src={avatarUrl} size="sm" />
                      <span className="font-medium">{fullName}</span>
                    </div>
                  </td>
                  <td className={TD}>{email}</td>
                  <td className={TD}>{formatDateTime(registration.registeredAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </DashboardPanel>
      <Pagination pagination={data?.pagination} onChange={setPage} />
    </div>
  );
}
