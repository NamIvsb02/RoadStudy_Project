import { CircleCheck, CircleX, Clock, Landmark } from "lucide-react";
import { formatDateTime } from "../../../utils/format";
import StatusBadge from "../../ui/StatusBadge";

const STATES = {
  AWAITING: {
    icon: Landmark,
    box: "bg-warning/10",
    color: "text-warning",
    title: "Chờ chuyển khoản",
    description:
      "Chuyển khoản theo thông tin bên dưới, sau đó gửi ảnh minh chứng.",
  },
  REVIEWING: {
    icon: Clock,
    box: "bg-info/10",
    color: "text-info",
    title: "Đã gửi minh chứng, chờ xác nhận",
    description: "Quản trị viên sẽ kiểm tra giao dịch của bạn.",
  },
  REJECTED: {
    icon: CircleX,
    box: "bg-danger/10",
    color: "text-danger",
    title: "Thanh toán bị từ chối",
    description: "Bạn có thể gửi lại minh chứng thanh toán.",
  },
  PAID: {
    icon: CircleCheck,
    box: "bg-success/10",
    color: "text-success",
    title: "Đã thanh toán",
    description: "",
  },
};

export default function PaymentStateBanner({ state, registration, invoice }) {
  if (!state)
    return (
      <StatusBadge type="RegistrationStatus" value={registration.status} />
    );

  const { icon: Icon, box, color, title, description } = STATES[state];

  return (
    <div className={`flex items-start gap-3 rounded-xl p-4 ${box}`}>
      <Icon size={24} className={`mt-0.5 shrink-0 ${color}`} />
      <div className="min-w-0 space-y-1 text-sm">
        <p className="font-semibold text-ink">{title}</p>
        {state === "PAID" ? (
          <p className="text-ink">
            Thanh toán lúc {formatDateTime(invoice.paidAt)}
          </p>
        ) : (
          <p className="text-ink">{description}</p>
        )}
        {state === "REJECTED" && invoice.rejectionReason && (
          <p className="text-ink">Lý do: {invoice.rejectionReason}</p>
        )}
      </div>
    </div>
  );
}
