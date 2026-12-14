import React from 'react';

interface RoleEntry {
  title: string;
  period: string;
  org: string;
  summary: string;
}

const ROLES: RoleEntry[] = [
  {
    title: 'Application Developer',
    period: 'Feb 2024 – Present',
    org: 'PT. Prawathiya Karsa Pradiptha · Bekasi Regency',
    summary:
      'Developing and maintaining enterprise Flutter solutions (SEMA and SMART) with cross-functional teams—bug fixes, SDK upgrades, and app stability.',
  },
  {
    title: 'Medior Mobile Developer',
    period: 'Sep 2022 – Dec 2023',
    org: 'Radya Labs Teknologi · Bandung, West Java',
    summary:
      'Contributed to mobile delivery across multiple platforms, mentored junior developers, ran code reviews, and applied mobile architecture best practices.',
  },
  {
    title: 'Junior Mobile Developer',
    period: 'Sep 2021 – Sep 2022',
    org: 'Radya Labs Teknologi · Bandung, West Java',
    summary:
      'Transitioned from full-stack to mobile specialization, shipping agile mobile apps with Kotlin, Flutter, and React Native.',
  },
  {
    title: 'Full Stack Developer',
    period: 'Jan 2018 – Aug 2021',
    org: 'PT Prilude Digital Indonesia · Tasikmalaya, West Java',
    summary:
      'Built and maintained web applications with PHP, Laravel, and Java, integrating RESTful web service APIs with client teams.',
  },
];

const About: React.FC = () => {
  return (
    <section className="section section--alt" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header-line">
          <h2 className="section-title" id="about-heading" tabIndex={-1}>
            Experience &amp; Background
          </h2>
          <p className="section-lead">
            From PHP/Laravel/Java web engineering (2018–2021) to mobile specialization
            (2021–present).
          </p>
        </div>

        <div className="about-grid">
          <div className="timeline">
            {ROLES.map((role) => (
              <article key={`${role.title}-${role.period}`} className="role-entry">
                <div className="role-head">
                  <h3 className="role-title">{role.title}</h3>
                  <span className="role-period">{role.period}</span>
                </div>
                <p className="role-org">{role.org}</p>
                <p className="role-summary">{role.summary}</p>
              </article>
            ))}
          </div>

          <aside className="about-side" aria-label="Technical stack and education">
            <div className="side-block">
              <h3>Technical Stack</h3>
              <dl className="stack-group">
                <dt>Mobile</dt>
                <dd>Flutter (Android &amp; iOS), Dart, Kotlin, React Native, Swift</dd>
              </dl>
              <dl className="stack-group">
                <dt>State &amp; Networking</dt>
                <dd>Bloc, GetX, RxDart, Dio, RESTful APIs, Firebase Messaging, Local Storage</dd>
              </dl>
              <dl className="stack-group">
                <dt>Web &amp; Backend</dt>
                <dd>PHP, Laravel Framework, Java, React, TypeScript, Git</dd>
              </dl>
            </div>

            <div className="side-block">
              <h3>Education &amp; Languages</h3>
              <dl className="stack-group">
                <dt>2019 – 2023 · STMIK DCI</dt>
                <dd>Bachelor&apos;s Degree in Computer Engineering</dd>
              </dl>
              <dl className="stack-group">
                <dt>2014 – 2017 · SMK Terpadu Al-Ittihad</dt>
                <dd>Software Engineering (RPL)</dd>
              </dl>
              <dl className="stack-group">
                <dt>Languages</dt>
                <dd>Indonesian (Native), English (Professional Working Proficiency)</dd>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
