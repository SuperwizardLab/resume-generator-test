import React from 'react';
import type { ResumeType } from '../../schema/resumeSchema';

interface Props {
  resume: Partial<ResumeType>;
  style: Record<string, string>;
}

const TemplateTwo: React.FC<Props> = React.memo(({ resume, style }) => {
  const personal = (resume.personal ?? {}) as any;
  const summary = resume.summary;
  const experiences = resume.experiences ?? [];
  const education = resume.education ?? [];
  const skills = resume.skills ?? [];
  const projects = resume.projects ?? [];
  const languages = resume.languages ?? [];
  const awards = resume.awards ?? [];

  return (
    <div 
      className="resume-template p-6 h-full"
      style={{
        backgroundColor: style['--background-color'] || '#ffffff',
        color: style['--text-color'] || '#000000',
      }}
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">
            {personal.firstName} {personal.lastName}
          </h1>
          <p className="text-sm text-gray-600">
            {personal.email}{personal.phone && ` | ${personal.phone}`}
            {personal.address && <><br />{personal.address}</>}
            {personal.linkedIn && (
              <><br /><a href={personal.linkedIn} className="underline" target="_blank" rel="noreferrer">{personal.linkedIn}</a></>
            )}
            {personal.website && (
              <><br /><a href={personal.website} className="underline" target="_blank" rel="noreferrer">{personal.website}</a></>
            )}
          </p>
        </div>
        {personal.profilePictureUrl && (
          <img src={personal.profilePictureUrl} alt="avatar" className="w-20 h-20 rounded-full object-cover object-center" />
        )}
      </div>
      <section className="mb-4">
        <h2 
          className="text-xl font-semibold border-t pt-2"
          style={{ borderColor: style['--primary-color'] || '#ec008c' }}
        >
          Summary
        </h2>
        <p>{summary}</p>
      </section>
      <section className="mb-4">
        <h2 
          className="text-xl font-semibold border-t pt-2"
          style={{ borderColor: style['--primary-color'] || '#ec008c' }}
        >
          Experience
        </h2>
        {experiences.map(exp => (
          <div key={exp.id} className="mb-2">
            <div className="font-semibold">{exp.title}</div>
            <div className="text-sm text-gray-500">{exp.company} | {exp.startDate} - {exp.endDate}</div>
            <p>{exp.description}</p>
          </div>
        ))}
      </section>
      <section className="mb-4">
        <h2 
          className="text-xl font-semibold border-t pt-2"
          style={{ borderColor: style['--primary-color'] || '#ec008c' }}
        >
          Education
        </h2>
        {education.map(ed => (
          <div key={ed.id} className="mb-2">
            <div className="font-semibold">{ed.degree}</div>
            <div className="text-sm text-gray-500">{ed.institution} | {ed.startDate} - {ed.endDate}</div>
            <p>{ed.description}</p>
          </div>
        ))}
      </section>
      <section className="mb-4">
        <h2 
          className="text-xl font-semibold border-t pt-2"
          style={{ borderColor: style['--primary-color'] || '#ec008c' }}
        >
          Skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map(sk => (
            <span 
              key={sk.id} 
              className="px-2 py-1 rounded text-white"
              style={{ backgroundColor: style['--primary-color'] || '#ec008c' }}
            >
              {sk.name}
            </span>
          ))}
        </div>
      </section>
      {projects.length > 0 && (
        <section className="mb-4">
          <h2 
            className="text-xl font-semibold border-t pt-2"
            style={{ borderColor: style['--primary-color'] || '#ec008c' }}
          >
            Projects
          </h2>
          {projects.map(pr => (
            <div key={pr.id} className="mb-2">
              <div className="font-semibold">{pr.name}</div>
              <p>{pr.description}</p>
            </div>
          ))}
        </section>
      )}
      {languages.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xl font-semibold border-t pt-2"
              style={{ borderColor: style['--primary-color'] || '#ec008c' }}>
            Languages
          </h2>
          <ul className="list-disc pl-5">
            {languages.map(l => (
              <li key={l.id} className="text-sm">
                {l.name} {l.level != null && `(${l.level}/5)`}
              </li>
            ))}
          </ul>
        </section>
      )}
      {awards.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold border-t pt-2"
              style={{ borderColor: style['--primary-color'] || '#ec008c' }}>
            Awards
          </h2>
          <ul className="list-disc pl-5">
            {awards.map(a => (
              <li key={a.id} className="text-sm">
                {a.title}{a.institution && `, ${a.institution}`}{a.year && ` (${a.year})`}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
});

export default TemplateTwo;
