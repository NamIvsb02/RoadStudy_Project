export const REFUND_WINDOW_HOURS = 24;

const HOUR_MS = 60 * 60 * 1000;

export const isWithinRefundWindow = (paidAt, requestedAt = new Date()) => {
    if (!paidAt) return false;
    const elapsed = new Date(requestedAt).getTime() - new Date(paidAt).getTime();
    return elapsed >= 0 && elapsed <= REFUND_WINDOW_HOURS * HOUR_MS;
};