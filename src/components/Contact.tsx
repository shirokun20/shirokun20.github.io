import React, { useCallback, useRef, useState } from 'react';
import QrisDialog from './QrisDialog';

interface ContactProps {
  onOpenCv: (trigger: HTMLElement | null) => void;
}

const Contact: React.FC<ContactProps> = ({ onOpenCv }) => {
  const [qrisOpen, setQrisOpen] = useState(false);
  const qrisTriggerRef = useRef<HTMLButtonElement>(null);

  const handleCloseQris = useCallback(() => {
    setQrisOpen(false);
  }, []);

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header-line">
          <h2 className="section-title" id="contact-heading" tabIndex={-1}>
            Contact &amp; CV
          </h2>
          <p className="section-lead">
            Based in West Java, Indonesia · Available for remote roles, freelance builds, and
            Flutter maintenance.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-directory">
            <a className="contact-row" href="mailto:khoirul.20998@gmail.com">
              <span className="contact-k">Email</span>
              <span className="contact-v">khoirul.20998@gmail.com</span>
            </a>
            <a
              className="contact-row"
              href="https://www.linkedin.com/in/asix20998"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-k">LinkedIn</span>
              <span className="contact-v">linkedin.com/in/asix20998</span>
            </a>
            <a
              className="contact-row"
              href="https://github.com/shirokun20"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-k">GitHub</span>
              <span className="contact-v">github.com/shirokun20</span>
            </a>
            <button
              type="button"
              className="contact-row contact-row--btn"
              id="contact-cv-btn"
              onClick={(e) => onOpenCv(e.currentTarget)}
            >
              <span className="contact-k">Curriculum Vitae</span>
              <span className="contact-v">View &amp; Print CV</span>
            </button>
          </div>

          <div className="support-slab">
            <button
              ref={qrisTriggerRef}
              type="button"
              className="qris-trigger"
              id="qris-enlarge-btn"
              aria-label="Enlarge QRIS code"
              onClick={() => setQrisOpen(true)}
            >
              <img
                className="qris-img"
                src="/donation_qris.jpeg"
                alt="QRIS donation QR code for Shirokun"
              />
              <span className="qris-hint" aria-hidden="true">
                Enlarge QRIS
              </span>
            </button>
            <div>
              <h3>Support Open Source</h3>
              <p>Tap or click the QRIS code to enlarge, or support Kuron work on Patreon or Trakteer.</p>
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
            </div>
          </div>
        </div>
      </div>

      <QrisDialog open={qrisOpen} onClose={handleCloseQris} triggerRef={qrisTriggerRef} />
    </section>
  );
};

export default Contact;
