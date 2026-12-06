export const PENDING_REFUND_STATUSES = ["CHO_XU_LY", "CHO_HOAN_TIEN"];

// 4 trạng thái thanh toán của một đơn đăng ký. Trả về null khi đơn đã hủy hoặc đã hoàn tiền.
export const getPaymentState = (registrationStatus, invoice) => {
    if (!invoice) return null;
    if (registrationStatus === "DA_THANH_TOAN" && invoice.status === "DA_THANH_TOAN") return "PAID";
    if (registrationStatus !== "CHO_THANH_TOAN") return null;
    if (invoice.status === "THAT_BAI") return "REJECTED";
    if (invoice.status === "CHO_THANH_TOAN") return invoice.hasPaymentProof ? "REVIEWING" : "AWAITING";
    return null;
};