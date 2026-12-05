import {
  education,
  focusProfiles,
  orderForFocus,
  skillsForFocus,
  type Focus,
  experiences,
  professional,
  profile,
  projects,
  spokenLanguages,
  technologies,
} from "@/content";
import { asset } from "@/lib/asset";
import { HTML_LANG, tr, tx, type Language } from "@/lib/i18n";

// The CV as an A4 page, built from content/. It is shown in the CV window and
// printed to PDF at build time (scripts/cv-pdf.mjs), so both always match.

const isWritten = (text: string | undefined) => Boolean(text && text.trim() && !text.trim().startsWith("TODO"));

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function CvDocument({ language, focus = "balanced" }: { language: Language; focus?: Focus }) {
  const t = (de: string, en: string, es: string, ca: string, it: string) => tx(language, de, en, es, ca, it);
  const jobs = experiences.filter((job) => isWritten(job.company) && isWritten(tr(job.description, language)));
  const schools = education.filter((entry) => isWritten(entry.school) && isWritten(tr(entry.degree, language)));
  const skills = skillsForFocus(tr(professional.skills, language), focus).filter((skill) => isWritten(skill.description));
  const summary = tr(professional.paragraphs, language).filter(isWritten);

  return (
    <article className="cv-sheet" lang={HTML_LANG[language]}>
      <aside className="cv-side">
        <img className="cv-photo" src={asset(profile.photo)} alt="" />
        <section>
          <h2>{t("Kontakt", "Contact", "Contacto", "Contacte", "Contatti")}</h2>
          <ul className="cv-contact">
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            {profile.socials.linkedin ? (
              <li>
                <a href={profile.socials.linkedin}>{stripProtocol(profile.socials.linkedin)}</a>
              </li>
            ) : null}
            {profile.socials.github ? (
              <li>
                <a href={profile.socials.github}>{stripProtocol(profile.socials.github)}</a>
              </li>
            ) : null}
            <li>
              <a href={profile.siteUrl}>{stripProtocol(profile.siteUrl)}</a>
            </li>
          </ul>
        </section>
        <section>
          <h2>{t("Technologien", "Technologies", "Tecnologías", "Tecnologies", "Tecnologie")}</h2>
          <ul className="cv-tags">
            {technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{t("Sprachen", "Languages", "Idiomas", "Idiomes", "Lingue")}</h2>
          <p>{tr(spokenLanguages, language)}</p>
        </section>
      </aside>

      <main className="cv-main">
        <header className="cv-header">
          <h1>{profile.fullName}</h1>
          <p>{tr(focusProfiles[focus].headline, language)}</p>
        </header>

        {summary.length > 0 ? (
          <section>
            <h2>{t("Profil", "Profile", "Perfil", "Perfil", "Profilo")}</h2>
            {summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {skills.length > 0 ? (
              <ul className="cv-skills">
                {skills.map((skill) => (
                  <li key={skill.title}>
                    <b>{skill.title}:</b> {skill.description}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ) : null}

        {jobs.length > 0 ? (
          <section>
            <h2>{t("Berufserfahrung", "Experience", "Experiencia", "Experiència", "Esperienza")}</h2>
            {jobs.map((job) => (
              <div key={`${job.company}-${job.period}`} className="cv-entry">
                <div className="cv-entry-head">
                  <h3>
                    {tr(job.role, language)} · {job.company}
                  </h3>
                  <span>{job.period}</span>
                </div>
                <p>{tr(job.description, language)}</p>
                {tr(job.achievements, language).length > 0 ? (
                  <ul>
                    {tr(job.achievements, language).map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </section>
        ) : null}

        {schools.length > 0 ? (
          <section>
            <h2>{t("Ausbildung", "Education", "Formación", "Formació", "Formazione")}</h2>
            {schools.map((entry) => (
              <div key={`${entry.school}-${entry.period}`} className="cv-entry">
                <div className="cv-entry-head">
                  <h3>
                    {tr(entry.degree, language)} · {entry.school}
                  </h3>
                  <span>{entry.period}</span>
                </div>
                {entry.description && isWritten(tr(entry.description, language)) ? (
                  <p>{tr(entry.description, language)}</p>
                ) : null}
              </div>
            ))}
          </section>
        ) : null}

        {projects.length > 0 ? (
          <section>
            <h2>{t("Projekte", "Projects", "Proyectos", "Projectes", "Progetti")}</h2>
            {orderForFocus(projects, focus).map((project) => (
              <div key={project.slug} className="cv-entry">
                <h3>{tr(project.title, language)}</h3>
                <p>{tr(project.summary, language)}</p>
              </div>
            ))}
          </section>
        ) : null}
      </main>
    </article>
  );
}
