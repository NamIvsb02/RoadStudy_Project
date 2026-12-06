import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { invoiceApi } from "../../../api/invoiceApi";
import { useToast } from "../../../hooks/useToast";
import Button from "../../ui/Button";
import FormAlert from "../../ui/FormAlert";
import Modal from "../../ui/Modal";
import TextField from "../../ui/TextField";

const schema = z.object({
  description: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập lý do")
    .max(1000, "Lý do tối đa 1000 ký tự"),
});

const TITLES = {
  PAID: "Yêu cầu hoàn tiền",
  CANCEL: "Hủy đăng ký và yêu cầu hoàn tiền",
};

const HINTS = {
  PAID: "Bạn chỉ được yêu cầu hoàn tiền trong vòng 24 giờ kể từ khi thanh toán.",
  CANCEL:
    "Bạn đã gửi minh chứng thanh toán. Quản trị viên sẽ kiểm tra giao dịch trước khi quyết định hoàn tiền.",
};

function RefundForm({ mode, invoiceId, onClose, onDone }) {
  const toast = useToast();
  const [apiError, setApiError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { description: "" },
  });

  const onSubmit = async ({ description }) => {
    setApiError("");
    try {
      const res = await invoiceApi.requestRefund(invoiceId, description);
      toast.success(res.message);
      onDone();
    } catch (err) {
      setApiError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <p className="text-sm text-muted">{HINTS[mode]}</p>
      <TextField
        id="refund-description"
        label="Lý do"
        multiline
        required
        error={errors.description?.message}
        {...register("description")}
      />
      <FormAlert message={apiError} />
      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
          Đóng
        </Button>
        <Button type="submit" loading={isSubmitting}>
          <Send size={16} />
          Gửi yêu cầu
        </Button>
      </div>
    </form>
  );
}

export default function RefundRequestModal({
  open,
  mode,
  invoiceId,
  onClose,
  onDone,
}) {
  return (
    <Modal open={open} title={TITLES[mode]} onClose={onClose}>
      {open && (
        <RefundForm
          mode={mode}
          invoiceId={invoiceId}
          onClose={onClose}
          onDone={onDone}
        />
      )}
    </Modal>
  );
}
