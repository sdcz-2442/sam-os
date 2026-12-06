import { cvFor, profile, type Focus } from "@/content";

// The CV text in the static HTML, for search engines and screen readers. The
// desktop draws its windows in the browser, so without this a crawler would
// only see icons. Visually hidden; German and English, the main languages of
// the Swiss market.
const strip = (text: string) => text.replace(/\*\*/g, "");

export default function RouteContent({ focus = "balanced" }: { focus?: Focus }) {
  return (
    <div className="sr-only">
      {(["de", "en"] as const).map((language) => {
        const cv = cvFor(language, focus);
        return (
          <article key={language} lang={language === "de" ? "de-CH" : "en-GB"}>
            <h1>
              {profile.fullName}: {cv.headline}
            </h1>
            <p>
              {cv.location} · {profile.email}
            </p>
            <h2>{cv.sections.about}</h2>
            <ul>
              {cv.about.map((line) => (
                <li key={line}>{strip(line)}</li>
              ))}
            </ul>
            <h2>{cv.sections.experience}</h2>
            {cv.jobs.map((job) => (
              <section key={job.id}>
                <h3>
                  {job.title}, {job.org} ({job.period})
                </h3>
                <ul>
                  {job.bullets.map((line) => (
                    <li key={line}>{strip(line)}</li>
                  ))}
                </ul>
              </section>
            ))}
            <h2>{cv.sections.skills}</h2>
            <ul>
              {cv.skills.map((group) => (
                <li key={group.label}>
                  {group.label}: {group.items}
                </li>
              ))}
            </ul>
            <h2>{cv.sections.education}</h2>
            <ul>
              {cv.education.map((entry) => (
                <li key={entry.degree}>
                  {entry.degree}, {entry.school}
                </li>
              ))}
            </ul>
            <h2>{cv.sections.languages}</h2>
            <ul>
              {cv.languages.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
