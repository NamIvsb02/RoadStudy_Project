import { useCallback, useState } from "react";
import { enrollmentApi } from "../../../api/enrollmentApi";
import { invoiceApi } from "../../../api/invoiceApi";
import { useFetch } from "../../../hooks/useFetch";
import { useToast } from "../../../hooks/useToast";
import {
  getPaymentState,
  PENDING_REFUND_STATUSES,
} from "../../../utils/paymentState";
import ErrorState from "../../ui/ErrorState";
import LoadingState from "../../ui/LoadingState";
import Modal from "../../ui/Modal";
import ConfirmDialog from "../ConfirmDialog";
import PaymentActions from "./PaymentActions";
import PaymentInfoPanel from "./PaymentInfoPanel";
import PaymentStateBanner from "./PaymentStateBanner";
import PaymentSummary from "./PaymentSummary";
import ProofImage from "./ProofImage";
import ProofUploader from "./ProofUploader";
import RefundRequestModal from "./RefundRequestModal";

function PaymentContent({ registrationId, onClose, onChanged }) {
  const toast = useToast();
  const detailRequest = useCallback(
    () => enrollmentApi.getById(registrationId),
    [registrationId],
  );
  const refundRequest = useCallback(
    () => invoiceApi.getMyRefundRequests({ limit: 100 }),
    [],
  );
  const detail = useFetch(detailRequest);
  const refunds = useFetch(refundRequest);
  const [refund, setRefund] = useState({ open: false, mode: "PAID" });
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const refresh = () => {
    detail.reload();
    refunds.reload();
    onChanged();
  };

  if (detail.loading || refunds.loading) return <LoadingState />;
  const error = detail.error || refunds.error;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  const registration = detail.data;
  const { invoice, paymentInfo } = registration;
  const state = getPaymentState(registration.status, invoice);
  const pendingRefund = refunds.data.items.some(
    (item) =>
      item.registrationId === registration.id &&
      PENDING_REFUND_STATUSES.includes(item.status),
  );
  const needsTransfer = state === "AWAITING" || state === "REJECTED";

  const handleCancel = async () => {
    setCancelling(true);
    try {
      const res = await enrollmentApi.cancel(registration.id);
      toast.success(res.message);
      onChanged();
      onClose();
    } catch (err) {
      toast.error(err.message);
      setConfirmCancel(false);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="font-medium text-ink">{registration.course.courseName}</p>
      <PaymentStateBanner
        state={state}
        registration={registration}
        invoice={invoice}
      />
      {invoice && <PaymentSummary invoice={invoice} />}
      {needsTransfer && paymentInfo && (
        <PaymentInfoPanel paymentInfo={paymentInfo} />
      )}
      {needsTransfer && (
        <ProofUploader
          invoiceId={invoice.id}
          resend={state === "REJECTED"}
          onUploaded={refresh}
        />
      )}
      {state === "REVIEWING" && <ProofImage invoiceId={invoice.id} />}
      <PaymentActions
        state={state}
        invoice={invoice}
        pendingRefund={pendingRefund}
        onCancel={() => setConfirmCancel(true)}
        onRefund={(mode) => setRefund({ open: true, mode })}
      />
      <ConfirmDialog
        open={confirmCancel}
        title="Hủy đăng ký khóa học?"
        message="Đơn đăng ký sẽ bị hủy. Bạn có thể đăng ký lại khóa học này sau."
        confirmLabel="Hủy đăng ký"
        cancelLabel="Giữ lại"
        danger
        loading={cancelling}
        onConfirm={handleCancel}
        onCancel={() => setConfirmCancel(false)}
      />
      <RefundRequestModal
        open={refund.open}
        mode={refund.mode}
        invoiceId={invoice?.id}
        onClose={() => setRefund((prev) => ({ ...prev, open: false }))}
        onDone={() => {
          setRefund((prev) => ({ ...prev, open: false }));
          refresh();
        }}
      />
    </div>
  );
}

export default function PaymentModal({
  open,
  registrationId,
  onClose,
  onChanged,
}) {
  return (
    <Modal open={open} title="Thanh toán khóa học" onClose={onClose} size="lg">
      {open && (
        <PaymentContent
          registrationId={registrationId}
          onClose={onClose}
          onChanged={onChanged}
        />
      )}
    </Modal>
  );
}
