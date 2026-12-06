# CLAUDE.md

Guidance for AI coding agents working in this repository. [`AGENTS.md`](AGENTS.md) points here.

## What this is

Sam's portfolio as a small operating system: a macOS desktop on wide screens, an iOS home screen on phones. Static Next.js export served by GitHub Pages. The shell is based on asierbayonOS (WTFPL).

## Commands

```bash
npm run dev        # dev server on :3000
npm run build      # static export to ./out
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm run todo       # open TODOs in content/
npm run new:project "Name"  # new project file from the template
npm run check:style  # em dashes and ß; also runs before build
```

There is no test framework. Verification is typecheck, lint, build and a look in the browser at 1280×800 and 375×812.

## Rules

- **Static export only.** No server code, route handlers at request time, server actions, middleware, cookies() or headers(). Anything live is fetched by the browser.
- **Content lives in `content/`.** Components never hard code personal text.
- **Five languages:** German (Swiss, default), English, Spanish, Catalan, Italian. Every translatable field is `{ de, en, es, ca, it }`.
- **Writing style for all copy, docs, commits and PRs:** never use em dashes; keep hyphens and dashes to a minimum. Swiss German never uses ß (write ss).
- **Assets** under `public/` go through `asset()` so a base path works.
- **Animation:** `motion/react`; respect `prefers-reduced-motion`.

## Git

- One ticket in [`docs/FEATURES.md`](docs/FEATURES.md), one branch named after it (`f-007-os-shell`), one PR into `main`. A ticket can take several commits on its branch; it is merged when done. Merging to `main` deploys.
- Commit subject: `type(f-XXX): verb + concrete object`, at most 72 characters.
- Commit body: `What:`, `Why:`, `How to verify:`, then `Refs: f-XXX`.
- Stage files explicitly; never `git add -A`.
