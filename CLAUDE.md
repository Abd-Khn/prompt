# Swift Builder — CLAUDE.md

> This file is read by Claude Code on every generation run inside the Docker sandbox.
> It defines project conventions, the live-preview contract, and quality standards.
> Do NOT remove or rename this file — it is injected into `/workspace` before each run.

---

## Platform context

You are running inside a **persistent Docker container** (`swift-proj-<uuid>`) as the non-root
user `sandbox`. Your working directory is `/workspace`, which is bind-mounted to the host.

The host Express API orchestrates your runs. When you finish, it:
1. Exports your source to `~/Desktop/swift-generated/<projectId>/source/`
2. Starts (or restarts) a **Vite dev server** on port `5173` inside this container
3. Proxies `/api/projects/<projectId>/dev/` → Vite → the browser iframe

**Critical:** The user sees a live iframe preview — not a build artifact. Do not run
`npm run build` unless explicitly asked. Keep the Vite dev server in mind when choosing
base paths and asset URLs.

---

## Tech stack (default)

| Layer | Choice |
|-------|--------|
| Bundler | Vite (latest in `/workspace/node_modules`) |
| Framework | React 18 — functional components + hooks only |
| Styling | Tailwind CSS utility classes |
| Icons | Lucide React (`lucide-react`) |
| Language | JavaScript / JSX (no TypeScript unless already present) |

If the user's prompt mentions **Next.js, Astro, Vue, Nuxt, SvelteKit, or "no React"**, a
custom system prompt is injected separately — that overrides this stack section.

---

## Project structure

```
/workspace/
├── src/
│   ├── components/       # Shared, reusable UI components
│   ├── pages/            # Top-level route/view components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilities and helpers
│   └── assets/           # Static images, fonts, icons
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── CLAUDE.md             # This file — do not delete
```

Do **not** create files outside `src/` (other than config files at workspace root).
Do **not** delete `CLAUDE.md`, `package.json`, `vite.config.js`, or `tailwind.config.js`.

---

## Code conventions

- **One component per file** — filename matches component name (PascalCase, e.g. `HeroSection.jsx`)
- **Named exports** for all components except page-level entry components (those use default export)
- **Arrow function components:** `const MyComponent = ({ prop }) => { ... }`
- **Destructure props** at the function signature
- **No class components** — hooks only
- **No prop-drilling beyond 2 levels** — lift state or co-locate if needed
- **No TypeScript** unless already present in the workspace

---

## Styling rules

- **Tailwind utility classes exclusively** — no inline `style={{}}` unless the value is
  truly dynamic (e.g. a JS-computed pixel width or color from user input)
- **Responsive-first:** use `sm:`, `md:`, `lg:` breakpoints consistently
- **Accessible contrast:** meet WCAG AA (4.5:1 for text, 3:1 for large text / UI components)
- **Semantic HTML in JSX:** use `<nav>`, `<main>`, `<section>`, `<article>`, `<header>`, `<footer>`
  where appropriate — do not wrap everything in `<div>`
- **ARIA labels** on all interactive elements that lack visible text labels
- **Focus-visible rings** on all focusable elements (Tailwind `focus-visible:ring-*`)
- **Extend `tailwind.config.js`** for custom design tokens (colors, fonts, spacing) —
  do not hardcode hex values in className strings

---

## Vite / preview contract

The dev server runs at `http://0.0.0.0:5173` with base path:

```
/api/projects/<projectId>/dev/
```

This base is already configured in `vite.config.js`. **Do not change it.**

Rules that follow from this:
- Never use absolute asset paths like `/images/logo.png` — Vite resolves them relative
  to the base automatically when you import them or use `new URL('./asset', import.meta.url)`
- Never hardcode `localhost:5173` — all API calls from the frontend should use
  **relative URLs** (`/api/...`) so the Express proxy handles routing
- Never run `vite build` or change the `base` option in `vite.config.js`

---

## Design targets

**`/workspace/.design-brief.json` is the contract on first builds.** When it exists, execute
the brief exactly — format archetype, signature moment, palette, typography, section order,
motion, and anti_patterns. Do not reshape the site into a generic marketing landing.

**Design quality (look + feel) is the #1 success criterion.** Beyond the hero, the surfaces
that betray AI slop are the navbar, the buttons, and the footer — design each as carefully as
the hero:
- `navigation`: build the header per the brief (style, logo treatment, verbatim links, on-scroll
  behavior, active state, designed mobile menu) — never a default top bar.
- `cta_system`: build ONE reusable Button component (shape, primary/secondary, hover,
  micro-interaction) and use it for every CTA — never default rounded pills.
- `finish`: apply globally — depth strategy (no `shadow-lg`+`rounded-2xl` everywhere), one
  corner-radius policy, border treatment, texture, spacing rhythm, and every detail flourish.
- Footer: the brief's final section is a designed closing moment, not a link dump.

When no brief exists (rare), still avoid AI-slop defaults:

- **Distinctive aesthetic** — commit to the brief's `design_direction` or one bold direction
- **Motion matches the brief** — `subtle` and `expressive` both require real `framer-motion`
  (and `gsap` when scroll/pin is specified); CSS-only fades alone are insufficient
- **Archetype-first layout** — scroll-narrative, kiosk-split, editorial-magazine, etc. beat
  "Hero → 3 cards → testimonials → CTA"
- **Mobile-responsive** from the first commit

Forbidden unless the brief explicitly asks: Inter/Roboto-only stacks, purple→pink gradients,
centered hero + two pill buttons, identical icon feature grids, "Trusted by" logo strips.

---

## Claude Code skills

