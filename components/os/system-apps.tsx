"use client";

import {
  boardCards,
  codingSince,
  experiences,
  focusProfiles,
  lighthouse,
  profile,
  projects,
  spokenLanguages,
  technologies,
} from "@/content";
import { trackExternalClick } from "@/lib/analytics";
import { tr, tx } from "@/lib/i18n";
import { CustomImage } from "@/components/hoc/CustomImage";
import { useOsLanguage } from "./os-i18n";
import { useFocus } from "./focus";

const pageSpeedUrl = () => `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(profile.siteUrl)}`;

// A deterministic, CPU graph looking sparkline for each score card.
const sparkline = (seed: number) => {
  const points = Array.from({ length: 24 }, (_, index) => {
    const wave = Math.sin(index * 0.7 + seed) * 0.28 + Math.sin(index * 1.9 + seed * 2) * 0.16;
    const y = 30 - (0.55 + wave) * 26;
    return `${(index / 23) * 100},${y.toFixed(1)}`;
  });
  return `M0,30 L${points.join(" L")} L100,30 Z`;
};

export function ActivityMonitor() {
  const language = useOsLanguage();
  const t = (de: string, en: string, es: string, ca: string, it: string) => tx(language, de, en, es, ca, it);
  const rows = [
    { id: "performance", name: t("Leistung", "Performance", "Rendimiento", "Rendiment", "Prestazioni"), score: lighthouse.performance, pid: 401 },
    { id: "accessibility", name: t("Barrierefreiheit", "Accessibility", "Accesibilidad", "Accessibilitat", "Accessibilità"), score: lighthouse.accessibility, pid: 402 },
    { id: "best-practices", name: t("Best Practices", "Best practices", "Buenas prácticas", "Bones pràctiques", "Best practice"), score: lighthouse.bestPractices, pid: 403 },
    { id: "seo", name: "SEO", score: lighthouse.seo, pid: 404 },
  ];

  return (
    <div className="activity-monitor">
      <div className="am-toolbar">
        <div>
          <b>{t("Wie schnell ist diese Website?", "How fast is this site?", "¿Qué tan rápida es esta web?", "Com de ràpid és aquest web?", "Quanto è veloce questo sito?")}</b>
          <small>{t("Lighthouse · alle Prozesse", "Lighthouse · all processes", "Lighthouse · todos los procesos", "Lighthouse · tots els processos", "Lighthouse · tutti i processi")}</small>
        </div>
        <span className="am-tabs" aria-hidden="true">
          <span className="active">CPU</span>
          <span>{t("Speicher", "Memory", "Memoria", "Memòria", "Memoria")}</span>
          <span>{t("Energie", "Energy", "Energía", "Energia", "Energia")}</span>
          <span>{t("Festplatte", "Disk", "Disco", "Disc", "Disco")}</span>
          <span>{t("Netzwerk", "Network", "Red", "Xarxa", "Rete")}</span>
        </span>
      </div>
      <div className="am-table" role="table" aria-label="Lighthouse scores">
        <div className="am-row am-head" role="row">
          <span role="columnheader">{t("Prozessname", "Process Name", "Nombre del proceso", "Nom del procés", "Nome processo")}</span>
          <span role="columnheader">% Score</span>
          <span role="columnheader">PID</span>
          <span role="columnheader">{t("Benutzer", "User", "Usuario", "Usuari", "Utente")}</span>
        </div>
        {rows.map((row) => (
          <div key={row.id} className="am-row" role="row">
            <span role="cell">
              <i className="am-dot" aria-hidden="true" />
              {row.name}
            </span>
            <span role="cell" className="am-score">
              <span className="am-bar" style={{ width: `${row.score ?? 0}%` }} />
              {row.score === null ? "–" : row.score.toFixed(1)}
            </span>
            <span role="cell">{row.pid}</span>
            <span role="cell">sam</span>
          </div>
        ))}
      </div>
      <div className="am-cards">
        {rows.map((row, index) => (
          <div key={row.id} className="am-card">
            <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
              <path d={sparkline(index + 1)} />
            </svg>
            <b>{row.score === null ? "–" : row.score}</b>
            <small>{row.name}</small>
          </div>
        ))}
      </div>
      <div className="am-footer">
        <div>
          <b>{t("Selbst messen", "Measure it yourself", "Mídelo tú", "Mesura-ho tu", "Misuralo tu")}</b>
          <p>
            {t(
              "Die Werte stammen von Google Lighthouse. Prüf sie live mit PageSpeed Insights.",
              "The scores come from Google Lighthouse. Check them live with PageSpeed Insights.",
              "Las puntuaciones vienen de Google Lighthouse. Compruébalas en directo con PageSpeed Insights.",
              "Les puntuacions vénen de Google Lighthouse. Comprova-les en directe amb PageSpeed Insights.",
              "I punteggi vengono da Google Lighthouse. Verificali dal vivo con PageSpeed Insights.",
            )}
          </p>
        </div>
        <a
          href={pageSpeedUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackExternalClick("PageSpeed Insights", "activity-monitor")}
        >
          PageSpeed Insights ↗
        </a>
      </div>
    </div>
  );
}

