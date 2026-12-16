import React from 'react';
import { CV_DATA } from '../data/cv';
import type { CvLink, CvProject } from '../data/cv';

interface CvDocumentProps {
  variant: 'screen' | 'print';
}

const renderLink = (link: CvLink, isPrint: boolean, className = 'cv-doc-link') => {
  const isExternal = link.href.startsWith('http');
  return (
    <a
      key={link.href}
      className={className}
      href={link.href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {isPrint && link.shortLabel ? link.shortLabel : link.label}
    </a>
  );
};

const CvDocument: React.FC<CvDocumentProps> = ({ variant }) => {
  const isPrint = variant === 'print';
  const NameHeading = isPrint ? 'h1' : 'h3';
  const SectionHeading = isPrint ? 'h2' : 'h4';
  const EntryHeading = isPrint ? 'h3' : 'h5';

  const enterpriseProjects = CV_DATA.projects.filter((project) => project.group === 'enterprise');
  const publicProjects = CV_DATA.projects.filter((project) => project.group === 'public');

  const renderProjectList = (projects: CvProject[]) => (
    <ul className="cv-doc-projects">
      {projects.map((project) => (
        <li key={project.name} className="cv-doc-project">
          <div className="cv-doc-project-line">
            <strong className="cv-doc-project-name">{project.name}</strong>
            <span> — {project.description}</span>
          </div>
          <p className="cv-doc-project-stack">{project.stack}</p>
          {project.links && project.links.length > 0 && (
            <div className="cv-doc-project-links">
              {project.links.map((link) =>
                renderLink(
                  link,
                  isPrint,
                  isPrint ? 'cv-doc-link' : 'cv-doc-link cv-doc-project-action'
                )
              )}
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  const experienceSection = (
    <section className="cv-doc-section">
      <SectionHeading className="cv-doc-section-title">Professional Experience</SectionHeading>
      <div className="cv-doc-list">
        {CV_DATA.experience.map((item) => (
          <div key={`${item.role}-${item.period}`} className="cv-doc-entry">
            {isPrint ? (
              <div className="cv-doc-entry-head">
                <EntryHeading className="cv-doc-entry-title">{item.role}</EntryHeading>
                <p className="cv-doc-entry-meta">
                  {item.company} ({item.location}) · {item.period}
                </p>
              </div>
            ) : (
              <div className="cv-doc-entry-head">
                <EntryHeading className="cv-doc-entry-title">
                  {item.role} — {item.company} · {item.location}
                </EntryHeading>
                <span className="cv-doc-entry-period">{item.period}</span>
              </div>
            )}
            <ul className="cv-doc-bullets">
              {item.highlights.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );

  const skillsSection = (
    <section className="cv-doc-section">
      <SectionHeading className="cv-doc-section-title">Technical Skills</SectionHeading>
      <dl className="cv-doc-skills">
        {CV_DATA.skills.map((group) => (
          <div key={group.category} className="cv-doc-skill-row">
            <dt>{group.category}:</dt>
            <dd>{group.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );

  const projectsSection = (
    <section className={`cv-doc-section${isPrint ? ' cv-doc-section--projects-print' : ''}`}>
      <SectionHeading className="cv-doc-section-title">Selected Projects</SectionHeading>

      <div className="cv-doc-project-group">
        <EntryHeading className="cv-doc-project-group-title">
          Enterprise &amp; Client Mobile Apps
        </EntryHeading>
        {renderProjectList(enterpriseProjects)}
      </div>

      <div className="cv-doc-project-group">
        <EntryHeading className="cv-doc-project-group-title">Public Projects</EntryHeading>
        {renderProjectList(publicProjects)}
      </div>
    </section>
  );

  return (
    <article className={`cv-doc cv-doc--${variant}`} lang="en">
      <header className="cv-doc-header">
        <NameHeading className="cv-doc-name">{CV_DATA.name}</NameHeading>
        <p className="cv-doc-role">{CV_DATA.title}</p>
        <p className="cv-doc-meta">
          <span>{CV_DATA.location}</span>
          {CV_DATA.contactLinks.map((link) => (
            <React.Fragment key={link.href}>
              <span className="cv-doc-sep" aria-hidden="true">
                {isPrint ? ' · ' : ' | '}
              </span>
              {renderLink(link, isPrint)}
            </React.Fragment>
          ))}
        </p>
      </header>

      <section className="cv-doc-section">
        <SectionHeading className="cv-doc-section-title">Professional Summary</SectionHeading>
        <p className="cv-doc-summary">{CV_DATA.summary}</p>
      </section>

      {isPrint ? (
        <>
          {experienceSection}
          {skillsSection}
          {projectsSection}
        </>
      ) : (
        <>
          {skillsSection}
          {experienceSection}
          {projectsSection}
        </>
      )}

      <section className="cv-doc-section">
        <SectionHeading className="cv-doc-section-title">Education &amp; Languages</SectionHeading>
        <div className="cv-doc-edu">
          {CV_DATA.education.map((edu) => (
            <p key={`${edu.institution}-${edu.period}`} className="cv-doc-edu-line">
              <strong>{edu.degree}</strong>, {edu.institution} · {edu.period}
              {edu.detail ? ` · ${edu.detail}` : ''}
            </p>
          ))}
          <p className="cv-doc-lang-line">
            <strong>Languages:</strong>{' '}
            {CV_DATA.languages.map((lang, index) => (
              <React.Fragment key={lang.name}>
                {index > 0 && ' | '}
                <strong>{lang.name}</strong>: {lang.proficiency}
              </React.Fragment>
            ))}
          </p>
        </div>
      </section>
    </article>
  );
};

export default CvDocument;
