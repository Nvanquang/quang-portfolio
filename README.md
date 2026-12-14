# Nguyen Van Quang · Systems in Motion

A one-page, statically exported engineering portfolio. The two case studies, toolkit, education record, and contact details are local content. Architecture Core is an exploded four-layer model with a matching SVG illustration.

## Run locally

Use Node.js 22 and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Next.js. Fonts and artwork are bundled in the repository, so builds work offline after dependency installation.

## Build and preview

```sh
npm run lint
npm run build
npm run typecheck
```

The production files are in `out/`. Serve that directory at the root of a static HTTP server. For example, with Python 3 installed:

```sh
python -m http.server 4317 --bind 127.0.0.1 --directory out
```

With PHP installed, the equivalent local preview command is `php -S 127.0.0.1:4317 -t out`.

## Cloudflare Pages

When the owner approves publication, configure a Cloudflare Pages static project with the repository root as the working directory, `npm run build` as the build command, and `out` as the output directory. Set Node.js to version 22. The export is self-contained and requires only static file hosting.

Set the build environment variable `SITE_URL` to the approved HTTPS origin for the public build. It enables the canonical URL, absolute Open Graph image URL, robots.txt, and sitemap.xml. An original 1200 × 630 sharing image is included in `public/portfolio-preview.png`.

## Content and artwork

- `src/data/portfolio.ts` contains the portfolio copy and project contributions from the supplied wireframe.
- `src/app/globals.css` defines the responsive layout, design tokens, component states, and reduced-motion styles.
- `src/app/fonts/` contains Latin WOFF2 files for Space Grotesk, Manrope, and IBM Plex Mono, with their SIL Open Font Licenses.
- `src/components/` contains the page sections, native disclosures, responsive navigation, and scoped GSAP/ScrollTrigger motion.
- `src/scene/core.ts` builds the Three.js model on eligible desktop devices. It redraws during assembly and interaction, pauses offscreen, and releases its GPU resources on teardown.
- `scripts/build-core-art.mjs` generates both the board textures and the static SVG from the same circuit patterns. Run `node scripts/build-core-art.mjs` after editing the artwork, then rebuild.

The exported HTML includes the full portfolio and inline case studies. Mobile and reduced-motion sessions use the SVG model. Desktop retains the SVG on WebGL failure. The page uses the existing React, Next.js, Tailwind, Lucide, GSAP, and Three.js packages.

## Browser checks

With the built export served at `http://127.0.0.1:4317`, run:

```sh
npx playwright install chromium
npm run test:browser
```

To use an installed Microsoft Edge instead, set `PLAYWRIGHT_CHANNEL=msedge`. Set `PORTFOLIO_URL` for a different local preview address. Set `SCREENSHOT_DIR` to capture desktop and mobile screenshots.

The script checks seven viewport sizes, keyboard navigation, both disclosures, mobile menu dismissal and focus, static rendering, WebGL, reduced motion, overflow, and WCAG A/AA rules using axe. It reports local LCP, layout shift, observed interaction timings, and compressed mobile JavaScript size. Field Core Web Vitals require representative visitor data after launch.

## Publication details

The supplied CV is represented by the wireframe. Education retains its expected-2026 wording. Reconfirm this status and project publication permissions before launch. The implementation uses conceptual project diagrams, links to the approved LMS website, and shows the approved contact details. Add CV download links when the owner supplies a PDF cleared for public distribution.

## Validation results

The local Edge run passed at 1440, 1280, 1024, 768, 640, 390, and 320 CSS pixels wide. Both case studies expanded by keyboard. The mobile menu closed on selection and Escape, and Escape restored focus. Desktop WebGL, disabled WebGL, reduced motion, and JavaScript-disabled checks passed. The desktop and mobile axe scans reported zero violations for the configured WCAG A/AA rules. ESLint, strict TypeScript, and the production export passed.

The motion pass added masked tagline lines, a visible signal through each project diagram, and pointer inspection of the four circuit boards. The board shader uses the existing artwork and draw calls. The renderer caches pointer bounds, adapts pixel density after sustained slow frames, and releases the scene when reduced motion is enabled.

Mobile JavaScript grew from 185,660 to 186,130 gzip bytes. Mobile used the SVG model. The pass used the installed dependencies.

Run `node scripts/measure.mjs` against the same preview for an isolated timing sample. Set `THROTTLE_MOBILE=1` to apply 4× CPU slowdown, 80 ms network latency, and 10 Mbps download throughput at 390px.

| Isolated local sample | LCP before → after | Layout shift before → after | Longest sampled interaction before → after |
| --- | ---: | ---: | ---: |
| Mobile, throttled, SVG | 0.976 → 1.104 s | 0.0001 → 0.0001 | 88 → 88 ms |
| Desktop, WebGL | 0.208 → 0.228 s | 0 → 0 | 64 → 56 ms |

The combined functional and accessibility run observed interactions up to 160 ms on mobile and 728 ms on desktop. That run also exercises repeated GPU teardown and reinitialization in software-rendered Edge. A separate lifecycle check observed zero WebGL draws while idle and offscreen, and a stable window scroll-listener count after four reduced-motion cycles. These single-machine samples cannot establish production p75 LCP, INP, or CLS.
