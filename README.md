# Taana-Baana

The portfolio of Roshan Venkatesh Lavanya, ML engineer. The site is one Indian saree unrolled by scrolling: each section is a different textile whose technique mirrors its content.

The build follows the requirements document "Taana-Baana portfolio: build requirements". Judgment calls are in [DECISIONS.md](DECISIONS.md), open content in [CONTENT_TODO.md](CONTENT_TODO.md), and asset sources in [assets/LICENSES.md](assets/LICENSES.md).

## Status

| Phase                             | State              |
| --------------------------------- | ------------------ |
| 0 Setup                           | Done               |
| 1 Quick View                      | Done               |
| 2 Design system and motifs        | Done               |
| 3 Vertical slice (Scenes 0 and 1) | At its review gate |

## Setup

Requires Node 22.22 or newer within 22.x, and pnpm 10.28 (via Corepack).

```bash
corepack enable
pnpm install
pnpm dev
```

## Scripts

| Script                              | What it does                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `pnpm dev`                          | Development server                                                                                     |
| `pnpm build` / `pnpm start`         | Production build and server                                                                            |
| `pnpm lint`                         | ESLint and Stylelint                                                                                   |
| `pnpm format` / `pnpm format:check` | Prettier                                                                                               |
| `pnpm typecheck`                    | TypeScript, strict                                                                                     |
| `pnpm test`                         | Vitest unit tests: tokens, contrast, content, motif geometry                                           |
| `pnpm test:e2e`                     | Playwright: no-JS completeness, axe, routes. Needs `pnpm build` first                                  |
| `pnpm lhci`                         | Lighthouse CI on the home page, a case study and the colophon                                          |
| `pnpm budget`                       | Initial JavaScript and font budgets against the build                                                  |
| `pnpm tokens`                       | Regenerates `src/styles/tokens.ts` from `src/styles/tokens.css`                                        |
| `pnpm content:todo`                 | Regenerates `CONTENT_TODO.md` from `content/todos.ts`                                                  |
| `pnpm icons`                        | Regenerates the favicon and maanga bullet from the motif geometry                                      |
| `pnpm fallback`                     | Renders the WebGL fallback frames to `public/fallback/` (needs a running server; `BASE=` sets its URL) |

`pnpm dev` and `pnpm build` first copy the GPU benchmark tables from `detect-gpu` to `public/gpu-benchmarks/` (gitignored), so tier detection never calls a third-party host.

In the cloud sandbox, point Playwright and Lighthouse at the preinstalled browser:

```bash
PW_CHROMIUM_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome pnpm test:e2e
```

```bash
CHROME_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome pnpm lhci
```

## Editing content

All copy lives in `content/`. Scene code never holds copy.

| File                              | Holds                                                        |
| --------------------------------- | ------------------------------------------------------------ |
| `identity.ts`                     | Name, role line, email, links, résumé link, contact headline |
| `about.ts`                        | About copy, quick facts, story panels                        |
| `skills.ts`                       | The six Madras threads and their crossings                   |
| `experience.ts`                   | Roles, newest first                                          |
| `projects.ts`                     | Flagship, featured, research and lab projects                |
| `achievements.ts`, `education.ts` | Achievements and schools                                     |
| `captions.ts`                     | Approved textile captions                                    |
| `scenes.ts`                       | Scene order, grounds, pin lengths, anchors                   |
| `work/*.mdx`                      | Case study bodies                                            |

**Placeholders.** Write a double-brace NAME inside any string, for example `'{{SPARKS_DATES}}'`, or `<Todo id="CASE_ROLE" />` in MDX. Every NAME must exist in `content/todos.ts`, which renders it as a visible TODO-CONFIRM mark. To resolve one, replace the placeholder with the real text, delete its entry from `content/todos.ts`, and run `pnpm content:todo`. The unit tests fail if an unknown NAME is used or CONTENT_TODO.md is stale.

