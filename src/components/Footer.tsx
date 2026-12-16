import React from 'react';
import { useLanguage } from '../contexts/useLanguage';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>{t.footerRole}</span>
        <span>{t.footerPlace}</span>
      </div>
    </footer>
  );
};

export default Footer;
