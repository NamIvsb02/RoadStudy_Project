import { useContext } from "react";
import { LoadingContext } from "../context/loadingContextValue";

export function useGlobalLoading() {
  const context = useContext(LoadingContext);
  if (!context) throw new Error("useGlobalLoading phải được dùng bên trong LoadingProvider");
  return context;
}
