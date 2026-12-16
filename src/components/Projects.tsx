import React from 'react';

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
  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header-line">
          <h2 className="section-title" id="work-heading" tabIndex={-1}>
            Selected Work
          </h2>
          <p className="section-lead">
            Enterprise Flutter apps in daily operation alongside open-source repositories.
          </p>
        </div>

        <article className="flagship-spread" aria-labelledby="flagship-heading">
          <div>
            <p className="flagship-meta">
              Application Developer · PT. Prawathiya Karsa Pradiptha · Feb 2024 – Present
            </p>
            <h3 className="flagship-headline" id="flagship-heading">
              Keeping SEMA and SMART reliable in daily field operations
            </h3>
            <p className="flagship-narrative">
              Ongoing maintenance across two production Flutter apps built for PT Sinar Mentari
              Makmur—resolving production bugs, upgrading Flutter SDK and package dependencies,
              improving app stability, and preserving Play Store compatibility.
            </p>

            <div className="product-entries">
              <div className="product-entry">
                <h4 className="product-entry-title">SEMA — Employee Management App</h4>
                <p className="product-entry-desc">
                  Supports employee day-to-day operations: company updates, tasks, allowances,
                  field-collector workflows, and attendance tracking.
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
                    Open SEMA on Google Play -&gt;
                  </a>
                  <span className="product-entry-downloads">
                    100+ cumulative downloads on Google Play · Dec 2026
                  </span>
                </div>
              </div>

              <div className="product-entry product-entry--smart">
                <h4 className="product-entry-title">SMART — Debt Collector App</h4>
                <p className="product-entry-desc">
                  Streamlines payment collection, debt tracking, and field-collector administrative
                  operations.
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
                    Open SMART on Google Play -&gt;
                  </a>
                  <span className="product-entry-downloads">
                    50K+ cumulative downloads on Google Play · Dec 2026
                  </span>
                </div>
              </div>
            </div>
          </div>

          <figure className="flagship-slab" aria-labelledby="gallery-heading">
            <div className="flagship-slab-bar">
              <span id="gallery-heading">SEMA &amp; SMART · PLAY STORE GALLERY</span>
              <span className="flagship-slab-tag">OFFICIAL</span>
            </div>
            <div className="flagship-slab-body">
              <div className="gallery-app">
                <h4 className="gallery-app-title">SEMA — Employee Management</h4>
                <div className="gallery-row">
                  <a
                    className="gallery-link"
                    href="https://play.google.com/store/apps/details?id=com.pkp.ess"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open SEMA on Google Play — leave request screenshot"
                  >
                    <img
                      src="/projects/sema/screenshot-cuti.webp"
                      width={589}
                      height={1080}
                      loading="lazy"
                      decoding="async"
                      alt="SEMA app leave request screen showing annual leave balance, leave form fields and a submit button"
                    />
                  </a>
                  <a
                    className="gallery-link"
                    href="https://play.google.com/store/apps/details?id=com.pkp.ess"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open SEMA on Google Play — submission history screenshot"
                  >
                    <img
                      src="/projects/sema/screenshot-riwayat.webp"
                      width={589}
                      height={1080}
                      loading="lazy"
                      decoding="async"
                      alt="SEMA app submission history screen listing leave requests with review statuses and a new submission button"
                    />
                  </a>
                </div>
              </div>
              <div className="gallery-app">
                <h4 className="gallery-app-title">SMART — Debt Collector</h4>
                <div className="gallery-row">
                  <a
                    className="gallery-link"
                    href="https://play.google.com/store/apps/details?id=id.pkp.smm.smm_project_mobile"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open SMART on Google Play — attendance screenshot"
                  >
                    <img
                      src="/projects/smart/screenshot-attendance.webp"
                      width={887}
                      height={1920}
                      loading="lazy"
                      decoding="async"
                      alt="SMART app attendance screen showing office location, check-in time and a check-in button"
                    />
                  </a>
                  <a
                    className="gallery-link"
                    href="https://play.google.com/store/apps/details?id=id.pkp.smm.smm_project_mobile"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open SMART on Google Play — attendance history screenshot"
                  >
                    <img
                      src="/projects/smart/screenshot-history.webp"
                      width={887}
                      height={1920}
                      loading="lazy"
                      decoding="async"
                      alt="SMART app attendance history screen listing check-in and check-out times"
                    />
                  </a>
                </div>
              </div>
            </div>
            <figcaption className="flagship-caption">
              Official screenshots from the Google Play listings for SEMA and SMART.
            </figcaption>
          </figure>
        </article>

        <article className="case-slab" aria-labelledby="case-heading">
          <h3 className="case-title" id="case-heading">
            Maintenance case study
          </h3>
          <p className="case-lead">
            How production issues get resolved across both apps, in the owner&apos;s words:
          </p>
          <ul className="case-list">
            <li>Analyzed production issues reported from daily field operations.</li>
            <li>Explored potential solutions with AI assistance before changing code.</li>
            <li>
              Upgraded Flutter, dependencies and release versions, then observed fewer crashes
              across the two apps in Google Play Console.
            </li>
          </ul>
        </article>

        <div className="directory-single">
          <h3 className="directory-title">Other Client &amp; Commercial Delivery</h3>
          <ul className="hairline-list">
            {COMMERCIAL_PROJECTS.map((project) => (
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
                <p className="hairline-row-desc">{project.description}</p>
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
