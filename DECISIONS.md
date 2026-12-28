# Decisions

Every deviation from the requirements document and every judgment call, dated. Newest phase last.

## 2026-12-28 · Phase 0 and 1

### Dependencies

1. **Exact pins, two-week rule.** Every package is pinned exactly (`save-exact`) and was published on or before 2026-12-14. Versions were checked against the npm registry and audited before install.

   | Package                             | Version | Published  |
   | ----------------------------------- | ------- | ---------- |
   | next, @next/mdx, eslint-config-next | 16.5.1  | 2026-12-07 |
   | react, react-dom                    | 19.3.1  | 2026-10-14 |
   | @mdx-js/loader, @mdx-js/react       | 3.1.1   | 2025-08-29 |
   | lucide-react                        | 1.91.0  | 2026-12-12 |
   | @fontsource-variable/bodoni-moda    | 5.3.1   | 2026-12-06 |
   | @fontsource-variable/manrope        | 5.3.2   | 2026-12-06 |
   | @fontsource/ibm-plex-mono           | 5.3.2   | 2026-12-06 |
   | typescript                          | 6.0.3   | 2026-04-16 |
   | @types/react                        | 19.3.3  | 2026-11-25 |
   | @types/react-dom                    | 19.3.0  | 2026-09-09 |
   | @types/node                         | 22.20.8 | 2026-12-10 |
   | @types/mdx                          | 2.0.14  | 2026-06-06 |
   | eslint                              | 10.17.0 | 2026-12-11 |
   | typescript-eslint                   | 8.76.0  | 2026-12-14 |
   | prettier                            | 3.10.3  | 2026-12-14 |
   | stylelint                           | 18.2.0  | 2026-12-02 |
   | stylelint-config-standard           | 41.1.0  | 2026-11-20 |
   | vitest                              | 5.1.2   | 2026-11-25 |
   | vite                                | 8.4.2   | 2026-12-08 |
   | @playwright/test                    | 1.63.0  | 2026-09-04 |
   | @axe-core/playwright                | 4.14.1  | 2026-11-24 |
   | @lhci/cli                           | 0.17.0  | 2026-12-09 |

2. **Only what Phases 0 and 1 need is installed.** The 3D and motion packages proposed at kickoff (three 0.187.0, @react-three/fiber 9.8.2, @react-three/drei 10.7.9, @react-three/postprocessing 3.2.2, postprocessing 6.39.6, gsap 3.15.1, @gsap/react 2.1.2, lenis 1.3.30, zustand 5.1.0, detect-gpu 5.0.70, @theatre/core and @theatre/studio 0.7.2, @types/three 0.187.0) are added in Phase 3, re-checked for advisories at that time.
3. **TypeScript 6.0.3, not 7.x.** eslint-config-next and typescript-eslint both require a version below 6.1.
4. **No @theatre/r3f.** Its only release requires @react-three/fiber 8, but React 19 needs fiber 9. Phase 3 will use @theatre/core with a hand-written camera binding, keeping the document's CatmullRom fallback available. @theatre/studio is AGPL-3.0 and will be development-only, never in the production bundle. Awaiting Roshan's confirmation that a dev-only AGPL tool is acceptable.
5. **Next's built-in `next/og` replaces `@vercel/og`.** It is the same image engine, already bundled.
6. **No SVGO.** Its dependency tree carried 2 high and 7 moderate advisories with no patched release. SVGs are hand-authored and kept clean instead. With it removed, `pnpm audit` is clean.
7. **Playwright 1.63.0.** It matches the Chromium preinstalled in the cloud sandbox; newer versions need a browser download the sandbox blocks. CI installs its own browser.
8. **Next 16.5.1, not 16.5.2 or 16.5.3.** The newer patches are inside the two-week window and 16.5.1 has no advisories. A security fix would be taken as a logged exception.
9. **GSAP licence (for Phase 3).** gsap 3.15.1 ships under GSAP's free Standard licence, with SplitText and DrawSVG included in the public package. It allows use on a personal portfolio. It is not an OSI licence.
10. **GitHub Actions pinned to major tags** (`actions/checkout@v5`, `actions/setup-node@v5`, `actions/upload-artifact@v5`). Commit SHAs could not be verified from the sandbox; pin to SHAs once verified.