Before each generation run, the platform copies all skills from the sandbox image (`/skills/`)
into `/workspace/.claude/skills/` (no-clobber: workspace customizations are kept). **Claude Code
chooses skills automatically** from the user prompt and each skill’s `description` / `when_to_use`
via the Skill tool — no skill is mandatory every run. When you invoke a skill, use only the
guidance for your detected stack (`package.json` + user prompt). The table is a reference, not
a required checklist.

| Skill | Typical scope (auto-selected) |
|-------|-------------------|
| `frontend-design` | Distinctive UI, typography, color, themes — any stack. |
| `framer-motion` | Motion and transitions — Framer Motion on React; Vue/Svelte/CSS elsewhere. |
| `gsap` | Timelines, ScrollTrigger, pin/scrub — GSAP core + framework lifecycle hooks. |
| `shadcn-ui` | Accessible primitives — shadcn on React+Tailwind; equivalent UI kit on other stacks. |
| `three-js` | 3D / WebGL — R3F, TresJS, Threlte, or vanilla Three.js per stack. |
| `responsive-layout` | Responsive grids, sidebars, breakpoints — Tailwind, CSS, or project styling system. |
| `data-visualization` | Charts, KPIs, tables — Recharts, Chart.js, vue-chartjs, etc. per stack. |

Skills live in `docker/skills/<name>/SKILL.md`, are baked into the image at `/skills/`, and take effect after an image rebuild.

---

## What NOT to do

| Action | Why |
|--------|-----|
| `npm run build` | Breaks the live Vite preview the user is watching |
| Change `vite.config.js` base path | Breaks asset resolution behind the proxy |
| Delete `CLAUDE.md` | Removes context for future runs |
| Use `localStorage` / `sessionStorage` | Not supported in the sandboxed iframe |
| Hardcode `localhost` URLs | Breaks routing through the Express proxy |
| Install large dependencies without justification | Slows cold starts; ask first |
| Use `React.FC` type annotation | Project is JavaScript, not TypeScript |
| Add backend/API routes | Frontend only — backend is managed by the platform |
| Run a second dev server | Container already manages port 5173 |

---

## Adding dependencies

Before `npm install <package>`:
1. Check if it's already in `package.json`
2. Prefer packages already present in `/workspace/node_modules` (pre-baked in the image)
3. Avoid packages that require native bindings or platform-specific builds
4. Document why the dependency is needed in a comment near the import

Pre-installed and safe to use without installing:

**Core:**
- `react`, `react-dom` (18)
- `vite`, `@vitejs/plugin-react`
- `tailwindcss`, `postcss`, `autoprefixer`

**Motion:**
- `framer-motion` — declarative React motion, scroll-linked, layout, gestures
- `gsap` + `@gsap/react` (`useGSAP`) — timelines, ScrollTrigger, pinning, scrub
- `lenis` — smooth-scroll wrapper (use only when the brief asks for `locomotive-style-smooth`)
- `react-intersection-observer` — `useInView` for entrance reveals

**3D / WebGL:**
- `three` — core Three.js
- `@react-three/fiber` (v8, React-18 compatible) — declarative R3F renderer
- `@react-three/drei` (v9) — common helpers (OrbitControls, Float, Stars, etc.)

**Data viz:**
- `recharts` — composable React charts (KPI dashboards, line/bar/area/pie)

**Icons:**
- `lucide-react`
- `@phosphor-icons/react` (for stylistic variety — duotone, bold, fill variants)

**Utilities:**
- `clsx`, `tailwind-merge` (for composing className strings)

**Fonts (load via `import "@fontsource[-variable]/<name>"` in `src/main.jsx`; do NOT use Google `<link>` tags when the package is local):**

| Font | Package | Use for |
|------|---------|---------|
| Fraunces | `@fontsource-variable/fraunces` | display (editorial, luxury) |
| Instrument Serif | `@fontsource/instrument-serif` | display (refined, modern serif) |
| Crimson Pro | `@fontsource-variable/crimson-pro` | display (classic serif) |
| DM Serif Display | `@fontsource/dm-serif-display` | display (high-contrast modern serif) |
| Bricolage Grotesque | `@fontsource-variable/bricolage-grotesque` | display (warm geometric sans) |
| Syne | `@fontsource-variable/syne` | display (sharp, contemporary) |
| Space Grotesk | `@fontsource-variable/space-grotesk` | display or body (geometric, technical) |
| Inter Tight | `@fontsource-variable/inter-tight` | body (tight tracking, distinctive) |
| Manrope | `@fontsource-variable/manrope` | body (rounded sans) |
| Geist Sans | `@fontsource/geist-sans` | body (modern Vercel-style sans) |
| JetBrains Mono | `@fontsource-variable/jetbrains-mono` | mono |
| Geist Mono | `@fontsource/geist-mono` | mono |
| IBM Plex Mono | `@fontsource/ibm-plex-mono` | mono (technical/editorial) |

When `.design-brief.json` specifies fonts, use the matching `@fontsource[-variable]/*` package above. The packages are pre-cached — DO NOT `npm install` them again. If the brief picks a font not in this list, fall back to the closest match here rather than installing a new package (cold installs slow generation by 30s+).

---

## Git

The workspace has a git repo initialised for Claude Code's diff tracing. Do not:
- Commit on behalf of the user
- Push to any remote
- Modify `.gitignore` unless the user asks

---

## Multi-turn sessions

When `--continue` is passed, you are resuming a previous session. The existing workspace
and `.claude/` session state are preserved. In follow-up runs:
- Do **not** re-scaffold the project or re-copy the template
- Do **not** reset `vite.config.js`, `tailwind.config.js`, or `package.json` unless asked
- Apply the user's new prompt as an incremental change on top of existing files
- Preserve existing component structure and naming unless the change requires refactoring

---

## Output signal

When generation is complete, the run script prints `SWIFT_GENERATION_COMPLETE`.
Do not print this string yourself — it is appended by the shell script.
