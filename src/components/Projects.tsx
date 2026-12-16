import React from 'react';
import { useLanguage } from '../contexts/useLanguage';

interface CommercialProject {
  name: string;
  meta?: string;
  link?: { href: string; label: string };
  description: string;
  stack: string;
}

const COMMERCIAL_PROJECTS: CommercialProject[] = [
  {
    name: 'BINUS SCHOOL e-Desk',
    link: { href: 'https://binus.sch.id/', label: 'binus.sch.id ->' },
    description:
      'Implemented React Native features for this student and parent portal — class schedules, grades, and school announcements — delivered with the Radya Labs Teknologi team.',
    stack: 'React Native · Redux · Azure AD · Azure DevOps',
  },
  {
    name: 'Bumame — Health Service Platform',
    meta: 'Radya Labs Teknologi',
    description:
      'Contributed to this Flutter booking client for medical check-ups and lab services at Radya Labs Teknologi, working across GetX state management, Dio networking, and Firebase Messaging.',
    stack: 'Flutter · GetX · Dio · RxDart · FCM · MVC · Azure DevOps',
  },
  {
    name: 'Ekologis — Waste Management App',
    meta: 'Jan 2024 – Aug 2024',
    description:
      'Contributed to this plastic waste recycling application helping users track deposits and turn recyclable waste into savings.',
    stack: 'Flutter · GetX · Dio · RxDart · Local Storage · FCM · MVC',
  },
  {
    name: 'Bijak Berplastik',
    meta: 'Radya Labs Teknologi',
    description:
      'Contributed to this community recycling savings app at Radya Labs Teknologi, shipped via Codemagic CI.',
    stack: 'Flutter · GetX · Dio · RxDart · Local Storage · FCM · MVC',
  },
  {
    name: 'Ganjar Mahfud (GP8)',
    meta: 'Radya Labs Teknologi',
    description:
      'Implemented features for this campaign updates and supporter engagement app at Radya Labs Teknologi, delivered via Codemagic.',
    stack: 'Flutter · GetX · Dio · RxDart · Local Storage · FCM · MVC',
  },
];

const Projects: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header-line">
          <h2 className="section-title" id="work-heading" tabIndex={-1}>
            {t.workTitle}
          </h2>
          <p className="section-lead">
            {t.workLead}
          </p>
        </div>

        <article className="flagship-spread" aria-labelledby="flagship-heading">
          <div>
            <p className="flagship-meta">
              {t.workMeta}
            </p>
            <h3 className="flagship-headline" id="flagship-heading">
              {t.workHeadline}
            </h3>
            <p className="flagship-narrative">
              {t.workNarrative}
            </p>

            <div className="product-entries">
              <div className="product-entry">
                <h4 className="product-entry-title">{t.semaName}</h4>
                <p className="product-entry-desc">
                  {t.semaDesc}
                </p>
                <div className="product-entry-foot">
                  <span className="product-entry-stack">
                    Flutter · Bloc · Dio · Local Storage · Firebase Messaging
                  </span>
                  <a
                    className="editorial-link"
                    href="https://play.google.com/store/apps/details?id=com.pkp.ess"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.semaLink}
                  </a>
                  <span className="product-entry-downloads">
                    {t.semaDownloads}
                  </span>
                </div>
              </div>

              <div className="product-entry product-entry--smart">
                <h4 className="product-entry-title">{t.smartName}</h4>
                <p className="product-entry-desc">
                  {t.smartDesc}
                </p>
                <div className="product-entry-foot">
                  <span className="product-entry-stack">
                    Flutter · Bloc · Dio · Local Storage · Firebase Messaging · PHP
                  </span>
                  <a
                    className="editorial-link editorial-link--teal"
                    href="https://play.google.com/store/apps/details?id=id.pkp.smm.smm_project_mobile"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.smartLink}
                  </a>
                  <span className="product-entry-downloads">
                    {t.smartDownloads}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <figure className="flagship-slab" aria-labelledby="gallery-heading">
            <div className="flagship-slab-bar">
              <span id="gallery-heading">{t.galleryBar}</span>
              <span className="flagship-slab-tag">{t.galleryTag}</span>
            </div>
            <div className="flagship-slab-body">
              <div className="gallery-app">
                <h4 className="gallery-app-title">{t.gallerySema}</h4>
                <div className="gallery-row">
                  <a
                    className="gallery-link"
                    href="https://play.google.com/store/apps/details?id=com.pkp.ess"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.galSemaCuti}
                  >
                    <img
                      src="/projects/sema/screenshot-cuti.webp"
                      width={589}
                      height={1080}
                      loading="lazy"
                      decoding="async"
                      alt={t.altCuti}
                    />
                  </a>
                  <a
                    className="gallery-link"
                    href="https://play.google.com/store/apps/details?id=com.pkp.ess"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.galSemaRiwayat}
                  >
                    <img
                      src="/projects/sema/screenshot-riwayat.webp"
                      width={589}
                      height={1080}
                      loading="lazy"
                      decoding="async"
                      alt={t.altRiwayat}
                    />
                  </a>
                </div>
              </div>
              <div className="gallery-app">
                <h4 className="gallery-app-title">{t.gallerySmart}</h4>
                <div className="gallery-row">
                  <a
                    className="gallery-link"
                    href="https://play.google.com/store/apps/details?id=id.pkp.smm.smm_project_mobile"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.galSmartAttendance}
                  >
                    <img
                      src="/projects/smart/screenshot-attendance.webp"
                      width={887}
                      height={1920}
                      loading="lazy"
                      decoding="async"
                      alt={t.altAttendance}
                    />
                  </a>
                  <a
                    className="gallery-link"
                    href="https://play.google.com/store/apps/details?id=id.pkp.smm.smm_project_mobile"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.galSmartHistory}
                  >
                    <img
                      src="/projects/smart/screenshot-history.webp"
                      width={887}
                      height={1920}
                      loading="lazy"
                      decoding="async"
                      alt={t.altHistory}
                    />
                  </a>
                </div>
              </div>
            </div>
            <figcaption className="flagship-caption">
              {t.galleryCaption}
            </figcaption>
          </figure>
        </article>

        <article className="case-slab" aria-labelledby="case-heading">
          <h3 className="case-title" id="case-heading">
            {t.caseTitle}
          </h3>
          <p className="case-lead">
            {t.caseLead}
          </p>
          <ul className="case-list">
            <li>{t.case1}</li>
            <li>{t.case2}</li>
            <li>
              {t.case3}
            </li>
          </ul>
        </article>

        <div className="directory-single">
            <h3 className="directory-title">{t.dirCommercial}</h3>
            <ul className="hairline-list">
              {COMMERCIAL_PROJECTS.map((project, index) => (
              <li key={project.name} className="hairline-row">
                <div className="hairline-row-head">
                  <span className="hairline-row-name">{project.name}</span>
                  {project.link ? (
                    <a
                      className="hairline-row-link"
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.link.label}
                    </a>
                  ) : (
                    <span className="hairline-row-meta">{project.meta}</span>
                  )}
                </div>
                  <p className="hairline-row-desc">{t.comDesc[index]}</p>
                <span className="hairline-row-stack">{project.stack}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects;
