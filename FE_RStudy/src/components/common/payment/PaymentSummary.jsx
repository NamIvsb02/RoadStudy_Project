import { formatVND } from "../../../utils/format";

export default function PaymentSummary({ invoice }) {
  const discount = Number(invoice.discountAmountApplied);

  return (
    <dl className="space-y-2 rounded-xl border border-line p-4 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted">Giá khóa học</dt>
        <dd className="font-medium text-ink">{formatVND(invoice.subtotal)}</dd>
      </div>
      {discount > 0 && (
        <div className="flex justify-between">
          <dt className="text-muted">Giảm giá</dt>
          <dd className="font-medium text-success">-{formatVND(discount)}</dd>
        </div>
      )}
      <div className="flex justify-between border-t border-line pt-2">
        <dt className="font-semibold text-ink">Cần thanh toán</dt>
        <dd className="text-lg font-bold text-primary">
          {formatVND(invoice.totalAmount)}
        </dd>
      </div>
    </dl>
  );
}
