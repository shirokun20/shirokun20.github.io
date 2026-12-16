import React from 'react';
import { useLanguage } from '../contexts/useLanguage';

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
  const { t } = useLanguage();
  return (
    <section className="section section--alt" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header-line">
          <h2 className="section-title" id="about-heading" tabIndex={-1}>
            {t.aboutTitle}
          </h2>
          <p className="section-lead">
            {t.aboutLead}
          </p>
        </div>

        <div className="about-grid">
          <div className="timeline">
            {ROLES.map((role, index) => (
              <article key={`${role.title}-${role.period}`} className="role-entry">
                <div className="role-head">
                  <h3 className="role-title">{t.roleTitle[index]}</h3>
                  <span className="role-period">{role.period}</span>
                </div>
                <p className="role-org">{role.org}</p>
                <p className="role-summary">{t.roleSummary[index]}</p>
              </article>
            ))}
          </div>

          <aside className="about-side" aria-label={t.eduTitle}>
            <div className="side-block">
              <h3>{t.sideStackTitle}</h3>
              <dl className="stack-group">
                <dt>{t.stackMobile}</dt>
                <dd>Flutter (Android &amp; iOS), Dart, Kotlin, React Native, Swift</dd>
              </dl>
              <dl className="stack-group">
                <dt>{t.stackState}</dt>
                <dd>Bloc, GetX, RxDart, Dio, RESTful APIs, Firebase Messaging, Local Storage</dd>
              </dl>
              <dl className="stack-group">
                <dt>{t.stackWeb}</dt>
                <dd>PHP, Laravel Framework, Java, React, TypeScript, Git</dd>
              </dl>
            </div>

            <div className="side-block">
              <h3>{t.eduTitle}</h3>
              <dl className="stack-group">
                <dt>2019 – 2023 · STMIK DCI</dt>
                <dd>{t.eduDegree1}</dd>
              </dl>
              <dl className="stack-group">
                <dt>2014 – 2017 · SMK Terpadu Al-Ittihad</dt>
                <dd>{t.eduDegree2}</dd>
              </dl>
              <dl className="stack-group">
                <dt>{t.eduLang}</dt>
                <dd>{t.langLine}</dd>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
