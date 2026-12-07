# 🦭 SamOS: my portfolio as an operating system

**Live site:** coming soon · **[Backlog](docs/FEATURES.md)** · **[Conventions](CLAUDE.md)**

My personal portfolio, built as a small operating system: a **macOS desktop** on wide screens and an **iOS home screen** on phones. Projects, CV, references, experience and contact all live inside windows and apps.

> Work in progress. The backlog in [docs/FEATURES.md](docs/FEATURES.md) shows what is done and what comes next.

## 🧱 Tech stack

| Layer | Tech |
|---|---|
| Framework | **Next.js 16** App Router with `output: "export"` (static HTML, no server) |
| UI | **React 19** and plain CSS |
| Language | **TypeScript** |
| Hosting | **GitHub Pages** |

## 🚀 Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Static export to `./out` |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run todo` | List what is still to fill in under `content/` |
| `npm run new:project "Name"` | Create a project file from the template |
| `npm run check:style` | Writing rules: no em dashes, no ß in Swiss German (also runs before every build) |

## 🙏 Credits

The OS shell is based on [asierbayon/asierbayonOS](https://github.com/asierbayon/asierbayonOS) by Asier Bayón, released under the WTFPL. My content, apps, languages and changes are layered on top.

The seal is the [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) seal by Microsoft, MIT licensed (see `public/os/seal/LICENSE.txt`).

The CV section icons are [Lucide](https://lucide.dev) icons, ISC licensed (see `public/cv/icons/LICENSE.txt`).

## 📄 License

Code: [MIT](LICENSE). My personal content (texts in `content/`, photos, CV and documents in `public/sam/`) is not covered by the license and stays mine.