**Résumé.** Put the PDF at `public/resume.pdf`, set `identity.resume.href` to `'/resume.pdf'`, and remove `RESUME_PDF` from the registry. The PDF must not contain a phone number.

## Design system and motifs

Motifs are plain path data in `src/components/Motif/*.geometry.ts`, rendered by `GeometryMotif` with the shared line rules (colour from CSS `color`, non-scaling stroke, draw-on via `pathLength`). Border bands (`src/components/BorderBand`) and the jharokha frame (`src/components/Jharokha`) are generated in code. Each scene's band is set in `sceneBands.ts`. The prologue handloom is `src/components/Loom/` (its woven tech border comes from `weave.ts`), and the hero's “Beyond work” charms read their notes from `content/personal.ts`.

To review the system, run `pnpm dev` and open `/design` (every motif, band, frame, button and focus state) and `/design/frames/hero` (one style frame per scene: loom, hero, about, skills, flagship, work, experience, achievements, education, lab, contact, finale). These routes 404 in production unless built with `SHOW_DESIGN=1`; Vercel previews show them.

Preview geometry without a server:

```bash
node --experimental-strip-types scripts/motif-preview.ts /tmp/out.png src/components/Motif/lotus.geometry.ts
```

Screenshot every style frame at 1440×900 and 390×844 (needs a running design-enabled server):

```bash
BASE=http://localhost:3000 OUT=/tmp/frames node --experimental-strip-types scripts/style-frames.ts
```

## Design tokens

`src/styles/tokens.css` is the single source of colour, type, spacing and motion. Run `pnpm tokens` after editing it; shaders import the generated `src/styles/tokens.ts`.

## Cinema and Quick View

The home page has two modes, set on `<html data-mode>` by a small inline script before first paint:

- **Quick View** (`quick`): all content, no WebGL, no pinning. It is also what visitors get without JavaScript.
- **Cinema** (`cinema`): Lenis smooth scroll, GSAP ScrollTrigger pins and one React Three Fiber canvas behind the text (`aria-hidden`).

The script picks Quick View automatically under reduced motion, Save-Data, 2 GB of memory or less, a software renderer, or a cached low GPU tier. The "Skip the cinema" button switches mode in place and remembers the choice in `localStorage`. Reduced motion in cinema keeps the canvas but drops pins and shows each scene at its settled frame. A low GPU tier shows the rendered fallback frames instead of the canvas.

Query parameters for testing:

| Parameter                      | Effect                                                                 |
| ------------------------------ | ---------------------------------------------------------------------- |
| `?view=cinema` / `?view=quick` | Forces a mode for this visit                                           |
| `?tier=high` / `mid` / `low`   | Forces a GPU tier and turns off the automatic downgrade                |
| `?fps`                         | Shows a frame-rate meter: current and lowest fps, pixel ratio and tier |

To check performance on a phone, open `/?view=cinema&fps` and scroll through the prologue and hero.

## Camera paths

Each scene keeps its camera in `src/scenes/<id>/camera.json`: keyframes of position, look-at target and progress `t`, with separate `desktop` and `portrait` sets. `src/canvas/cameraPath.ts` moves in a straight line between keys, easing in and out of each one. To tune a shot, edit the keys, run `pnpm dev` and open `/?view=cinema&tier=high`. Theatre.js Studio is not used (DECISIONS.md, item 66).

## Deploying

The site deploys to Vercel.

1. In Vercel, choose Add New, then Project, and import `roshan-venkatesh-lavanya/Portfolio-2026`.
2. Keep the detected Next.js preset. Vercel reads `packageManager` and uses pnpm.
3. Deploy. Every push to a branch then gets its own preview URL, and `main` deploys to production.
4. When the domain is chosen, add it under Project Settings, Domains, and set `NEXT_PUBLIC_SITE_URL`.

## Continuous integration

`.github/workflows/ci.yml` runs lint, format check, type-check, unit tests, build, budgets, Playwright and Lighthouse CI on every push and pull request.
