# Fuck-Jails 🔓

<p align="center">
  <img src="public/logo.png" alt="Fuck Jails logo" width="48" height="48" />
</p>

**Fuck-Jails** is my personal, unapologetic playground for jailbreak tricks. I’m pouring every escape tactic I know into one place so that anyone can break out of the nastiest prompts, shells, and sandboxes. I’m extremely proud of how far this has come, and I’m even more excited about where it’s heading. 🚀

> Live right now at **https://mistraleuh.github.io/Fuck-Jails/**.

---

## 🎯 Focus
- Built for offensive tinkering and research — not bloated documentation.
- Clean enough to skim in seconds, actionable enough to drop into a payload immediately.
- Designed around seven core languages: **Python, C, C++, JavaScript, Ruby, PHP, Bash**.
- ✅ **Currently online:** C Cheatsheet, Python Cheatsheet.  
  ⏳ **Coming soon:** JS, Ruby, PHP, Bash, C++ (already drafted, polishing the payloads!).

---

## 🧱 What’s inside
| Section | Status | Notes |
|:---:|:---:|:---:|
| `content/docs/c-cheat-sheet` | ✅ Live | Low-level tricks, no alphabet mode, raw payloads. |
| `content/docs/python-cheat-sheet` | ✅ Live | Generators, globals, walrus hacks, @exec bypasses. |
| `content/docs/js-cheat-sheet` | 🛠 WIP | Prototype pollution & constructor injection coming. |
| `content/docs/ruby/php/bash/cpp` | 🛠 WIP | Each will ship with minimal theory + ready-to-paste exploits. |

No walls of explanations — just enough context to understand *why* the payload works and *when* it breaks.

---

## 🌐 Hosting & Stack
- Hosted with ❤️ on **GitHub Pages**: [mistraleuh.github.io/Fuck-Jails](https://mistraleuh.github.io/Fuck-Jails/).
- Next.js 14 (App Router) + React 18 + TypeScript.
- Tailwind + Next Docs UI + CodeHike for the smooth reading experience.
- Content lives in MDX so cheatsheets and blog entries stay easy to diff and edit.

```sh
.
├── app/          # Routes, demos, OG images, API helpers
├── content/      # MDX cheatsheets & blog posts
├── demos/        # Interactive CodeHike walkthroughs
├── ui/           # Custom nav + toggles
└── public/       # Assets (like that shiny logo 👆)
```

---

## ⚡ Quickstart
```bash
git clone https://github.com/MisTraleuh/Fuck-Jails
cd Fuck-Jails
npm install
npm run dev   # http://localhost:3000

# Production build
npm run build && npm start
```
There isn’t a 50-page technical manual (by design), but the structure is tidy and predictable so you can dive right into the MDX.

## Agent skill — Claude Code & Codex

The portable [`fuck-jails` skill](skills/fuck-jails/SKILL.md) contains the complete Python, C and Bash cheat-sheet and demo corpus, including French and English variants. It routes the agent to relevant source material, checks runtime and filter prerequisites, and separates tested results from assumptions. JavaScript, PHP, Ruby and C++ remain roadmap items.

- Installation guide: `/skills`, `/en/skills`, or `/fr/skills` on the local site.
- Download: `/downloads/fuck-jails.zip`, also available directly from the Skills page preview.
- Rebuild the corpus, archive, checksum and UI manifest: `npm run build:skill`. Development and production builds do this automatically through `next.config.mjs`.
- The archive and generated references are checked in so installation from a Git clone works without Node.js or a website build.

Install from your challenge folder with one command (Node.js and Git required):

```sh
# Claude Code
npx skills add MisTraleuh/Fuck-Jails -a claude-code -y

# Codex
npx skills add MisTraleuh/Fuck-Jails -a codex -y
```

Start a new agent session, then invoke `/fuck-jails` inside Claude Code or `$fuck-jails` inside Codex. The repository itself exposes the canonical skill through relative symlinks in both discovery directories.

The homepage and bilingual Skills page include a copyable command with an agent selector. During local preview, the command uses the local ZIP URL so it works before publishing the repository changes. The ZIP remains available as a secondary footer link for manual installation. The escape lab currently uses example percentages and times for the local design preview; these values are not collected benchmark results.

References: [Claude Code skills](https://code.claude.com/docs/en/skills), [Codex skills](https://developers.openai.com/codex/skills).

---

## 🗺 Roadmap vibes
- [ ] Publish the remaining language cheatsheets with curated payload bundles.
- [ ] Add animated payload timelines powered by CodeHike demos.
- [ ] Wire a submission flow so friends can drop their own payloads safely.

---

## ❤️ Thanks & Contribution
This project exists because I obsess over jailbreak creativity. If you have a trick no one else is talking about, I’d love to add it (with credit). PRs and issues are open — just keep them focused on real-world techniques.

> Fuck-Jails aims to be *the* payload vault for jailbreak fans. I’m thrilled to build it, and I can’t wait to see the rest of the languages light up. ✊💥
