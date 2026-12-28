# Taana-Baana

The portfolio of Roshan Venkatesh Lavanya, ML engineer. The site is one Indian saree unrolled by scrolling: each section is a different textile whose technique mirrors its content.

The build follows the requirements document "Taana-Baana portfolio: build requirements". Judgment calls are in [DECISIONS.md](DECISIONS.md), open content in [CONTENT_TODO.md](CONTENT_TODO.md), and asset sources in [assets/LICENSES.md](assets/LICENSES.md).

## Status

| Phase                      | State                       |
| -------------------------- | --------------------------- |
| 0 Setup                    | Done                        |
| 1 Quick View               | Done                        |
| 2 Design system and motifs | Next, ends at a review gate |

## Setup

Requires Node 22.22 or newer within 22.x, and pnpm 10.28 (via Corepack).

```bash
corepack enable
pnpm install
pnpm dev
```

## Scripts

| Script                              | What it does                                                          |
| ----------------------------------- | --------------------------------------------------------------------- |
| `pnpm dev`                          | Development server                                                    |
| `pnpm build` / `pnpm start`         | Production build and server                                           |
| `pnpm lint`                         | ESLint and Stylelint                                                  |
| `pnpm format` / `pnpm format:check` | Prettier                                                              |
| `pnpm typecheck`                    | TypeScript, strict                                                    |
| `pnpm test`                         | Vitest unit tests: tokens, contrast, content integrity                |
| `pnpm test:e2e`                     | Playwright: no-JS completeness, axe, routes. Needs `pnpm build` first |
| `pnpm lhci`                         | Lighthouse CI on the home page, a case study and the colophon         |
| `pnpm budget`                       | Initial JavaScript and font budgets against the build                 |
| `pnpm tokens`                       | Regenerates `src/styles/tokens.ts` from `src/styles/tokens.css`       |
| `pnpm content:todo`                 | Regenerates `CONTENT_TODO.md` from `content/todos.ts`                 |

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

## Design tokens

`src/styles/tokens.css` is the single source of colour, type, spacing and motion. Run `pnpm tokens` after editing it; shaders import the generated `src/styles/tokens.ts`.

## Camera paths

Camera paths arrive with the scroll engine in Phase 3. Each scene will keep its path in `src/scenes/<id>/camera.json`, authored in Theatre.js Studio during development and sampled by scroll progress in production. This section will document the authoring workflow then.

## Deploying

The site deploys to Vercel.

1. In Vercel, choose Add New, then Project, and import `roshan-venkatesh-lavanya/Portfolio-2026`.
2. Keep the detected Next.js preset. Vercel reads `packageManager` and uses pnpm.
3. Deploy. Every push to a branch then gets its own preview URL, and `main` deploys to production.
4. When the domain is chosen, add it under Project Settings, Domains, and set `NEXT_PUBLIC_SITE_URL`.

## Continuous integration

`.github/workflows/ci.yml` runs lint, format check, type-check, unit tests, build, budgets, Playwright and Lighthouse CI on every push and pull request.
