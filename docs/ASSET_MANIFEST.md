# Asset manifest

Every photograph, vehicle and film is **illustrative**. None shows the Chennai workshop, its staff or a customer's car.

## Sources and rights

| Group | Source | Rights |
| --- | --- | --- |
| U | Unsplash, re-downloaded from `images.unsplash.com` at 3200 px (IDs below) | Unsplash Licence: free for commercial use. Photographer names not recorded. |
| A | Older stock photographs added in commit `129609e` | Probably Unsplash, but no photo ID recorded. **Verify before launch.** |
| B | https://autopulse.framer.website/ (see `public/images/studio/README.md`) | **No licence recorded.** Owner selected it as a visual direction. |
| C | https://forgeautomotive.co.uk/ (see `public/images/showcase/README.md`) | **No licence recorded.** Shows recognisable branded vehicles. |
| D | https://autowork.framer.website/ | **No licence recorded.** |
| E | https://garagesix.framer.ai/ (film and poster still) | **No licence recorded.** |

Groups B–E are template or third-party site media. Having them in the repository does not grant permission to publish them. Get permission or replace them before treating the site as cleared.

Unsplash IDs: `hero-workshop` = `photo-1486006920555-c77dcf18193c`, `engine-detail` = `photo-1486262715619-67b85e0b08d3`, `oil-service` = `photo-1487754180451-c456f719a1fc`, `engine-bay` = `photo-1625047509248-ec889cbff17f`, `garage-car` = `photo-1492144534655-ae79c964c9d7`.

## Files and delivery

Delivery columns: rendered CSS width → delivered pixel width and transfer size, measured in Chromium at 1440 px (DPR 2) and 390 px (DPR 3). The Next.js optimiser serves AVIF/WebP and never upscales.