### Hosting and repository

11. **Vercel.** Roshan offered Vercel or Netlify; the document specifies Vercel, so the site targets Vercel. Roshan connects the repository in the Vercel dashboard; no tokens live in the repository or the build session.
12. **`main` created** with an initial commit, at Roshan's request. Work happens on feature branches.
13. **Reference images stay out of the repository.** `references/` is git-ignored.

### Design tokens and contrast

14. **tokens.css is the source; tokens.ts is generated** by `pnpm tokens`. A unit test fails if they drift or if any other stylesheet hard-codes a colour.
15. **Peacock teal is a link colour on light grounds only.** On dark grounds it measures about 2:1, so links there use zari gold, which measures 4.86 to 7.74:1.
16. **Focus ring on light grounds uses antique zari.** Zari gold on muslin is 1.95:1, below the 3:1 a focus indicator needs; antique zari is 4.04:1. Dark grounds keep the zari-gold ring.
17. **No body text on paithani orange, and ink on jute.** Neither ink (3.60:1) nor ivory (3.72:1) passes 4.5:1 on paithani orange, so it stays a border colour. Ivory on jute is 2.67:1, so the Lab uses ink (5.02:1).
18. **Zari gold and haldi on Mughal red are large-text only** (4.44 and 4.77:1). Contrast for every pair in use is asserted in `tests/unit/contrast.test.ts`.
19. **Fonts.** Self-hosted from @fontsource through `next/font/local`: Bodoni Moda with its optical-size axis, Manrope variable, and IBM Plex Mono 400 only. Total 83.4 KB, under the 150 KB budget.

### Content

20. **Placeholder registry.** Strings use the document's double-brace NAME form. Every NAME lives in `content/todos.ts`, renders as a visible TODO-CONFIRM mark, and feeds the generated CONTENT_TODO.md. Notes explaining why an item is open stay in CONTENT_TODO.md and are not shown on the site.
21. **Lendbuzz stays generic, and the detailed wording is not in the repository.** The repository is public, so storing the product, platform, vendor and call volumes in source would disclose them before approval.
22. **LinkedIn URL taken from Roshan's full-time résumé; GitHub URL is the account that owns this repository.** Both items were TODO-CONFIRM in the document; Roshan asked that the résumés be used.
23. **No résumé PDF yet.** Both uploaded résumés print the phone number, which the document forbids on the site. One is tailored to a specific employer, and the other carries the excluded ATS keyword block and Executive Diploma. Until a public version arrives, every Résumé link goes to a `/resume` stand-in page with a TODO-CONFIRM mark.
24. **Achievement descriptions for NLP, AWS and Deloitte come from the full-time résumé.** The document gave titles only. Deloitte is labelled a simulation.
25. **Case studies use résumé facts only where they do not conflict.** Kambaz scope and data model, the AWS use of S3, and the network project's normal-versus-malicious framing come from the résumés. Conflicting facts (dataset, degree name, which project owns the 30% cut) stay TODO-CONFIRM. Problem, My role and the failure story are placeholders on every case study.
26. **Structural copy I wrote, for review:** section headings ("About", "Skills", "Flagship project", "Projects", "Experience", "Achievements", "Education and research", "Lab", "Where the threads cross"), labels such as "Proven by", "Warp" and "Weft", the colophon thank-you paragraph, the 404 link text "Back to the beginning of the saree", and the résumé stand-in text.

### Structure and accessibility

