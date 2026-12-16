import React, { useCallback, useState } from 'react';
import { CV_DATA } from '../data/cv';

interface ContactProps {
  onOpenCv: (trigger: HTMLElement | null) => void;
}

const EMAIL_HREF = CV_DATA.contactLinks.find((l) => l.href.startsWith('mailto:'))?.href ?? 'mailto:khoirul.20998@gmail.com';
const EMAIL_ADDRESS = EMAIL_HREF.replace(/^mailto:/, '');

const Contact: React.FC<ContactProps> = ({ onOpenCv }) => {
  const [copyStatus, setCopyStatus] = useState('');

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopyStatus('Email address copied to clipboard.');
    } catch {
      setCopyStatus('Copy unavailable — select the email address above to copy it manually.');
    }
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
            <a className="contact-row" href={EMAIL_HREF}>
              <span className="contact-k">Email</span>
              <span className="contact-v">{EMAIL_ADDRESS}</span>
            </a>
            <div className="contact-row">
              <button
                type="button"
                className="contact-copy-btn"
                id="contact-copy-email"
                onClick={handleCopyEmail}
              >
                Copy email
              </button>
              <span className="contact-copy-status" id="contact-copy-status" role="status" aria-live="polite">
                {copyStatus}
              </span>
            </div>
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
            <a className="contact-row" id="contact-download-cv" href="/resume.pdf" download>
              <span className="contact-k">CV File</span>
              <span className="contact-v">Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