| File (`public/images/`) | Master | Group | Crop | Placement | Desktop | Phone |
| --- | --- | --- | --- | --- | --- | --- |
| `studio/studio-background.jpg` | 2400×1341, 134 KB | B | cover, darkened in CSS | Home hero | 1440 → 2400w, 16 KB | 390 → 1280w, 6 KB |
| `studio/studio-car.png` | 2400×1341, 237 KB | B | contain, whole car | Home hero | 1224 → 2400w, 53 KB | 499 → 1920w, 39 KB |
| `studio/studio-shadow.png` | 2400×1341, 39 KB | B | contain | Home hero | 1224 → 2400w, 36 KB | 499 → 1920w, 2 KB |
| `showcase/forge-mercedes.webp` | 640×1267, 64 KB | C | none (transparent) | Vehicle stage | 303 → 640w, 21 KB | 122 → 640w, 21 KB |
| `showcase/forge-porsche.webp` | 708×1402, 141 KB | C | none (transparent) | Vehicle stage | 303 → 708w, 34 KB | 122 → 708w, 34 KB |
| `showcase/forge-defender.webp` | 640×1269, 74 KB | C | none (transparent) | Vehicle stage | 303 → 640w, 24 KB | 122 → 640w, 24 KB |
| `showcase/service-maintenance.webp` | 1536×1024, 252 KB | D | 4:3; 3:2 on service page | Card; maintenance support | 427 → 1024w, 22 KB | 350 → 1280w, 30 KB |
| `showcase/ac-service.webp` | 1672×941, 207 KB | D | 4:3, 3:2 | Card; AC hero | 737 → 1536w, 32 KB | 350 → 1280w, 25 KB |
| `showcase/ac-gauges.webp` | 660×495, 48 KB | D | crop of ac-service | AC support | 396 → 660w, 12 KB | 350 → 660w, 12 KB |
| `showcase/ac-cabin.webp` | 760×570, 59 KB | D | crop of ac-service | AC support | 396 → 760w, 15 KB | 350 → 760w, 15 KB |
| `showcase/parts-detail.webp` | 1536×1024, 287 KB | D | 4:3, 3:2 | Card; parts hero | 737 → 1536w, 56 KB | 350 → 1280w, 37 KB |
| `showcase/car-workshop.webp` | 1536×1024, 146 KB | D | left-of-centre 4:3 | Support (alignment, tyre) | 737 → 1536w, 26 KB | 350 → 1280w, 17 KB |
| `showcase/engine-detail.webp` | 2000×2000, 617 KB | D | 4:3 | Home chapter; parts support | 650 → 1280w, 82 KB | 350 → 1280w, 82 KB |
| `showcase/finish-detail.webp` | 2000×2500, 433 KB | D | tall crop | Home chapter | 427 → 1280w, 41 KB | 350 → 1280w, 41 KB |
| `showcase/workshop-poster.jpg` | 1920×1080, 217 KB | E | 16:9 | Film poster | 1320 → 1920w, 65 KB | 350 → 1280w, 38 KB |
| `photos/garage-car.jpg` | 3200×1890, 285 KB | U | 3:2 | About hero | up to 1536w | up to 1280w |
| `photos/oil-service.jpg` | 3200×2133, 720 KB | U | 3:2 | Maintenance hero | 737 → 1536w, 40 KB | 350 → 1280w, 31 KB |
| `photos/mechanical-repair.jpg` | 1800×1200, 151 KB | A | 4:3, 3:2 | Card; repairs hero | 737 → 1536w, 40 KB | 350 → 1280w, 31 KB |
| `photos/wheel-alignment.jpg` | 1800×1200, 121 KB | A | 4:3, 3:2 | Card; alignment hero; tyre support | 737 → 1536w, 28 KB | 350 → 1280w, 21 KB |
| `photos/tyre-care.jpg` | 1800×1200, 193 KB | A | 4:3, 3:2 | Card; tyre hero; alignment support | 737 → 1536w, 49 KB | 350 → 1280w, 38 KB |
| `photos/hero-workshop.jpg` | 3200×1864, 580 KB | U | 16:11 | Home chapter | 873 → 1800w, 43 KB | 350 → 1280w, 25 KB |
| `photos/engine-bay.jpg` | 3200×1800, 1526 KB | U | 4:3 | Maintenance support; About | 650 → 1280w, 58 KB | 350 → 1280w, 58 KB |
| `photos/engine-detail.jpg` | 3200×1800, 845 KB | U | 4:3 | Repairs support | 396 → 1024w, 26 KB | 350 → 1280w, 35 KB |
| `photos/mechanic-inspection.jpg` | 1800×1200, 164 KB | A | 4:3 | Repairs support | 396 → 1024w, 19 KB | 350 → 1280w, 27 KB |
| `photos/spare-parts.jpg` | 1800×1200, 257 KB | A | 4:3 | Parts support | 396 → 1024w, 42 KB | 350 → 1280w, 58 KB |
| `photos/service-area.jpg` | 1800×1200, 269 KB | A | 4:3 | About | 650 → 1280w, 63 KB | 350 → 1280w, 63 KB |

Film: `public/videos/workshop-film.mp4` (1280×720, 1.6 MB) and `workshop-film-mobile.mp4` (768×432, 0.6 MB), silent, downloaded only after Play. Group E.

## Quality gaps against the brief

| Asset | Target | Actual | Effect |
| --- | --- | --- | --- |
| Hero car | 3200–4000 px | 2400 px canvas, car about 1780 px wide; 256-colour PNG | Slightly soft on large high-DPI screens; possible banding. Single view, so no front/side/rear controls |
| Overhead cars | 2800–4000 px long edge | 1267–1402 px | Adequate up to the 600 px rendered height; not at 3× density on large screens. Colours differ (one red, two black) |
| Service photographs | 2000–3000 px | 1536–3200 px | Fine at current layout sizes, below target |
| Full-width workshop | 3000 px | 3200 px | Met |
| Car AC support | Separate subjects | Two crops of the AC hero | No second AC photograph |
| Brakes / suspension | Clear component | None | Repairs page shows engine and hands only |
| Alignment rig / balancer | Genuine equipment | None | Alignment page shows wheel and tyre only |
| Tread gauge / pressure check | Shown in use | None | Tyre page shows tread and wheels only |

The best fix is owner-supplied photographs of the Chennai workshop.
