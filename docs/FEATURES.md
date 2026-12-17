# Backlog

Every change starts as a ticket here. One ticket, one branch (`f-XXX-short-name`), one pull request.
The Reminders app on the site reads this file, so keep the format.

Status: `todo` · `doing` · `review` · `done`

---

## f-001 · Scaffold the project
- Status: done
- Story: As a developer, I want a static Next.js project, so the site runs on free hosting without a server.
- Acceptance: `npm run build` writes static HTML to `out/`.

## f-002 · README, license and credits
- Status: done
- Story: As a visitor of the repo, I want to understand the project at a glance.
- Acceptance: README explains the idea and the stack; MIT license; asierbayonOS credited.

## f-003 · Backlog and conventions
- Status: done
- Story: As the product owner, I want one backlog and written conventions, so every change has a scope and looks the same.
- Acceptance: this file exists; CLAUDE.md lists commands, structure and writing rules.

## f-004 · Deploy to GitHub Pages
- Status: done
- Story: As Sam, I want every merge to main to go live, so I never deploy by hand.
- Acceptance: a push to main builds and publishes `out/`; deploys queue instead of cancelling.

## f-005 · Repo templates
- Status: done
- Story: As a contributor, I want PR and issue templates, so changes are described the same way.
- Acceptance: PR template with What, Why, How to verify; bug and feature issue templates.

## f-006 · Content model and four languages
- Status: done
- Story: As Sam, I want all my texts in one `content/` folder, in German, English, Spanish and Catalan, so I can edit them without touching components.
- Acceptance: typed `Localized<T>`; TypeScript fails on a missing language; the first visit picks the browser language, German otherwise.

## f-007 · OS shell
- Status: done
- Story: As a visitor, I want a desktop on my laptop and a home screen on my phone, so the portfolio feels like a place to explore.
- Acceptance: menu bar, Dock, draggable windows, Control Center; iOS home screen with pages below 768 px.

## f-008 · Boot screen and the seal
- Status: done
- Story: As a visitor, I want a short boot screen with Sam's name and a seal, so I know whose OS this is.
- Acceptance: shown once per session; respects reduced motion.

## f-009 · Notes
- Status: done
- Story: As a recruiter, I want About, Experience, Education, Hobbies and "Why product?" in Notes.
- Acceptance: each note reads from `content/`; all four languages.

## f-010 · Projects
- Status: done
- Story: As a recruiter, I want a Projects folder where each project opens as a document.
- Acceptance: one file per project in `content/projects/`; images, stack, links and write up.

## f-011 · CV and references
- Status: done
- Story: As a recruiter, I want to open the CV and the reference letters without downloading them.
- Acceptance: CV in Preview (German or English by language); References folder.

## f-012 · Mail
- Status: done
- Story: As a recruiter, I want to write to Sam from the site.
- Acceptance: Mail opens the visitor's email app with subject and text filled in.

## f-013 · Settings, wallpapers and privacy notice
- Status: done
- Acceptance: language and wallpaper in Settings and Control Center; privacy notice page.

## f-014 · City, country and local time in the weather
- Status: done
- Story: As a visitor, I want to see the country and local time of Lleida, Barcelona, Zürich and Tann, so the cities tell Sam's story.
- Acceptance: the widget shows city, country and local time; the app lists "City, Country".

## f-015 · Terminal
- Status: done
- Acceptance: `whoami`, `neofetch`, `seal`, `woof`, `capybara`, `hire sam`, `standup`, `git blame`, `lang`.

## f-016 · Photos and Lily's Instagram
- Status: todo
- Acceptance: albums Lily and Maya; the fake Instagram is Lily's account.

## f-017 · Claude chat about Sam
- Status: done
- Story: As a recruiter, I want to ask a few questions about Sam in a familiar chat, so I get quick answers in my language.
- Acceptance: Claude replaces the fake ChatGPT; suggested questions get prepared answers in five languages; free typing keeps the greeting, agent and Matrix easter eggs; thinking shows the spark and rotating words.

## f-018 · Secret folder and memes
- Status: todo

## f-019 · Activity Monitor with Lighthouse scores
- Status: todo

## f-020 · Freeform: architecture and product board
- Status: done

## f-021 · Reminders: this backlog as user stories
- Status: done
- Acceptance: Reminders lists the tickets of this file with status; Terminal `backlog` opens it.

## f-022 · Deep links
- Status: done
- Acceptance: `/about`, `/experience`, `/portfolio/<slug>`, `/contact` open their window; the address bar follows the window in front.

## f-023 · SEO
- Status: done
- Acceptance: crawlable text per route, metadata, sitemap, robots.txt, Open Graph image. (No hreflang: every page serves all languages on the same address.)

## f-024 · Privacy friendly analytics
- Status: done
- Acceptance: cookieless Umami; events for CV, projects, references, contact; per application `?ref=` links; anonymous returning visitor counter.
- Note: off until `analytics.umamiWebsiteId` is set in `content/profile.ts`; the privacy notice shows the statistics sections only then.

