import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useLang } from '../../i18n';

type Props = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
};

/**
 * Accessible modal built on the native <dialog> element:
 * focus trapping, Esc to close and an inert background come for free.
 */
export function Modal({ open, onClose, labelledBy, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      dialog.scrollTop = 0;
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // backdrop click
      }}
      className="modal m-auto max-h-[92vh] w-[min(56rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl border border-line bg-elevated p-0 text-fg shadow-2xl backdrop:bg-night/75 backdrop:backdrop-blur-sm"
    >
      {open && (
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="sticky top-3 z-10 float-right mr-3 mt-3 grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/90 text-muted backdrop-blur transition hover:text-accent-2"
          >
            <X size={18} />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
