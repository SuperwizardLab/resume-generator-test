import React from 'react';
import type { ResumeType } from '../../schema/resumeSchema';

interface Props {
  resume: Partial<ResumeType>;
  style: Record<string, string>;
}

const TemplateOne: React.FC<Props> = React.memo(({ resume, style }) => {
  // presentation only
  const personal = (resume.personal ?? {}) as any;
  const summary = resume.summary;
  const experiences = resume.experiences ?? [];
  const education = resume.education ?? [];
  const skills = resume.skills ?? [];
  const projects = resume.projects ?? [];

  // render optional new sections
  const languages = resume.languages ?? [];
  const awards = resume.awards ?? [];

  return (
    <div
      className="resume-template flex items-stretch"
      style={{
        minHeight: 1123,
        backgroundColor: style['--background-color'] || '#ffffff',
        color: style['--text-color'] || '#000000',
      }}
    >
      {/* sidebar */}
      <aside
        className="w-1/3 p-6 text-white"
        style={{
          backgroundColor: style['--sidebar-bg'] || '#2f3e4e',
        }}
      >
        {personal.profilePictureUrl && (
          <img
            src={personal.profilePictureUrl}
            alt="avatar"
            className="w-24 h-24 rounded-full mb-4 mx-auto object-cover object-top"
          />
        )}
        <h1 className="text-2xl font-bold text-center mb-2">
          {personal.firstName || 'First'} {personal.lastName || 'Last'}
        </h1>
        {(personal.email || personal.phone) && (
          <p className="text-xs text-gray-300 text-center mb-4">
            {personal.email && <span>{personal.email}</span>}
            {personal.email && personal.phone && <span> | </span>}
            {personal.phone && <span>{personal.phone}</span>}
            {personal.address && <><br /><span>{personal.address}</span></>}
            {personal.linkedIn && (
              <><br /><a href={personal.linkedIn} className="underline hover:text-white" target="_blank" rel="noreferrer">{personal.linkedIn}</a></>
            )}
            {personal.website && (
              <><br /><a href={personal.website} className="underline hover:text-white" target="_blank" rel="noreferrer">{personal.website}</a></>
            )}
          </p>
        )}
        {summary && (
          <section className="mb-4">
            <h2 className="font-semibold">Profile</h2>
            <p className="text-sm">{summary}</p>
          </section>
        )}
        {languages.length > 0 && (
          <section className="mb-4">
            <h2 className="font-semibold">Languages</h2>
            <ul className="text-sm">
              {languages.map(l => (
                <li key={l.id}>
                  {l.name}
                  {l.level != null && (
                    <span className="ml-1">
                      {(() => { const v = Math.min(5, Math.max(0, l.level)); return '★'.repeat(v) + '☆'.repeat(5 - v); })()}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
        {awards.length > 0 && (
          <section>
            <h2 className="font-semibold">Awards</h2>
            <ul className="text-sm">
              {awards.map(a => (
                <li key={a.id} className="mb-1">
                  {a.title}
                  {a.institution && `, ${a.institution}`}
                  {a.year && ` (${a.year})`}
                </li>
              ))}
            </ul>
          </section>
        )}
      </aside>

      {/* main content */}
      <main className="w-2/3 p-6">
        <section className="mb-4">
          <h2
            className="text-xl font-semibold border-b pb-2"
            style={{ borderColor: style['--primary-color'] || '#ec008c' }}
          >
            Experience
          </h2>
          {experiences.map(exp => (
            <div key={exp.id} className="mb-2">
              <div className="font-semibold">{exp.title} at {exp.company}</div>
              <div className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</div>
              <p>{exp.description}</p>
            </div>
          ))}
        </section>
        <section className="mb-4">
          <h2
            className="text-xl font-semibold border-b pb-2"
            style={{ borderColor: style['--primary-color'] || '#ec008c' }}
          >
            Education
          </h2>
          {education.map(ed => (
            <div key={ed.id} className="mb-2">
              <div className="font-semibold">{ed.degree}, {ed.institution}</div>
              <div className="text-sm text-gray-500">{ed.startDate} - {ed.endDate}</div>
              <p>{ed.description}</p>
            </div>
          ))}
        </section>
        <section className="mb-4">
          <h2
            className="text-xl font-semibold border-b pb-2"
            style={{ borderColor: style['--primary-color'] || '#ec008c' }}
          >
            Skills
          </h2>
          <ul className="list-disc pl-5">
            {skills.map(sk => (
              <li key={sk.id}>{sk.name}</li>
            ))}
          </ul>
        </section>
        {projects.length > 0 && (
          <section className="mb-4">
            <h2
              className="text-xl font-semibold border-b pb-2"
              style={{ borderColor: style['--primary-color'] || '#ec008c' }}
            >
              Projects
            </h2>
            {projects.map(pr => (
              <div key={pr.id} className="mb-2">
                <div className="font-semibold">{pr.name}</div>
                <p>{pr.description}</p>
                {pr.link && (
                  <a
                    href={pr.link}
                    className="underline"
                    style={{ color: style['--primary-color'] || '#ec008c' }}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {pr.link}
                  </a>
                )}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
});

export default TemplateOne;