27. **Quick View is the server baseline.** The server always renders Quick View markup; Phase 3's enhancer upgrades it on the client, and reads `?view=quick` and localStorage there because static pages cannot read the query string. The "Skip the cinema" control is a plain link until then.
28. **The hero name is the single h1 and the LCP element.** The prologue's first-viewport lockup is a paragraph, shown only in cinema mode. In Quick View the prologue is a compact row, so the name, role line, identity line and calls to action sit in the first viewport at 1440 × 900 and 390 × 844.
29. **Hero textile band sits below the name** so the name leads the first viewport.
30. **Anchors.** `#work` lands on the flagship (Scene 4a), as the document lists. The gallery (Scene 4b) also has `#projects` so its progress-thread knot has a target.
31. **The footer sits after `<main>`** so it is the page's contentinfo landmark. It shares the pallu's ground, so it still reads as part of the Contact scene.
32. **Nav bar, skip links and footer live in a shared page shell, not the root layout,** so the skip links come first in focus order and only the home page offers "Skip to work".
33. **Progress thread renders on the home page only.** It maps the home scenes; case-study pages link back instead.
34. **Mobile menu and the mobile progress sheet use `<details>`,** so both work without JavaScript. Escape-to-close and focus return come with Phase 3.
35. **Nav hide-on-scroll is deferred to Phase 3,** where the scroll engine lands.
36. **Hero calls to action.** "View work" is primary and "Résumé" is secondary, so the two read as distinct.
37. **Placeholder visuals.** Textile headers are CSS gradients, and the emblem, favicon and 404 guardian are interim outlines. All are replaced by original art in Phase 2 (done; see 40–58; textile headers stay until the fallback frames). The favicon SVG uses literal hex values because an icon file cannot read CSS variables.

### Testing and budgets

38. **Lighthouse CI asserts the Phase 1 thresholds:** Performance 95 or more on mobile, and 95 or more for Accessibility, Best Practices and SEO.
39. **The JavaScript budget excludes `noModule` polyfills,** which modern browsers never download.

## 2026-12-28 · Phase 2

### Motif library

40. **Geometry as data.** Every motif is a `MotifGeometry` (viewBox, stroked paths in draw-on order, optional fills and dots) with no colour in it. One React wrapper applies the shared line rules: `currentColor`, round caps, non-scaling 1.25–2 px stroke, `pathLength=1` for draw-on, fills at 18% that fade in after the stroke. The same data can seed shader SDFs later.
41. **Stepped motifs are traced from bitmaps in code.** The Annapakshi and the elephant are drawn as cell grids and outlined by `traceBitmap`, so their edges land on a thread grid the way jacquard and Patola motifs do. Diagonal strokes become one-cell staircases.
42. **One emblem at every size.** A coarser 12-cell variant for favicons was tried and read worse at 16–32 px than the 24-cell emblem, so it was dropped. The favicon is generated from the emblem by `pnpm icons` with a 2 px stroke on a kajal tile.
43. **Curved motifs were drafted by helper agents to a written brief** (peacocks; lotus, leaf and vine; Yazhi) that described the style in words and forbade tracing or close imitation. The reference images were not shared with them. Each was iterated against rendered contact sheets; I reviewed every result before use.
44. **Maanga inner border is drawn separately,** not scaled from the outline, because a scaled copy crossed the outline at the hook.
45. **Kolam is computed,** a single closed stroke that weaves around the dots, so it draws on as one gesture.
46. **The jharokha is generated per aspect ratio** (portrait 4:5, media 16:10) with a cusped five-lobe arch, and media is clipped with an `objectBoundingBox` clip path computed for that ratio, so nothing stretches.

### Bands and frames

