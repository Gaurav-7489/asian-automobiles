# Asian Automobiles

Car service website for Asian Automobiles, Anna Nagar West Extension, Chennai.

Pages: Home, About, Services, five service pages, Spare Parts, Contact, Privacy Policy. Business facts live in `lib/business-facts.ts`; open questions are in `docs/OWNER_CHECKLIST.md`; image sources and gaps are in `docs/ASSET_MANIFEST.md`.

## Design

Graphite `#0B0D0F`, warm white `#F3F2EE`, grey `#A7ADB2`, metal accent `#C2A987`, self-hosted Geist. One stylesheet: `app/styles/index.css`. Motion is additive: pages are complete without JavaScript or with reduced motion.

## Architecture

```text
app/[...slug]/page.tsx   inner pages
components/home/         hero, three-vehicle stage, film
components/              header, footer, service grid, figures, visit block
lib/service-catalog.ts   the six services
lib/service-content.ts   service page copy and photographs
tests/e2e/               Playwright: routes, facts, interactions, axe, security
```

## Verification

```sh
npm ci
npm run typecheck
npm run build
npx playwright install chromium
npm run test:smoke
npm audit --omit=dev
```

Playwright starts the production server automatically. Set `PLAYWRIGHT_BASE_URL`
to test an existing server, or `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an
existing Chromium binary. Tests cover every route at 320–1440 px, image decoding,
the Chennai facts, redirects, keyboard navigation, reduced motion, no-JavaScript
rendering, accessibility (axe), security headers, CSP and the image optimiser policy.
