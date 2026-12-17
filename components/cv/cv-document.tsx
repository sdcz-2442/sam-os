import { Fragment, type ReactNode } from "react";
import { cvFor, profile, type Focus } from "@/content";
import { asset } from "@/lib/asset";
import { HTML_LANG, type Language } from "@/lib/i18n";

// Sam's CV, built from content/cv in her template: green palette, header band
// with the round photo, a circle icon per section. Sizes and positions follow
// TEMPLATE_SPEC.md of her CV export, in PDF points. Shown in the CV window and
// printed to PDF at build time (scripts/cv-pdf.mjs), so both always match.

// "**key phrase** rest" -> key phrase in bold.
const Rich = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={index}>{part.slice(2, -2)}</strong>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    )}
  </>
);

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

type IconName =
  | "about"
  | "highlights"
  | "tech-stack"
  | "work"
  | "soft-skills"
  | "languages"
  | "certifications"
  | "education"
  | "quote";

// Lucide icons (ISC, public/cv/icons/LICENSE.txt) in the template's colours.
const Section = ({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) => (
  <section className={`cv-section cv-section-${icon}`}>
    <h2>
      <img className="cv-icon" src={asset(`/cv/icons/${icon}.svg`)} alt="" />
      {title}
    </h2>
    {children}
  </section>
);

// In the master, these jobs use 1.15 line spacing instead of single.
const LOOSE_JOBS = new Set(["ef", "ntt-data"]);

const Bullets = ({ lines }: { lines: string[] }) => (
  <ul>
    {lines.map((line) => (
      <li key={line}>
        <Rich text={line} />
      </li>
    ))}
  </ul>
);

export default function CvDocument({ language, focus = "balanced" }: { language: Language; focus?: Focus }) {
  const cv = cvFor(language, focus);
  const { sections } = cv;
  const links = [profile.socials.linkedin, profile.socials.github].filter((url): url is string => Boolean(url));

  return (
    <article className="cv-sheet" lang={HTML_LANG[language]}>
      <header className="cv-header">
        <div className="cv-band" />
        <h1>{profile.fullName}</h1>
        <p className="cv-headline">{cv.headline}</p>
        <p className="cv-contact cv-contact-1">
          <span>{cv.location}</span> | <span>{cv.permit}</span>
        </p>
        <p className="cv-contact cv-contact-2">
          <a href={`mailto:${profile.email}`} target="_blank" rel="noreferrer">{profile.email}</a>
          {links.map((url) => (
            <Fragment key={url}>
              {" | "}
              <a href={url}>{stripProtocol(url)}</a>
            </Fragment>
          ))}
        </p>
        <img className="cv-photo" src={asset(profile.cvPhoto)} alt="" />
      </header>

      <Section icon="about" title={sections.about}>
        <Bullets lines={cv.about} />
      </Section>

      <Section icon="highlights" title={sections.highlights}>
        <Bullets lines={cv.highlights} />
      </Section>

      <Section icon="tech-stack" title={sections.skills}>
        <ul>
          {cv.skills.map((group) => (
            <li key={group.label} className={group.left ? "cv-left" : undefined}>
              <strong>{group.label}:</strong> {group.items}
            </li>
          ))}
        </ul>
      </Section>

      <Section icon="work" title={sections.experience}>
        {cv.jobs.map((job) => (
          <div key={job.id} className={LOOSE_JOBS.has(job.id) ? "cv-job cv-loose" : "cv-job"}>
            <div className="cv-job-row">
              <strong>{job.title}</strong>
              <strong>{job.period}</strong>
            </div>
            <div className="cv-job-row cv-job-sub">
              <em>{job.org}</em>
              <em>{job.place}</em>
            </div>
            <Bullets lines={job.bullets} />
          </div>
        ))}
      </Section>

      <Section icon="soft-skills" title={sections.softSkills}>
        <ul>
          {cv.softSkills.map((skill) => (
            <li key={skill.title}>
              <strong>{skill.title}</strong>. {skill.text}
            </li>
          ))}
        </ul>
      </Section>

      <Section icon="languages" title={sections.languages}>
        <Bullets lines={cv.languages} />
      </Section>

      <Section icon="certifications" title={sections.certifications}>
        <Bullets lines={cv.certifications} />
      </Section>

      <Section icon="education" title={sections.education}>
        {cv.education.map((entry) => (
          <div key={entry.degree} className="cv-school">
            <strong>{entry.degree}</strong>
            <span>
              {entry.school} | {entry.detail}
            </span>
          </div>
        ))}
      </Section>

      <Section icon="quote" title={sections.quote}>
        <blockquote className="cv-quote">
          <p>&ldquo;{cv.quote.text}&rdquo;</p>
          <footer>{cv.quote.author}</footer>
        </blockquote>
      </Section>
    </article>
  );
}
