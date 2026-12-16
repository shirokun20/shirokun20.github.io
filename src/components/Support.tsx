import React, { useCallback, useRef, useState } from 'react';
import QrisDialog from './QrisDialog';
import { useLanguage } from '../contexts/useLanguage';

const Support: React.FC = () => {
  const { t } = useLanguage();
  const [qrisOpen, setQrisOpen] = useState(false);
  const qrisTriggerRef = useRef<HTMLButtonElement>(null);

  const handleCloseQris = useCallback(() => {
    setQrisOpen(false);
  }, []);

  return (
    <section className="section" id="support" aria-labelledby="support-heading">
      <div className="container">
        <div className="section-header-line">
            <h2 className="section-title" id="support-heading" tabIndex={-1}>
              {t.supportTitle}
            </h2>
            <p className="section-lead">
              {t.supportLead}
            </p>
        </div>

        <div className="support-slab">
          <div>
            <h3>{t.supportH3}</h3>
            <p>{t.supportDesc}</p>
            <a
              className="editorial-link"
              href="https://www.patreon.com/cw/Kuron_Mobile"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.supportPatreon}
            </a>
            <a
              className="editorial-link"
              href="https://trakteer.id/shirokun20"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.supportTrakteer}
            </a>
            <button
              ref={qrisTriggerRef}
              type="button"
              className="qris-text-trigger"
              id="qris-enlarge-btn"
              onClick={() => setQrisOpen(true)}
            >
              {t.supportQris}
            </button>
          </div>
        </div>
      </div>

      <QrisDialog open={qrisOpen} onClose={handleCloseQris} triggerRef={qrisTriggerRef} />
    </section>
  );
};

export default Support;
