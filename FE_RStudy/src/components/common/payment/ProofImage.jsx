import { useCallback, useEffect, useMemo } from "react";
import { invoiceApi } from "../../../api/invoiceApi";
import { useFetch } from "../../../hooks/useFetch";
import FormAlert from "../../ui/FormAlert";
import LoadingState from "../../ui/LoadingState";

export default function ProofImage({ invoiceId }) {
  const request = useCallback(
    () => invoiceApi.getProof(invoiceId).then((blob) => ({ data: blob })),
    [invoiceId],
  );
  const { data: blob, loading, error } = useFetch(request);
  const url = useMemo(() => (blob ? URL.createObjectURL(blob) : ""), [blob]);

  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );

  if (loading) return <LoadingState />;
  if (error) return <FormAlert message={error} />;
  return (
    <img
      src={url}
      alt="Minh chứng thanh toán"
      className="mx-auto max-h-96 rounded-lg border border-line object-contain"
    />
  );
}
