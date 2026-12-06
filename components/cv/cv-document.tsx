import { Fragment, type ReactNode } from "react";
import { cvFor, profile, type Focus } from "@/content";
import { asset } from "@/lib/asset";
import { HTML_LANG, type Language } from "@/lib/i18n";

// Sam's CV, built from content/cv in her template: green palette, header band
// with the round photo, a circle icon per section. Shown in the CV window and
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

type IconName = "about" | "highlights" | "skills" | "work" | "soft" | "languages" | "certifications" | "education" | "quote";

// Simple line icons, drawn here so their licence is clear.
const ICONS: Record<IconName, ReactNode> = {
  about: <><circle cx="12" cy="8" r="3.5" /><path d="M5 19c1.2-3.6 4-5.2 7-5.2s5.8 1.6 7 5.2" /></>,
  highlights: <path d="M12 4l2.3 4.8 5.2.7-3.8 3.6.9 5.2L12 15.8 7.4 18.3l.9-5.2-3.8-3.6 5.2-.7z" />,
  skills: <><path d="M9 7l-5 5 5 5" /><path d="M15 7l5 5-5 5" /></>,
  work: <><rect x="4" y="8" width="16" height="11" rx="2" /><path d="M9 8V6h6v2M4 13h16" /></>,
  soft: <><circle cx="8.5" cy="9" r="2.8" /><circle cx="15.5" cy="9" r="2.8" /><path d="M3.5 18c.8-2.6 2.8-3.9 5-3.9M20.5 18c-.8-2.6-2.8-3.9-5-3.9M8.5 14.1c1-.4 2.2-.6 3.5-.6s2.5.2 3.5.6" /></>,
  languages: <><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4c2.4 2.4 2.4 13.6 0 16M12 4c-2.4 2.4-2.4 13.6 0 16" /></>,
  certifications: <><circle cx="12" cy="9.5" r="4.5" /><path d="M9.5 13.5L8 20l4-2 4 2-1.5-6.5" /></>,
  education: <><path d="M3 9.5L12 5l9 4.5-9 4.5z" /><path d="M7 11.5v4c1.4 1.3 3 2 5 2s3.6-.7 5-2v-4" /></>,
  quote: <path d="M6 17c0-4 1-7 4-9M14 17c0-4 1-7 4-9M6 17h3v-3H6zM14 17h3v-3h-3z" />,
};

const Section = ({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) => (
  <section className="cv-section">
    <h2>
      <span className="cv-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">{ICONS[icon]}</svg>
      </span>
      {title}
    </h2>
    {children}
  </section>
);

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
      <header className="cv-band">
        <div className="cv-band-text">
          <h1>{profile.fullName}</h1>
          <p className="cv-headline">{cv.headline}</p>
          <p className="cv-contact">
            {cv.location} | {cv.permit}
          </p>
          <p className="cv-contact">
            <a href={`mailto:${profile.email}`} target="_blank" rel="noreferrer">{profile.email}</a>
            {links.map((url) => (
              <Fragment key={url}>
                {" | "}
                <a href={url}>{stripProtocol(url)}</a>
              </Fragment>
            ))}
          </p>
        </div>
        <img className="cv-photo" src={asset(profile.photo)} alt="" />
      </header>

      <Section icon="about" title={sections.about}>
        <Bullets lines={cv.about} />
      </Section>

      <Section icon="highlights" title={sections.highlights}>
        <Bullets lines={cv.highlights} />
      </Section>

      <Section icon="skills" title={sections.skills}>
        <ul>
          {cv.skills.map((group) => (
            <li key={group.label}>
              <strong>{group.label}:</strong> {group.items}
            </li>
          ))}
        </ul>
      </Section>

      <Section icon="work" title={sections.experience}>
        {cv.jobs.map((job) => (
          <div key={job.id} className="cv-job">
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

      <Section icon="soft" title={sections.softSkills}>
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
