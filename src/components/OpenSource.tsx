import React from 'react';
import { useLanguage } from '../contexts/useLanguage';

interface OpenSourceProject {
  name: string;
  href: string;
  linkLabel: string;
  description: string;
  stack: string;
}

const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    name: 'Kuron Mobile',
    href: 'https://github.com/shirokun20/kuron-mobile',
    linkLabel: 'shirokun20/kuron-mobile ->',
    description:
      'Multi-source manga reader built with Flutter and Dart for cross-platform mobile devices.',
    stack: 'Flutter · Dart · Mobile Architecture',
  },
  {
    name: 'Kuron Security',
    href: 'https://github.com/shirokun20/kuron-security',
    linkLabel: 'shirokun20/kuron-security ->',
    description: 'Evidence-first repository scanner producing SARIF 2.1.0 security reports.',
    stack: 'Security Tooling · SARIF 2.1.0',
  },
  {
    name: 'Kuron Studio',
    href: 'https://github.com/yogaputra25/Kuron-studio',
    linkLabel: 'yogaputra25/Kuron-studio ->',
    description: 'Collaborative studio workspace built alongside yogaputra25.',
    stack: 'Collaboration · Tooling',
  },
  {
    name: 'KomikTap Web',
    href: 'https://github.com/shirokun20/komiktap-web',
    linkLabel: 'shirokun20/komiktap-web ->',
    description:
      'Public web storefront repository; companion mobile and backend repositories are private.',
    stack: 'Web Storefront · Frontend',
  },
];

const OpenSource: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="section" id="open-source" aria-labelledby="open-source-heading">
      <div className="container">
        <div className="section-header-line">
          <h2 className="section-title" id="open-source-heading" tabIndex={-1}>
            {t.osTitle}
          </h2>
          <p className="section-lead">
            {t.osLead}
          </p>
        </div>

        <div className="directory-single">
          <ul className="hairline-list">
            {OPEN_SOURCE_PROJECTS.map((project, index) => (
              <li key={project.name} className="hairline-row">
                <div className="hairline-row-head">
                  <span className="hairline-row-name">{project.name}</span>
                  <a
                    className="hairline-row-link"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.linkLabel}
                  </a>
                </div>
                <p className="hairline-row-desc">{t.osDesc[index]}</p>
                <span className="hairline-row-stack">{project.stack}</span>
              </li>
            ))}
          </ul>

          <p className="supporting-links">
            {t.osMoreBefore}{' '}
            <a
              href="https://github.com/shirokun20/kuron-extensions"
              target="_blank"
              rel="noopener noreferrer"
            >
              kuron-extensions
            </a>{' '}
            {t.osMoreAnd}{' '}
            <a
              href="https://github.com/shirokun20/kuron-design-figcraft"
              target="_blank"
              rel="noopener noreferrer"
            >
              kuron-design-figcraft
            </a>
            .
            </p>
        </div>
      </div>
    </section>
  );
};

export default OpenSource;