47. **Border bands are SVG `<pattern>`s,** so they tile to any width with no JavaScript and no images. Variants: temple teeth (stepped towers on a strip), zari stripe (gold lines and a twill texture), motif row (maanga, lotus, annapakshi, elephant, kolam), and the Paithani vine.
48. **The Paithani vine band may be up to 128 px tall** in the finale; the document's 24–64 px applies to frames, and in Scene 9 the border is the subject. Quick View uses 96 px.
49. **Every Quick View scene now carries its band** (`sceneBands.ts`): the hero closes with a Kanchipuram stack (zari, annapakshi row, temple teeth) below the name so the name still leads the first viewport; Contact opens with the Paithani vine. The prologue has none because it is the loom. The CSS stand-in headers for hero and contact were removed because the real bands replace them.
50. **The Yazhi stands beside the contact block on wide screens and below it on narrow ones,** and replaces the 404 outline.
51. **Portrait and project media sit in jharokha frames** in Quick View and case studies. The Lab keeps plain frames: jute is “coarse, strong, honest”.
52. **Maanga list bullets use a CSS mask** of a generated SVG, so the bullet takes the scene's accent colour (zari-antique on light grounds, zari-gold on dark).
53. **A kolam separator** sits between the About copy and the story panels.

### Review tooling

54. **`/design` and `/design/frames/[scene]` are review routes,** built only in development, on Vercel previews, or with `SHOW_DESIGN=1`. Production returns 404, which an e2e test checks. They are `noindex` and not in the sitemap.
55. **Style frames are static HTML and SVG stills,** not shader renders: one per scene plus the finale, desktop and mobile, built from real content with generated textures (Patola lattice, feathered ikat panels, Madras warp and weft, leheriya waves, bandhani patoda, jamdani layers, jute weave). They fix the look; the WebGL scenes in Phases 3–5 must match them.
56. **Review screenshots are not committed** (about 30 MB of PNGs). `scripts/style-frames.ts` regenerates them from a design-enabled build.
57. **`next dev` no longer writes AGENTS.md into the repository** (`agentRules: false`, `experimental.agentUpgrade: false`).
58. **Generated files are excluded from Prettier** (CONTENT_TODO.md, `src/styles/tokens.ts`) so the sync tests compare like with like; this fixed the Phase 1 CI failure.

## 2026-12-28 · Phase 2 revision (Roshan's feedback)

59. **The prologue is a handloom (nesavu), not a single punch card.** Roshan asked for a traditional handloom with technology woven into the threads, since the applications are mostly for tech roles. `src/components/Loom/` draws, in code: a Jacquard card chain over the head (the front card punches ROSHAN in ASCII), harness cords, heddle bar, warp, reed, a shuttle trailing a zari weft, and the cloth already woven. The cloth's gold floats spell code brackets, a chip, ROSHAN in binary, `{ … }`, a circuit and a small neural net between traditional diamonds, with zari stripes and temple teeth below. It is one SVG with a descriptive title (the only meaningful image in the prologue). The Jacquard caption stays because the card chain is still a Jacquard head. This is a deviation from the document's “punch card unravels” prologue; the cinematic beat becomes “the shuttle passes and the gold border weaves itself”.
60. **An HTML label explains the word:** “Nesavu (நெசவு): weaving, in Tamil”, with `lang="ta"` on the Tamil. The self-hosted fonts have no Tamil glyphs, so the script falls back to the system font; subsetting a Tamil face for four characters is not worth the bytes.
61. **Metallic zari.** Gold surfaces (the name, the prologue line, primary buttons, the nav résumé button, zari bands, the loom's gold threads) now use a metallic gradient built only from the gold tokens plus one new highlight token, `--zari-highlight` (#f2d98a). Text uses `background-clip: text` with a solid zari-gold fallback, and a single sheen passes on load (none under reduced motion). Contrast is tested against the darkest stop, which is unchanged.
62. **Personal charms in the hero.** Seven tiny gold line charms (painting, colour palettes and design, coffee, travel, architecture, fashion, dogs) sit under the hero buttons, labelled “Beyond work”. Each is a button whose note is a server-rendered `role="tooltip"` tied with `aria-describedby`: shown on hover or focus by CSS alone (so it works without JavaScript and in Quick View), toggled by tap, dismissed by Escape, and hoverable (WCAG 1.4.13). The icons were drafted by a helper agent to a written brief, with no reference images, and reviewed before use.
63. **Charm copy restates Roshan's own words** with nothing added: “I paint and make art.”, “I love coordinating colour palettes and design.”, “Coffee lover.”, “I love to travel.”, “Architectural design fascinates me.”, “Fashion is one of my loves.”, “Dog person.” They are in `content/personal.ts` for Roshan to rewrite in their own voice; specifics (a favourite medium, places, a dog's name) are left out until Roshan supplies them.
64. **The punch card component stays** on the design sheet for the cinematic prologue in Phase 3, where a card can still fly off the chain; Quick View no longer uses it.

