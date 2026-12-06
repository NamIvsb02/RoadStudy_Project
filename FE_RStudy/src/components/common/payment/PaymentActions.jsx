import { Ban, Undo2 } from "lucide-react";
import { isWithinRefundWindow } from "../../../utils/refund";
import Button from "../../ui/Button";

export default function PaymentActions({
  state,
  invoice,
  pendingRefund,
  onCancel,
  onRefund,
}) {
  if (state === "AWAITING" || state === "REJECTED") {
    return (
      <Button variant="secondary" onClick={onCancel}>
        <Ban size={16} />
        Hủy đăng ký
      </Button>
    );
  }

  if (pendingRefund) {
    return (
      <p className="rounded-lg bg-info/10 px-3 py-2 text-sm text-info">
        Yêu cầu hoàn tiền của bạn đang được xử lý.
      </p>
    );
  }

  if (state === "REVIEWING") {
    return (
      <Button variant="secondary" onClick={() => onRefund("CANCEL")}>
        <Undo2 size={16} />
        Hủy và yêu cầu hoàn tiền
      </Button>
    );
  }

  if (state === "PAID") {
    if (!isWithinRefundWindow(invoice.paidAt)) {
      return (
        <p className="text-sm text-muted">
          Đã quá 24 giờ kể từ khi thanh toán, không thể yêu cầu hoàn tiền.
        </p>
      );
    }
    return (
      <Button variant="secondary" onClick={() => onRefund("PAID")}>
        <Undo2 size={16} />
        Yêu cầu hoàn tiền
      </Button>
    );
  }

  return null;
}
