import React, { useCallback, useRef, useState } from 'react';
import QrisDialog from './QrisDialog';

const Support: React.FC = () => {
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
            Support Kuron
          </h2>
          <p className="section-lead">
            Community support keeps Kuron Mobile free and open source.
          </p>
        </div>

        <div className="support-slab">
          <div>
            <h3>Support Open Source</h3>
            <p>Support Kuron work on Patreon or Trakteer, or open the QRIS code to scan it.</p>
            <a
              className="editorial-link"
              href="https://www.patreon.com/cw/Kuron_Mobile"
              target="_blank"
              rel="noopener noreferrer"
            >
              Support on Patreon -&gt;
            </a>
            <a
              className="editorial-link"
              href="https://trakteer.id/shirokun20"
              target="_blank"
              rel="noopener noreferrer"
            >
              Support on Trakteer -&gt;
            </a>
            <button
              ref={qrisTriggerRef}
              type="button"
              className="qris-text-trigger"
              id="qris-enlarge-btn"
              onClick={() => setQrisOpen(true)}
            >
              Show QRIS
            </button>
          </div>
        </div>
      </div>

      <QrisDialog open={qrisOpen} onClose={handleCloseQris} triggerRef={qrisTriggerRef} />
    </section>
  );
};

export default Support;
