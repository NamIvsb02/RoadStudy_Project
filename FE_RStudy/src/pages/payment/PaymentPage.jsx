import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { enrollmentApi } from "../../api/enrollmentApi";
import BackButton from "../../components/common/BackButton";
import ErrorState from "../../components/common/ErrorState";
import PageSkeleton from "../../components/common/PageSkeleton";
import { ROUTES } from "../../constants/routes";
import { useFetch } from "../../hooks/useFetch";
import PaymentActions from "./PaymentActions";
import PaymentSteps from "./PaymentSteps";
import PaymentSummary from "./PaymentSummary";
import ProofSection from "./ProofSection";
import TransferInfo from "./TransferInfo";
import { NOTICES, TONES, getStage } from "./paymentState";
import { useQueryClient } from "@tanstack/react-query";

export default function PaymentPage() {
  const { id } = useParams();
  const request = useCallback(() => enrollmentApi.getById(id), [id]);
  const { data, loading, error, reload } = useFetch(request);
  const [version, setVersion] = useState(0);
  const queryClient = useQueryClient();
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["enrollment"] });
    reload();
  };

  if (loading) return <PageSkeleton />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  const stage = getStage(data);
  const notice = stage === "REJECTED" ? { tone: "danger", text: `Thanh toán bị từ chối. Lý do: ${data.invoice.rejectionReason ?? "không rõ"}. Bạn có thể gửi lại minh chứng.` } : NOTICES[stage];
  const awaiting = ["AWAITING", "REVIEWING", "REJECTED"].includes(stage);

  const handleUploaded = () => {
    setVersion((value) => value + 1);
    refresh();
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
      <BackButton fallback={ROUTES.MY_COURSES}>Quay lại khóa học của tôi</BackButton>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-2xl font-bold text-ink">Thanh toán khóa học</h1>
        <div className="lg:w-[30rem]">
          <PaymentSteps stage={stage} />
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:grid-rows-[auto_1fr] lg:items-start">
        <div className="lg:col-start-2 lg:row-start-1">
          <PaymentSummary registration={data} />
        </div>
        <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <p role="status" className={`rounded-lg px-4 py-3 text-sm ${TONES[notice.tone]}`}>
            {notice.text}
          </p>
          {stage === "PAID" && (
            <div className="flex flex-wrap gap-x-4 text-sm font-semibold">
              <Link to={ROUTES.EXAMS} className="inline-flex h-11 items-center text-primary hover:underline">
                Đi tới bài thi
              </Link>
              <Link to={ROUTES.MY_COURSES} className="inline-flex h-11 items-center text-primary hover:underline">
                Khóa học của tôi
              </Link>
            </div>
          )}
          {awaiting && data.paymentInfo && <TransferInfo info={data.paymentInfo} />}
          {awaiting && <ProofSection invoice={data.invoice} version={version} onUploaded={handleUploaded} />}
        </div>
        <div className="lg:col-start-2 lg:row-start-2">
          <PaymentActions registration={data} stage={stage} onChanged={refresh} />
        </div>
      </div>
    </div>
  );
}
