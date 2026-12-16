import React from 'react';

interface CommercialProject {
  name: string;
  meta?: string;
  link?: { href: string; label: string };
  description: string;
  stack: string;
}

interface OpenSourceProject {
  name: string;
  href: string;
  linkLabel: string;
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
                </div>
              </div>
            </div>
          </div>

          <figure className="flagship-slab">
            <div className="flagship-slab-bar">
              <span>SEMA &amp; SMART · MOBILE WORKFLOW</span>
              <span className="flagship-slab-tag">ILLUSTRATION</span>
            </div>
            <div className="flagship-slab-body">
              <svg
                className="flagship-visual"
                viewBox="0 0 320 232"
                role="img"
                aria-label="Original pixel illustration showing two mobile workflows side by side: SEMA employee task and attendance check-in alongside SMART payment collection sync"
                shapeRendering="crispEdges"
              >
                <rect x="8" y="186" width="304" height="36" fill="var(--surface-muted)" />
                <rect x="8" y="186" width="304" height="3" fill="var(--border-strong)" />

                <rect x="26" y="12" width="124" height="190" fill="var(--border-strong)" />
                <rect x="30" y="16" width="116" height="182" fill="var(--surface)" />
                <rect x="34" y="22" width="108" height="20" fill="var(--accent)" />
                <text
                  x="42"
                  y="36"
                  fill="var(--accent-fg)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  fontWeight="700"
                >
                  SEMA · OPS
                </text>

                <rect x="38" y="50" width="100" height="32" fill="var(--surface-muted)" />
                <rect x="38" y="50" width="5" height="32" fill="var(--accent)" />
                <text
                  x="49"
                  y="64"
                  fill="var(--ink)"
                  fontFamily="Inter, sans-serif"
                  fontSize="9"
                  fontWeight="700"
                >
                  Attendance
                </text>
                <text
                  x="49"
                  y="76"
                  fill="var(--ink-muted)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                >
                  Check-in &amp; log
                </text>

                <rect x="38" y="88" width="100" height="32" fill="var(--surface-muted)" />
                <rect x="38" y="88" width="5" height="32" fill="var(--gold)" />
                <text
                  x="49"
                  y="102"
                  fill="var(--ink)"
                  fontFamily="Inter, sans-serif"
                  fontSize="9"
                  fontWeight="700"
                >
                  Field Tasks
                </text>
                <text
                  x="49"
                  y="114"
                  fill="var(--ink-muted)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                >
                  Allowances
                </text>

                <rect x="38" y="126" width="100" height="32" fill="var(--surface-muted)" />
                <rect x="38" y="126" width="5" height="32" fill="var(--teal)" />
                <text
                  x="49"
                  y="140"
                  fill="var(--ink)"
                  fontFamily="Inter, sans-serif"
                  fontSize="9"
                  fontWeight="700"
                >
                  Updates
                </text>
                <text
                  x="49"
                  y="152"
                  fill="var(--ink-muted)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                >
                  Push notices
                </text>

                <rect
                  x="38"
                  y="166"
                  width="100"
                  height="22"
                  fill="var(--surface-muted)"
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                <text
                  x="46"
                  y="180"
                  fill="var(--ink-subtle)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                >
                  SDK &amp; stability
                </text>

                <rect x="170" y="32" width="124" height="190" fill="var(--border-strong)" />
                <rect x="174" y="36" width="116" height="182" fill="var(--surface)" />
                <rect x="178" y="42" width="108" height="20" fill="var(--teal)" />
                <text
                  x="186"
                  y="56"
                  fill="var(--teal-fg)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  fontWeight="700"
                >
                  SMART · FIELD
                </text>

                <rect x="182" y="70" width="100" height="32" fill="var(--surface-muted)" />
                <rect x="182" y="70" width="5" height="32" fill="var(--teal)" />
                <text
                  x="193"
                  y="84"
                  fill="var(--ink)"
                  fontFamily="Inter, sans-serif"
                  fontSize="9"
                  fontWeight="700"
                >
                  Debt Queue
                </text>
                <text
                  x="193"
                  y="96"
                  fill="var(--ink-muted)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                >
                  Account status
                </text>

                <rect x="182" y="108" width="100" height="32" fill="var(--surface-muted)" />
                <rect x="182" y="108" width="5" height="32" fill="var(--accent)" />
                <text
                  x="193"
                  y="122"
                  fill="var(--ink)"
                  fontFamily="Inter, sans-serif"
                  fontSize="9"
                  fontWeight="700"
                >
                  Collection
                </text>
                <text
                  x="193"
                  y="134"
                  fill="var(--ink-muted)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                >
                  Field receipt
                </text>

                <rect x="182" y="146" width="100" height="32" fill="var(--surface-muted)" />
                <rect x="182" y="146" width="5" height="32" fill="var(--gold)" />
                <text
                  x="193"
                  y="160"
                  fill="var(--ink)"
                  fontFamily="Inter, sans-serif"
                  fontSize="9"
                  fontWeight="700"
                >
                  Local Cache
                </text>
                <text
                  x="193"
                  y="172"
                  fill="var(--ink-muted)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                >
                  Offline storage
                </text>

                <rect x="182" y="186" width="100" height="22" fill="var(--accent-soft)" />
                <text
                  x="190"
                  y="200"
                  fill="var(--ink)"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                >
                  Play release ready
                </text>
              </svg>
            </div>
            <figcaption className="flagship-caption">
              Original illustration (non-screenshot) · Mobile employee ops (SEMA) and field
              collection (SMART) workflows.
            </figcaption>
          </figure>
        </article>

        <div className="directory-grid">
          <div>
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

          <div>
            <h3 className="directory-title">Open Source &amp; Public GitHub</h3>
            <ul className="hairline-list">
              {OPEN_SOURCE_PROJECTS.map((project) => (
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
                  <p className="hairline-row-desc">{project.description}</p>
                  <span className="hairline-row-stack">{project.stack}</span>
                </li>
              ))}
            </ul>

            <p className="supporting-links">
              Additional public repositories:{' '}
              <a
                href="https://github.com/shirokun20/kuron-extensions"
                target="_blank"
                rel="noopener noreferrer"
              >
                kuron-extensions
              </a>{' '}
              and{' '}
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
      </div>
    </section>
  );
};

export default Projects;