const TILTS = [-3, 2, -1.5, 3, -2.5, 1.5];

export function FreeformBoard() {
  const language = useOsLanguage();

  return (
    <div className="freeform-board">
      <div className="ff-sticky" style={{ rotate: "-2deg" }}>
        <b>{tx(language, "Architektur und Produkt", "Architecture and product", "Arquitectura y producto", "Arquitectura i producte", "Architettura e prodotto")}</b>
        <p>
          {tx(
            language,
            "Wie diese Website gebaut ist und wie ich sie als Produkt plane.",
            "How this site is built, and how I plan it as a product.",
            "Cómo está construida esta web y cómo la planifico como producto.",
            "Com està construït aquest web i com el planifico com a producte.",
            "Come è costruito questo sito e come lo pianifico come prodotto.",
          )}
        </p>
      </div>
      {boardCards.map((item, index) => (
        <figure key={item.image} className="ff-card" style={{ rotate: `${TILTS[index % TILTS.length]}deg` }}>
          <CustomImage src={item.image} alt="" loading="lazy" />
          <figcaption>{tr(item.title, language)}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function AboutThisMac() {
  const language = useOsLanguage();
  const focus = useFocus();
  const years = Math.max(1, new Date().getFullYear() - codingSince);
  const languages = tr(spokenLanguages, language);
  const specs: Array<[string, string]> = tx(
    language,
    [
      ["Chip", technologies.slice(0, 4).join(" · ")],
      ["Speicher", `${years}+ Jahre Erfahrung`],
      ["Startvolume", `${projects.length} Projekte`],
      ["Seriennummer", `${experiences.length} Stationen`],
      ["Sprachen", languages],
      ["macOS", "SamOS 26"],
    ],
    [
      ["Chip", technologies.slice(0, 4).join(" · ")],
      ["Memory", `${years}+ years of experience`],
      ["Startup disk", `${projects.length} projects`],
      ["Serial number", `${experiences.length} roles`],
      ["Languages", languages],
      ["macOS", "SamOS 26"],
    ],
    [
      ["Chip", technologies.slice(0, 4).join(" · ")],
      ["Memoria", `${years}+ años de experiencia`],
      ["Disco de arranque", `${projects.length} proyectos`],
      ["Número de serie", `${experiences.length} puestos`],
      ["Idiomas", languages],
      ["macOS", "SamOS 26"],
    ],
    [
      ["Xip", technologies.slice(0, 4).join(" · ")],
      ["Memòria", `${years}+ anys d'experiència`],
      ["Disc d'arrencada", `${projects.length} projectes`],
      ["Número de sèrie", `${experiences.length} llocs de feina`],
      ["Idiomes", languages],
      ["macOS", "SamOS 26"],
    ],
    [
      ["Chip", technologies.slice(0, 4).join(" · ")],
      ["Memoria", `${years}+ anni di esperienza`],
      ["Disco di avvio", `${projects.length} progetti`],
      ["Numero di serie", `${experiences.length} ruoli`],
      ["Lingue", languages],
      ["macOS", "SamOS 26"],
    ],
  );

  return (
    <div className="about-mac">
      <CustomImage className="about-mac-avatar" src={profile.photo} alt="" />
      <h2>{profile.name}</h2>
      <p className="about-mac-sub">{tr(focusProfiles[focus].headline, language)}</p>
      <dl>
        {specs.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div
        className="about-mac-stack"
        aria-label={tx(language, "Technologien", "Technologies", "Tecnologías", "Tecnologies", "Tecnologie")}
      >
        {technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
      <small>
        ™ and © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </small>
    </div>
  );
}
