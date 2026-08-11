import { useEffect, useId, useRef, type ReactNode } from "react";

import Button from "./Button";
import Icon from "./Icon";

interface ModalProps {
  open: boolean;
  title: string;
  description?: string;
  children?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmVariant?: "primary" | "danger";
  confirmLoading?: boolean;
  onClose: () => void;
  onConfirm?: () => void;
}

function Modal({
  cancelLabel = "Cancel",
  children,
  confirmLabel = "Confirm",
  confirmLoading = false,
  confirmVariant = "primary",
  description,
  onClose,
  onConfirm,
  open,
  title,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(
      "button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])",
    );
    firstFocusable?.focus();
    return () => { document.body.style.overflow = previousOverflow; previouslyFocused?.focus(); };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    const focusableSelector = "button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector));
      if (focusable.length === 0) { event.preventDefault(); dialog.focus(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div
      aria-describedby={description ? descriptionId : undefined}
      aria-labelledby={titleId}
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
    >
      <div aria-hidden="true" className="absolute inset-0" onClick={onClose} />
      <div className="modal-enter ui-card relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto p-5 shadow-[var(--shadow-md)] sm:p-6" ref={dialogRef} tabIndex={-1}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold" id={titleId}>
              {title}
            </h2>
            {description && (
              <p className="mt-2 text-sm text-[var(--text-muted)]" id={descriptionId}>
                {description}
              </p>
            )}
          </div>
          <Button aria-label="Close" onClick={onClose} size="sm" variant="ghost">
            <Icon name="x" size={18} />
          </Button>
        </div>
        {children && <div className="mt-5">{children}</div>}
        {onConfirm && (
          <div className="mt-6 flex justify-end gap-3">
            <Button disabled={confirmLoading} onClick={onClose} variant="outline">
              {cancelLabel}
            </Button>
            <Button loading={confirmLoading} onClick={onConfirm} variant={confirmVariant}>
              {confirmLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Modal;