## f-025 · Content tools
- Status: done
- Acceptance: `npm run todo` lists blanks; `npm run new:project`; a check fails on em dashes and on ß in German.

## f-026 · Review the fake Facebook
- Status: todo

## f-027 · README screenshots and repo metadata
- Status: todo

## f-028 · Spotify playlists
- Status: todo

## f-029 · Real content
- Status: todo

## f-030 · Custom domain
- Status: todo

## f-031 · Italian as a fifth language
- Status: done
- Story: As an Italian speaking visitor, I want the site in Italian, so I see every language Sam speaks.
- Acceptance: Italian everywhere the other four languages are; `it` browsers get it automatically; switchers and Terminal `lang it`.

## f-032 · CV built from content, PDFs ready made
- Status: done
- Story: As a recruiter, I want Sam's CV in my language, on screen and as a PDF I can forward.
- Acceptance: /cv/<lang> renders the CV from content/; the build prints cv-<lang>.pdf for every language; the CV window, Download and Mail use them.

## f-033 · Reference letters with an unofficial translation
- Status: done
- Story: As a recruiter reading in my language, I want to understand an English reference letter, while the signed original stays the reference.
- Acceptance: letters show the original PDF; when the visitor's language differs and a translation exists, a switch shows it, marked as unofficial.

## f-034 · Developer and TPO focus routes
- Status: done
- Story: As Sam, I want to send developer and Technical Product Owner applications to the same site with the right emphasis.
- Acceptance: /dev and /tpo set the focus (headline, role, skill and project order, CV variant, greeting window); the focus is remembered for later visits; / stays balanced.

## f-035 · Language names with their region
- Status: done
- Story: As a visitor, I want to see which variant of each language the site uses, like macOS shows it.
- Acceptance: switchers show "Deutsch (Schweiz)", "English (UK)", "Español (España)", "Català (Espanya)", "Italiano (Italia)"; Settings adds the name in the current language below; html lang and hreflang use the same regions.

## f-036 · Claude speaks the visitor's language, live
- Status: done
- Story: As a visitor, I want the Claude app, its easter eggs and its thinking words in my language, and to follow a language switch at once.
- Acceptance: replies, the Matrix lines, thinking words, disclaimer and wake up hint in five languages; switching language mid answer changes the text without restarting.

## f-037 · Sam's reference letters
- Status: done
- Story: As a recruiter, I want to read Sam's reference letters on the site, in my language if possible.
- Acceptance: EF reference letter (birth date removed), the EF Engineering Lead's recommendation and the NTT Data recommendation as separate PDFs in References, each with unofficial translations in DE, ES, CA and IT.

## f-038 · Sam's real CV, in her template
- Status: done
- Story: As a recruiter, I want Sam's actual CV, developer or TPO, in my language and in the design she sends.
- Acceptance: CV content from her CV master in five languages, with the TPO changes; the PDF follows her template (green band, round photo, section icons) on at most two A4 pages; Notes and About This Mac read the same data; birth date, address and phone stay off the public site.

## f-039 · Email never leaves the site
- Status: done
- Story: As a visitor, I want to write an email without losing the site I am exploring.
- Acceptance: every mailto (Mail, "available on request", Terminal "hire sam") opens in a small popup or a new tab; the site never navigates away.

## f-040 · The emoji seal everywhere
- Status: done
- Story: As a visitor, I want one recognisable seal across SamOS.
- Acceptance: the Fluent emoji seal is on the wallpaper, the favicon, the Intro.mov cover and the default project cover; the boot screen shows a light version of it; same look on every device.

## f-041 · CV closer to Sam's template
- Status: done
- Story: As Sam, I want the generated PDF to match the CV I send by email.
- Acceptance: bullet lists, 10.5 pt body, band, photo, icon and title positions as measured in her template; still two A4 pages in every language and focus.

## f-042 · Letter translations laid over the letter
- Status: done
- Story: As a recruiter, I want to read a letter in my language as if it were written in it, while it stays clear that it is a translation.
- Acceptance: "Show translation" lays the translated paragraphs over the original page, one block per paragraph, one font size per page, with an "unofficial" badge; signatures stay original.

## f-043 · CV to the template spec
- Status: done
- Story: As a recruiter, I want Sam's CV from this site to look exactly like the one she sends, so both read as the same document.
- Acceptance: header, photo, icons, bullets and spacing placed in points from her template spec; Lucide icons with their licence; a sharper photo; the master spacing where it fits two A4 pages, tighter fallbacks only where a language needs them.

## f-044 · CV download on the dev server
- Status: done
- Story: As someone working on the site, I want the CV download to work on the dev server, so testing locally shows what visitors get.
- Acceptance: `npm run dev` copies the last built CV PDFs into `public/sam/cv` (ignored by git) and says when they were built; without a build it explains what to run.

## f-045 · CV bullets without Arial
- Status: done
- Story: As Sam, I want the CV PDFs to look the same wherever they are built, so a build on Linux or in CI gives the CV I send.
- Acceptance: the bullet dot is drawn in CSS with the size and place of Arial's U+25CF at 10.5 pt from the template spec; text positions unchanged; all 15 PDFs still two pages at the same spacing levels.

