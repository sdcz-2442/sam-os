import type { CSSProperties, ReactNode } from "react";
import { intro, type IntroTime } from "@/content";
import { asset } from "@/lib/asset";
import { HTML_LANG, LANGUAGES, type Language } from "@/lib/i18n";

// Intro.mov, drawn as a pure function of time: <IntroFilm t={ms} /> always
// gives the same picture for the same t, so the recording script can step
// through it frame by frame (scripts/intro-video.mjs). 1920×1080.

type Slide = { id: string; seconds: number; render: (s: Scene) => ReactNode };
type Scene = { local: number; duration: number; language: Language; time: IntroTime };

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (value: number) => 1 - (1 - clamp(value)) ** 3;

// An element that rises into place `delay` seconds into its slide.
const rise = (local: number, delay: number, distance = 28, length = 0.7): CSSProperties => {
  const progress = easeOut((local - delay) / length);
  return { opacity: progress, transform: `translateY(${(1 - progress) * distance}px)` };
};

const pop = (local: number, delay: number, length = 0.6): CSSProperties => {
  const progress = easeOut((local - delay) / length);
  return { opacity: progress, transform: `scale(${0.85 + progress * 0.15})` };
};

const Photo = ({ size, style }: { size: number; style?: CSSProperties }) => (
  <img className="intro-photo" src={asset(intro.photo)} alt="" width={size} height={size} style={style} />
);

const Title = ({ text, local }: { text: string; local: number }) => (
  <h2 className="intro-kicker" style={rise(local, 0.15, 16)}>
    {text}
  </h2>
);

