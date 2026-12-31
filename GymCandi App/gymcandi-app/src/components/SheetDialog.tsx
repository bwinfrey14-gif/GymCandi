import { useEffect, useRef, type ReactNode } from 'react';
import { CloseIcon } from './Icons';

interface SheetDialogProps {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  titleId: string;
  fullScreen?: boolean;
  children: ReactNode;
}

/**
 * Accessible native modal <dialog> following Modern Web Guidance:
 * - No redundant role="dialog" or aria-modal on native showModal() dialogs
 * - Declarative closedby="any" + pointer-bounds fallback for Safari
 * - Native Esc dismissal, top layer, focus containment & invoker focus return
 */
export function SheetDialog({
  open,
  onClose,
  eyebrow,
  title,
  titleId,
  fullScreen = false,
  children
}: SheetDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e)) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const dialogProps = { closedby: 'any' } as Record<string, string>;

  return (
    <dialog
      ref={ref}
      className={fullScreen ? 'sheet-dialog sheet-dialog--full' : 'sheet-dialog'}
      aria-labelledby={titleId}
      {...dialogProps}
    >
      {fullScreen ? (
        children
      ) : (
        <div className="dialog-sheet">
          <div className="dialog-handle" aria-hidden="true" />
          <header className="dialog-header">
            <div>
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="display-serif dialog-title" id={titleId}>
                {title}
              </h1>
            </div>
            <form method="dialog">
              <button type="submit" className="icon-btn" aria-label={`Close ${title}`}>
                <CloseIcon />
              </button>
            </form>
          </header>
          <div className="dialog-body">{children}</div>
        </div>
      )}
    </dialog>
  );
}
