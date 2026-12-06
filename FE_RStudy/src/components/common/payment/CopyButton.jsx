import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useToast } from "../../../hooks/useToast";

export default function CopyButton({ value, label }) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(String(value));
      setCopied(true);
    } catch {
      toast.error("Không thể sao chép, vui lòng sao chép thủ công");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Sao chép ${label}`}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-primary/10 hover:text-primary"
    >
      {copied ? (
        <Check size={16} className="text-success" />
      ) : (
        <Copy size={16} />
      )}
    </button>
  );
}