## 2026-12-28 · Phase 3: vertical slice (scroll engine, canvas, Scenes 0 and 1)

### Dependencies

65. **New runtime dependencies, pinned exactly and all published before 2026-12-14:** `three` 0.187.0, `@react-three/fiber` 9.8.2, `@react-three/drei` 10.7.9, `gsap` 3.15.1 (SplitText is in the free Standard licence), `@gsap/react` 2.1.2, `lenis` 1.3.30, `zustand` 5.1.0 and `detect-gpu` 5.0.70; dev: `@types/three` 0.187.0. `pnpm audit --prod` reports no vulnerabilities.
66. **Theatre.js is not installed.** The document allows a Catmull-Rom JSON fallback; each scene's camera is a short list of hand-authored keys in `camera.json`, and each beat between two keys is a straight move eased in and out, so the camera settles on every key. A centripetal Catmull-Rom spline was tried first, but because the camera stops at each key anyway, the spline only bent the path, and its overshoot dropped the grazing border macro below the cloth so the frame showed empty space. This keeps the Studio's AGPL licence question off the table and its runtime out of the bundle. If a later scene needs curve editing, Studio can be added as a development-only tool.
67. **No postprocessing yet.** The zari highlight comes from the shader's anisotropic term; bloom was not needed for Scenes 0 and 1. It will be reconsidered for the Paithani finale.
68. **detect-gpu's benchmark tables are self-hosted** at `/gpu-benchmarks`, copied from the package by a `predev`/`prebuild` script and gitignored, because the default fetches them from a CDN and the document bans third-party requests. The phone-number scan skips these JSON files, whose long digit runs are GPU scores.

### Modes and tiers

69. **The mode is decided before first paint** by an inline script in `<head>` (about 1 KB), so cinema and Quick View never flash into each other. Order: `?view=`, then the saved choice, then automatic. Automatic picks Quick View for reduced motion, Save-Data, `deviceMemory` of 2 or less, a cached low tier, or a software renderer (SwiftShader, llvmpipe and similar, found by one WebGL probe). `data-mode` is `quick` in the server HTML, so no-JS visitors and crawlers always get Quick View.
70. **GPU tier:** detect-gpu tier 0–1 is low, 3 on desktop is high, anything else is mid. The result is cached in `localStorage` so the next visit's pre-paint script can choose Quick View for low-tier devices at once. During a visit, drei's `PerformanceMonitor` first lowers the pixel ratio in 0.25 steps and then drops a tier. An automatic low tier switches to Quick View; a visitor who chose cinema on a low tier sees the fallback frames.
71. **Debug parameters `?tier=` and `?fps`.** `?tier=high|mid|low` forces a tier and turns off the automatic downgrade (otherwise software GL in CI would always fall back); `?fps` shows a small meter for real-device checks. Neither is linked from the site.
72. **The Skip the cinema control is a link before hydration and off the home page** (`/?view=quick`), and a button on the home page once hydrated that switches in place and keeps the visitor on the same scene.

### Scroll engine

