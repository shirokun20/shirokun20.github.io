import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/motion';
import { useLanguage } from '../contexts/useLanguage';
import CvDocument from './CvDocument';

interface CvDialogProps {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const CvDialog: React.FC<CvDialogProps> = ({ open, onClose, triggerRef }) => {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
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
      'keydown',
      (e) => {
        if (e.key !== 'Tab' || !dialog.open) return;

        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.getClientRects().length > 0);

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || active === dialog || !dialog.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialog.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      },
      { signal }
    );

    dialog.addEventListener(
      'close',
      () => {
        document.documentElement.classList.remove('cv-dialog-open');
        onClose();
        const trigger = triggerRef.current;
        if (trigger && trigger.isConnected && trigger.getClientRects().length > 0) {
          trigger.focus();
          return;
        }
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        if (mobileMenuBtn && mobileMenuBtn.getClientRects().length > 0) {
          mobileMenuBtn.focus();
        }
      },
      { signal }
    );

    return () => {
      abortCtrl.abort();
      document.documentElement.classList.remove('cv-dialog-open');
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
      document.documentElement.classList.add('cv-dialog-open');
      dialog.showModal();
      if (bodyRef.current) {
        bodyRef.current.scrollTop = 0;
      }
      closeBtnRef.current?.focus();
      if (!prefersReducedMotion() && typeof dialog.animate === 'function') {
        animRef.current = dialog.animate(
          [
            { transform: 'translateY(8px) scale(0.985)' },
            { transform: 'translateY(0) scale(1)' },
          ],
          { duration: 140, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
    } else if (!open && dialog.open) {
      document.documentElement.classList.remove('cv-dialog-open');
      dialog.close();
    }
  }, [open]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <dialog
        ref={dialogRef}
        className="cv-dialog"
        id="cv-dialog"
        aria-labelledby="cv-dialog-title"
        aria-modal="true"
      >
        <div className="cv-dialog-head">
          <h2 className="cv-dialog-title" id="cv-dialog-title">
            {t.cvTitle}
          </h2>
          <div className="cv-dialog-actions">
            <a
              className="cv-print-btn"
              id="cv-download-btn"
              href="/resume.pdf"
              download
            >
              {t.cvDownload}
            </a>
            <button
              type="button"
              className="cv-print-btn"
              id="cv-print-btn"
              onClick={handlePrint}
            >
              {t.cvPrint}
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="cv-close-btn"
              id="cv-close-btn"
              onClick={() => dialogRef.current?.close()}
            >
              {t.cvClose}
            </button>
          </div>
        </div>

        <div ref={bodyRef} className="cv-dialog-body">
          <CvDocument variant="screen" />
        </div>
      </dialog>

      {open && (
        <div className="cv-print-sheet" id="cv-print-sheet" aria-hidden="true">
          <CvDocument variant="print" />
        </div>
      )}
    </>
  );
};

export default CvDialog;
