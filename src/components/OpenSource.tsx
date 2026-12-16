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

        <article className="featured-oss" id="kuron-mobile" aria-labelledby="kuron-mobile-heading">
          <div>
            <p className="featured-oss-tag">{t.kuronTag}</p>
            <h2 className="featured-oss-title" id="kuron-mobile-heading">
              {t.kuronName}
            </h2>
            <p className="featured-oss-desc">{t.kuronDesc}</p>
            <p className="featured-oss-downloads">{t.kuronDownloads}</p>
            <ul className="featured-oss-versions">
              {t.kuronVersions.map((version) => (
                <li key={version}>{version}</li>
              ))}
            </ul>
            <div className="featured-oss-links">
              <a
                className="hairline-row-link"
                href="https://github.com/shirokun20/kuron-mobile"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.kuronRepo}
              </a>
              <a
                className="hairline-row-link"
                href="https://github.com/shirokun20/kuron-mobile/releases"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.kuronReleases}
              </a>
            </div>
          </div>

          <figure className="featured-oss-gallery">
            <div className="gallery-row">
              <a
                className="gallery-link"
                href="https://github.com/shirokun20/kuron-mobile/releases"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.galKuronStartup}
              >
                <img
                  src="/projects/kuron/kuron-startup-mascot.png"
                  width={1220}
                  height={2712}
                  loading="lazy"
                  decoding="async"
                  alt={t.altKuronStartup}
                />
              </a>
              <a
                className="gallery-link"
                href="https://github.com/shirokun20/kuron-mobile/releases"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.galKuronFilters}
              >
                <img
                  src="/projects/kuron/kuron-advanced-search-filters.png"
                  width={1220}
                  height={2712}
                  loading="lazy"
                  decoding="async"
                  alt={t.altKuronFilters}
                />
              </a>
            </div>
            <figcaption className="featured-oss-caption">{t.kuronCaption}</figcaption>
          </figure>
        </article>

        <div className="directory-single">
          <h3 className="directory-title">{t.osMoreTitle}</h3>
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
