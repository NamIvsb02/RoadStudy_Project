import { formatVND } from "../../../utils/format";
import CopyButton from "./CopyButton";

function InfoRow({ label, value, copyValue }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <dt className="shrink-0 text-sm text-muted">{label}</dt>
      <dd className="flex min-w-0 items-center gap-1 text-right text-sm font-medium text-ink">
        <span className="break-all">{value}</span>
        {copyValue && (
          <CopyButton value={copyValue} label={label.toLowerCase()} />
        )}
      </dd>
    </div>
  );
}

export default function PaymentInfoPanel({ paymentInfo }) {
  const { bankId, accountNo, accountName, amount, transferContent, qrUrl } =
    paymentInfo;

  if (!accountNo) {
    return (
      <p className="rounded-lg bg-warning/10 px-3 py-2 text-sm text-warning">
        Chưa có thông tin tài khoản nhận tiền, vui lòng liên hệ quản trị viên.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-line p-4 sm:flex-row">
      {qrUrl && (
        <img
          src={qrUrl}
          alt="Mã QR chuyển khoản"
          className="mx-auto size-48 shrink-0 rounded-lg border border-line object-contain"
        />
      )}
      <dl className="min-w-0 flex-1 divide-y divide-line">
        <InfoRow label="Ngân hàng" value={bankId} />
        <InfoRow label="Số tài khoản" value={accountNo} copyValue={accountNo} />
        <InfoRow label="Chủ tài khoản" value={accountName} />
        <InfoRow
          label="Số tiền"
          value={formatVND(amount)}
          copyValue={Math.round(Number(amount))}
        />
        <InfoRow
          label="Nội dung"
          value={transferContent}
          copyValue={transferContent}
        />
      </dl>
    </div>
  );
}