const SLIDES: Slide[] = [
  {
    id: "hello",
    seconds: 6,
    render: ({ local, language }) => (
      <div className="intro-hello">
        <Photo size={460} style={{ opacity: easeOut((local - 0.1) / 0.9), transform: `scale(${0.85 + easeOut((local - 0.1) / 0.9) * 0.15 + local * 0.006})` }} />
        <div>
          <h1 style={rise(local, 0.5, 36)}>{intro.hello[language]}</h1>
          <p style={rise(local, 1.1)}>{intro.headline[language]}</p>
        </div>
      </div>
    ),
  },
  {
    id: "promise",
    seconds: 6,
    render: ({ local, language }) => (
      <div className="intro-promise">
        <h1>
          {intro.promise[language].split(" ").map((word, index) => (
            <span key={index} style={rise(local, 0.2 + index * 0.12, 20, 0.5)}>
              {word}{" "}
            </span>
          ))}
        </h1>
        <p style={rise(local, 1.9)}>{intro.promiseDetail[language]}</p>
      </div>
    ),
  },
  {
    id: "numbers",
    seconds: 6,
    render: ({ local, language }) => (
      <div className="intro-section">
        <Title text={intro.numbersTitle[language]} local={local} />
        <div className="intro-numbers">
          {intro.numbers.map((number, index) => {
            const delay = 0.5 + index * 0.35;
            const count = Math.round(number.value * easeOut((local - delay) / 1.3));
            return (
              <div key={index} style={rise(local, delay)}>
                <strong>
                  {count}
                  {number.suffix}
                </strong>
                <span>{number.label[language]}</span>
              </div>
            );
          })}
        </div>
      </div>
    ),
  },
  {
    id: "journey",
    seconds: 8,
    render: ({ local, language }) => {
      const steps = intro.journey[language];
      return (
        <div className="intro-section">
          <Title text={intro.journeyTitle[language]} local={local} />
          <div className="intro-journey">
            <div className="intro-journey-line" style={{ transform: `scaleX(${easeOut((local - 0.4) / 4)})` }} />
            {steps.map((step, index) => {
              const delay = 0.6 + index * 0.65;
              return (
                <div key={index} className={index === steps.length - 1 ? "is-now" : undefined} style={rise(local, delay)}>
                  <i style={pop(local, delay)} />
                  <b>{step.year}</b>
                  <strong>{step.title}</strong>
                  <span>{step.detail}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    },
  },
  {
    id: "built",
    seconds: 7,
    render: ({ local, language }) => (
      <div className="intro-section">
        <Title text={intro.builtTitle[language]} local={local} />
        <div className="intro-cards">
          {intro.built.map((card, index) => (
            <div key={index} style={rise(local, 0.5 + index * 0.5, 40)}>
              <b>{String(index + 1).padStart(2, "0")}</b>
              <strong>{card.title[language]}</strong>
              <span>{card.detail[language]}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "toolbox",
    seconds: 6,
    render: ({ local, language }) => (
      <div className="intro-section">
        <Title text={intro.toolboxTitle[language]} local={local} />
        <div className="intro-toolbox">
          {intro.toolbox[language].map((group, row) => (
            <div key={row}>
              <strong style={rise(local, 0.4 + row * 0.25, 12)}>{group.label}</strong>
              <ul>
                {group.items.map((item, index) => (
                  <li key={index} style={pop(local, 0.6 + row * 0.25 + index * 0.1, 0.4)}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "hats",
    seconds: 6,
    render: ({ local, language }) => (
      <div className="intro-section">
        <Title text={intro.hatsTitle[language]} local={local} />
        <div className="intro-hats">
          {intro.hats.map((hat, column) => (
            <div key={column} style={rise(local, 0.5 + column * 0.9, 36)}>
              <strong>{hat.title[language]}</strong>
              <ul>
                {hat.lines[language].map((line, index) => (
                  <li key={index} style={rise(local, 0.9 + column * 0.9 + index * 0.25, 14, 0.5)}>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <em style={pop(local, 1.3)}>+</em>
        </div>
      </div>
    ),
  },
  {
    id: "work",
    seconds: 8,
    render: ({ local, language }) => (
      <div className="intro-section">
        <Title text={intro.workTitle[language]} local={local} />
        <div className="intro-work">
          <ul>
            {intro.softSkills[language].map((skill, index) => (
              <li key={index} style={rise(local, 0.4 + index * 0.3, 18)}>
                {skill}
              </li>
            ))}
          </ul>
          <blockquote style={rise(local, 1.8, 30, 0.9)}>
            <p>{intro.quote[language]}</p>
            <cite>{intro.quoteAuthor[language]}</cite>
          </blockquote>
        </div>
      </div>
    ),
  },
  {
    id: "greeting",
    seconds: 5.5,
    render: ({ local, language, time }) => {
      const order = [language, ...LANGUAGES.filter((other) => other !== language)];
      return (
        <div className="intro-greeting">
          <ul>
            {order.map((other, index) => (
              <li key={other} lang={HTML_LANG[other]} className={index === 0 ? "is-first" : undefined} style={rise(local, 0.2 + index * 0.35, 24)}>
                {intro.greetings[time][other]}
                <small>{other.toUpperCase()}</small>
              </li>
            ))}
          </ul>
          <p style={rise(local, 2.3)}>{intro.greetingCaption[language]}</p>
        </div>
      );
    },
  },
  {
    id: "personal",
    seconds: 6,
    render: ({ local, language }) => (
      <div className="intro-section">
        <Title text={intro.personalTitle[language]} local={local} />
        <div className="intro-personal">
          {intro.personalPhotos.length > 0 ? (
            <div className="intro-personal-photos">
              {intro.personalPhotos.map((src, index) => (
                <img key={src} src={asset(src)} alt="" style={pop(local, 0.3 + index * 0.3, 0.8)} />
              ))}
            </div>
          ) : null}
          <h1 style={rise(local, 0.4, 30)}>{intro.personalHome[language]}</h1>
          <ul>
            {intro.personalLikes[language].map((like, index) => (
              <li key={index} style={pop(local, 1.2 + index * 0.18, 0.45)}>
                {like}
              </li>
            ))}
          </ul>
          <p style={rise(local, 2.6)}>{intro.personalDogs[language]}</p>
        </div>
      </div>
    ),
  },
  {
    id: "talk",
    seconds: 5.5,
    render: ({ local, language }) => (
      <div className="intro-talk">
        <Photo size={220} style={pop(local, 0.1, 0.8)} />
        <h1 style={rise(local, 0.4, 36)}>{intro.talk[language]}</h1>
        <p style={rise(local, 1)}>
          {intro.facts[language].join(" · ")}
          <span className="intro-available">{intro.available[language]}</span>
        </p>
        <ul style={rise(local, 1.6)}>
          {intro.contacts.map((contact) => (
            <li key={contact}>{contact}</li>
          ))}
        </ul>
      </div>
    ),
  },
];

const starts = SLIDES.reduce<number[]>((list, slide, index) => [...list, index === 0 ? 0 : list[index - 1] + SLIDES[index - 1].seconds], []);
const greetingIndex = SLIDES.findIndex((slide) => slide.id === "greeting");

export const INTRO_FILM = {
  width: 1920,
  height: 1080,
  durationMs: (starts[starts.length - 1] + SLIDES[SLIDES.length - 1].seconds) * 1000,
  // The only frames that differ by time of day.
  timeDependentMs: [starts[greetingIndex] * 1000, (starts[greetingIndex] + SLIDES[greetingIndex].seconds) * 1000] as const,
  posterMs: 3200,
};

export default function IntroFilm({ t, language, time }: { t: number; language: Language; time: IntroTime }) {
  const seconds = Math.min(t, INTRO_FILM.durationMs - 1) / 1000;
  let index = 0;
  while (index < SLIDES.length - 1 && starts[index + 1] <= seconds) index += 1;
  const slide = SLIDES[index];
  const local = seconds - starts[index];
  const isLast = index === SLIDES.length - 1;
  const fade = Math.min(clamp(local / 0.5), isLast ? 1 : clamp((slide.seconds - local) / 0.45));
  // The background drifts slowly through the whole film.
  const drift = seconds / (INTRO_FILM.durationMs / 1000);

  return (
    <div className="intro-film" lang={HTML_LANG[language]} style={{ "--drift": drift } as CSSProperties}>
      <div className="intro-glow" />
      <div className="intro-slide" style={{ opacity: fade }}>
        {slide.render({ local, duration: slide.seconds, language, time })}
      </div>
      <div className="intro-dots" aria-hidden>
        {SLIDES.map((entry, dot) => (
          <i key={entry.id} className={dot === index ? "is-current" : dot < index ? "is-done" : undefined} />
        ))}
      </div>
    </div>
  );
}
