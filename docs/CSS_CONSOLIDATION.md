# CSS consolidation: status and measurement

## What was measured

Chromium CSS coverage across all 11 live routes at 1440 × 900 with reduced motion,
scrolling each page top to bottom. Measured with `page.coverage.startCSSCoverage()`.

| Stylesheet (bundled) | Size | Used on busiest route | Share used |
| --- | --- | --- | --- |
| `828cca69d1117629.css` (all 13 `app/styles/*.css` files) | 237,928 bytes | 75,980 bytes | 32% |

The 13 legacy files are bundled into one stylesheet by Next.js. Their names are listed in
`app/styles/index.css`.

## Why nothing was deleted yet

- The measurement is desktop only. Mobile rules, the expanded menu, accordion open states
  and hover states are not counted, so "unused" here does not mean unused.
- Coverage is per route. A rule unused on one route can be needed on another, so deletion
  needs the union across all routes.
- A rule removed from a legacy file can silently change a page's look, and the smoke suite
  checks behaviour rather than appearance.

## Safe next steps

1. Repeat the coverage run at 390 × 844 and 1024 × 768, with the mobile menu open, one FAQ
   item open, and a service-card hover. Store the union of used ranges per file.
2. Capture full-page screenshots of every route before any change, as the visual baseline.
3. Remove only rules that are unused in the union and whose selectors are not built from
   dynamic class names. Check dynamic classes in `components/` before deleting anything.
4. After each file is reduced, re-run the screenshot diff and the smoke suite. Accept
   differences only when they are intended.
5. Merge what remains into `redesign.css` by component, and delete the emptied legacy files.

The first measurement above is the starting point. Expect a large reduction once the union
across viewports and states is known, but do not commit to a size target before step 1.

## Step 1 result: union across desktop and mobile

Coverage union across all 11 routes at 1440 × 900 and 390 × 844, with the mobile menu
opened, the first FAQ item expanded and a service card hovered:

| Measure | Bytes |
| --- | --- |
| Bundled stylesheet | 237,928 |
| Used in at least one run | 185,932 (78%) |
| Never used in any run | about 52,000 (22%) |

The 22% is an upper bound on what dead-code removal could save. It excludes rules whose
selectors may be built from dynamic class names, and it does not account for duplicate
overrides, which coverage cannot see. The larger cost is the layering: many files restate
the same component rules at different breakpoints. Consolidating that is a restyle, not a
deletion, so it needs the visual baselines before any change.

## Step 2: visual baselines

Full-page screenshots of all 11 routes at 1440 × 900 and 390 × 844 were taken before any
CSS change. They are kept outside the repository, in the session scratchpad, because of
their size. Any later CSS change should be diffed against them and differences accepted
only when intended.