## f-046 · Site address on GitHub Pages
- Status: done
- Story: As a recruiter, I want links, previews and the sitemap to point to the address I can actually open.
- Acceptance: the site URL is https://sdcz-2442.github.io/sam-os; the sitemap, canonical link and share image use it; a build with the base path /sam-os loads its assets and CV PDFs from there.

## f-047 · Images and files under the Pages path
- Status: done
- Story: As a visitor of the live site, I want every icon, photo, video and document to load, not only the wallpaper.
- Acceptance: every public file path goes through `asset()` where it is defined (also project and photo files from content/); `asset()` leaves paths that already carry the base path alone; with the base path /sam-os, no request for a site file fails except files that do not exist yet.

## f-048 · Keep secrets out of the repo
- Status: done
- Story: As Sam, I want no token, key or password ever to reach the public repo, even by mistake.
- Acceptance: git ignores env files (except `.env.example`), keys, certificates, `.npmrc` and `.netrc`; the deploy uses no secrets at all.

## f-049 · Turn on analytics
- Status: done
- Story: As Sam, I want to see which parts of the site recruiters open, so I know which applications led to a visit.
- Acceptance: `analytics.umamiWebsiteId` holds the Umami Cloud website id; the live site loads the Umami script once and sends a page view and the f-024 events; localhost sends nothing; the privacy notice shows its statistics sections.

## f-050 · Survive blocked storage, blue screen on crash
- Status: done
- Story: As a visitor whose browser blocks site data, I want SamOS to open anyway; and if something does break, I want a screen that tells me what happened and lets me restart.
- Acceptance: with localStorage and sessionStorage throwing, the desktop loads and simply forgets settings; all storage goes through `lib/storage.ts` and eslint forbids the globals elsewhere; a render error shows a SamOS blue screen in the visitor's language with a stop code from the error, a mail link to Sam and Restart (button or any key; a second restart reloads the page); layout errors get the same screen through `global-error`.

## f-051 · Window menu crashes into a 404
- Status: done
- Story: As a visitor poking around the menu bar, I want "Window" to do something surprising, so the OS rewards curiosity.
- Acceptance: "Window" links to /window, which shows the blue screen with stop code WINDOW_NOT_FOUND (404); Restart or any key returns to the desktop; /window is not indexed; crash and 404 render the same `BlueScreen` component, so a change to one changes both.

## f-052 · Intro.mov as a recorded slideshow
- Status: done
- Story: As a recruiter, I want a short film that tells me who Sam is, what she has built and how to reach her, so I know in a minute why to call her.
- Acceptance: a 70 s film of 11 slides (hello with her photo, promise, numbers, journey, projects, toolbox, engineering and product, how she works with Brian's quote, greeting, off the keyboard, contact with "available now"), all text from `content/` in five languages; the greeting slide greets in all five languages for the visitor's time of day (night: "Still up?"); `npm run intro:video` records one MP4 per language and time of day plus a cover per language into `public/sam/intro/` and skips when nothing changed; the desktop Intro.mov, the YouTube upload and the Don't Open folder play the file for the visitor's language and clock; the desktop icon keeps the seal; `/intro/<language>` is not indexed.

## f-053 · Videos play when opened
- Status: done
- Story: As a visitor who clicks a video, I want it to start right away, with sound, so I do not have to press play a second time.
- Acceptance: Intro.mov on the desktop and on the phone, the videos in the YouTube app and project videos start playing as soon as their window opens; they start with sound, and only if the browser refuses sound they start muted with the controls to unmute; project videos stay muted previews; a video scrolled out of view pauses and resumes when it comes back, unless the visitor paused it.

## f-054 · Letters open translated
- Status: done
- Story: As a recruiter, I want a reference letter to open in my language, and to see at a glance that it is a translation of an English original.
- Acceptance: when the visitor's language differs from the letter's and a translation exists, the letter opens with the translation laid over it; "Show original" switches back; the badge reads "Translated version · Original text in English" in the visitor's language and names the letter's real original language.

## f-055 · Letters fit on a phone
- Status: done
- Story: As a recruiter on my phone, I want to see the whole letter and its buttons, not a page cut off at the right edge.
- Acceptance: on a 390 px wide phone, reference letters, certificates and the CV preview are no wider than the screen; the issuer name in the toolbar shortens with an ellipsis so the buttons stay visible; the desktop looks as before.

## f-056 · CV PDFs that machines read in order
- Status: done
- Story: As a recruiter whose applicant tracking system reads the CV PDF, I want the text to come out in reading order and in the right language, so Sam's profile is parsed correctly.
- Acceptance: in every language and focus, text extracted from the PDF starts with her name; each job title, company, dates and city sit right before their own bullets, education under its heading, the quote at the end; no bullet characters in the text; no justified line falls apart into single words; the PDF carries its language, author and title; the pages look as before (only one TPO DE skills line is left aligned), stay at two, and the links still work.
