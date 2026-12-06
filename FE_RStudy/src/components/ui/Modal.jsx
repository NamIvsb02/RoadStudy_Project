import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { fadeIn, scaleIn } from "../../constants/motion";

const SIZES = { md: "max-w-md", lg: "max-w-2xl" };

export default function Modal({
  open,
  title,
  onClose,
  closable = true,
  showClose = true,
  size = "md",
  children,
}) {
  const titleId = useId();
  const dialogRef = useRef(null);

  useEffect(() => {
    if (
      open &&
      dialogRef.current &&
      !dialogRef.current.contains(document.activeElement)
    ) {
      dialogRef.current.focus();
    }
  }, [open]);

  const handleKeyDown = (event) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    if (closable) onClose();
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          exit="exit"
          onMouseDown={() => closable && onClose()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            variants={scaleIn}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onKeyDown={handleKeyDown}
            onMouseDown={(event) => event.stopPropagation()}
            className={`flex max-h-[90vh] w-full flex-col rounded-2xl bg-white shadow-card-hover outline-none ${SIZES[size]}`}
          >
            <div className="flex items-start justify-between gap-4 px-6 pt-6">
              <h2 id={titleId} className="text-lg font-semibold text-ink">
                {title}
              </h2>
              {showClose && (
                <button
                  type="button"
                  aria-label="Đóng"
                  onClick={onClose}
                  disabled={!closable}
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-primary/10 hover:text-ink disabled:opacity-40"
                >
                  <X size={20} />
                </button>
              )}
            </div>
            <div className="overflow-y-auto px-6 pt-4 pb-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
