import { useEffect, useMemo, useState } from "react";
import { Send, Upload, X } from "lucide-react";
import { invoiceApi } from "../../../api/invoiceApi";
import { useToast } from "../../../hooks/useToast";
import Button from "../../ui/Button";
import FormAlert from "../../ui/FormAlert";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_MB = 5;

export default function ProofUploader({
  invoiceId,
  resend = false,
  onUploaded,
}) {
  const toast = useToast();
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const previewUrl = useMemo(
    () => (file ? URL.createObjectURL(file) : ""),
    [file],
  );

  useEffect(
    () => () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    },
    [previewUrl],
  );

  const handleSelect = (event) => {
    const selected = event.target.files?.[0];
    event.target.value = "";
    if (!selected) return;
    if (!ACCEPTED_TYPES.includes(selected.type)) {
      setError("Chỉ chấp nhận ảnh JPG, PNG hoặc WEBP");
      return;
    }
    if (selected.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`Ảnh tối đa ${MAX_SIZE_MB}MB`);
      return;
    }
    setError("");
    setFile(selected);
  };

  const handleUpload = async () => {
    setUploading(true);
    setError("");
    try {
      const res = await invoiceApi.uploadProof(invoiceId, file);
      toast.success(res.message);
      onUploaded();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-ink">
        {resend ? "Gửi lại minh chứng thanh toán" : "Gửi minh chứng thanh toán"}
      </h3>
      {file ? (
        <div className="flex items-start gap-3 rounded-xl border border-line p-3">
          <img
            src={previewUrl}
            alt="Ảnh minh chứng đã chọn"
            className="size-24 rounded-lg object-cover"
          />
          <p className="min-w-0 flex-1 truncate text-sm text-ink">
            {file.name}
          </p>
          <button
            type="button"
            aria-label="Bỏ ảnh đã chọn"
            onClick={() => setFile(null)}
            disabled={uploading}
            className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-primary/10 hover:text-ink disabled:opacity-40"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-line bg-white px-5 text-sm font-semibold text-ink transition-colors focus-within:ring-2 focus-within:ring-primary-light/40 hover:bg-primary/10">
          <Upload size={16} />
          {resend ? "Chọn ảnh minh chứng mới" : "Chọn ảnh minh chứng"}
          <input
            type="file"
            accept={ACCEPTED_TYPES.join(",")}
            onChange={handleSelect}
            className="sr-only"
          />
        </label>
      )}
      <FormAlert message={error} />
      {file && (
        <Button onClick={handleUpload} loading={uploading}>
          <Send size={16} />
          Gửi minh chứng
        </Button>
      )}
    </div>
  );
}
