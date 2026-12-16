import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/motion';

interface QrisDialogProps {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const QrisDialog: React.FC<QrisDialogProps> = ({ open, onClose, triggerRef }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const animRef = useRef<Animation | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const abortCtrl = new AbortController();
    const { signal } = abortCtrl;

    dialog.addEventListener(
      'click',
      (e) => {
        if (e.target === dialog && dialog.open) {
          dialog.close();
        }
      },
      { signal }
    );

    dialog.addEventListener(
      'close',
      () => {
        onClose();
        triggerRef.current?.focus();
      },
      { signal }
    );

    return () => {
      abortCtrl.abort();
      if (animRef.current) {
        try {
          animRef.current.cancel();
        } catch {
          // Ignore finished animations
        }
        animRef.current = null;
      }
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [onClose, triggerRef]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus();
      if (!prefersReducedMotion() && typeof dialog.animate === 'function') {
        animRef.current = dialog.animate(
          [
            { opacity: 0.75, transform: 'scale(0.96)' },
            { opacity: 1, transform: 'scale(1)' },
          ],
          { duration: 160, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="qris-dialog"
      id="qris-dialog"
      aria-labelledby="qris-dialog-title"
    >
      <div className="qris-dialog-head">
        <h2 className="qris-dialog-title" id="qris-dialog-title">
          QRIS Payment Code
        </h2>
        <button
          ref={closeBtnRef}
          type="button"
          className="qris-close-btn"
          id="qris-close-btn"
          onClick={() => dialogRef.current?.close()}
        >
          Close
        </button>
      </div>
      <div className="qris-dialog-body">
        {open && (
          <img
            className="qris-large-img"
            src="/donation_qris.jpeg"
            alt="Enlarged QRIS donation QR code for Shirokun"
            width={1136}
            height={1600}
            decoding="async"
          />
        )}
        <p className="qris-dialog-note">
          Scan with any Indonesian banking or e-wallet app. Press Escape or Close to return.
        </p>
      </div>
    </dialog>
  );
};

export default QrisDialog;