73. **Lenis runs only on non-touch devices without reduced motion,** driven by GSAP's ticker; phones keep native scrolling, which is smoother there and keeps the address bar behaviour. `ScrollTrigger.config({ ignoreMobileResize: true })` stops refreshes when the mobile toolbar hides.
74. **Pin lengths:** prologue 150 vh desktop and 100 vh mobile; hero 250 vh desktop and 150 vh mobile. Scrub is 1 s on desktop and direct on touch. The scene table's totals stay inside the document's 1600/650 vh caps (a unit test checks).
75. **The scene module contract is adapted to React Three Fiber.** `SceneModule` (`src/scenes/types.ts`) holds id, pin lengths, ground colour, tiers and fallback frames; mount and unmount are the R3F component lifecycle, and progress flows through a mutable `canvasState` written once per frame rather than through props, so React never re-renders during scroll.
76. **The canvas damps scroll progress** with a time constant that matches `scrub: 1` on desktop (and is near-instant on touch), so the WebGL camera and the HTML timeline move together.
77. **Anchor links land on each scene's settled frame,** not the pin start, and move focus to the section, so the nav, skip link and progress thread never show a half-built scene.
78. **Under reduced motion there are no pins;** each scene's HTML timeline is set to its settled point, and the canvas renders on demand only when scrolling, showing the settled saree.
79. **The nav hides on scroll down and returns on scroll up,** on focus inside it, or with its menu open. The progress thread fills with scroll and marks the current section with `aria-current`.

### Scenes

80. **Scene 0 (loom) beats, building on item 59:** the ROSHAN card's holes fill with gold, the card chain advances, the cords turn gold, the loom scales toward the fell, the shuttle crosses and the woven gold floats reveal behind its weft, then the SVG hands over to the WebGL weave: warp threads above a rising fell, the tech floats woven in zari, and one gold thread pulled out towards the hero. This replaces the document's punch-card unravel.
81. **Scene 1 (hero):** the camera runs along the Kanchipuram border macro, cranes up and settles on the full saree body (lotus butis, an annapakshi butta, zari border with annapakshi row and temple teeth); then the cloth folds away into the next section. On portrait the saree is turned so the border runs down the right edge, and the large butta is left out because it sat under the text.
82. **The hero name is revealed by a clip sweep with a gold weft bar** crossing each line, rather than an SVG stroke draw: the name stays real text in the brand font, and SplitText's lines keep `aria-label` on the heading.
83. **The `zari-text` class moves from the heading to SplitText's lines** while the cinema runs, because `background-clip: text` on the heading paints its children's text and ignores their clips; it is restored on revert.
84. **A text-shade zone in the saree shader** darkens the cloth behind the HTML text (left on desktop, top on portrait), and body butis are dimmed to antique gold, so the name and copy keep contrast over the gold motifs.
85. **The saree's motif mask is painted to a canvas at runtime** from the existing motif geometry (192 px per unit on high, 128 on mid, mipmapped). No KTX2 textures are downloaded, so these scenes add nothing to the texture budget.
86. **Fallback frames are rendered from the real shaders** by `scripts/fallback-frames.ts` (Playwright, forced high tier) and encoded to AVIF at quality 50 with the `sharp` that Next.js already ships, so no new dependency. Four frames, 51–93 KB each. They are the low-tier and no-WebGL background in cinema.

### Tooling and risks

87. **The 3D chunk is 244.9 KB gzipped against a 250 KB budget.** R3F imports the whole `three` namespace, so tree-shaking cannot help much. Later scenes must add little code; if they push it over, the options are a narrower three build alias or moving drei helpers out. The budget script now checks this lazy chunk.
88. **ESLint's `react-hooks/immutability` rule is off for `src/canvas/` and `src/scenes/` only,** because R3F mutates uniforms and the camera inside `useFrame` by design.
89. **Real-device acceptance is pending.** The sandbox has no GPU and no phones; budgets were measured in headless Chromium (which starts in Quick View). The slice passes only once `/?view=cinema&fps` holds the performance budget on a real mid-range Android and an iPhone.
