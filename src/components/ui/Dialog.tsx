import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../../lib/cn";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  /** Classes for the layer that positions the panel inside the full-viewport dialog. */
  layoutClassName?: string;
  testId?: string;
}

/**
 * Thin wrapper over the native modal <dialog>.
 * The browser provides focus containment, Escape handling, an inert page behind it
 * and focus restoration — so none of that is reimplemented in JavaScript.
 */
export const Dialog = ({ open, onClose, labelledBy, children, layoutClassName, testId }: DialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // showModal() focuses the first focusable element; honour an explicit initial focus target instead.
      dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="ui-dialog"
      aria-labelledby={labelledBy}
      onClose={onClose}
      data-testid={testId}
    >
      {open && (
        <div
          className={cn("flex h-full w-full", layoutClassName)}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          {children}
        </div>
      )}
    </dialog>
  );
};
