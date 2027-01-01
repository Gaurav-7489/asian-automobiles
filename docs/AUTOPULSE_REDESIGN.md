# Asian Automobiles studio redesign

The homepage now opens with a responsive studio composition based on the selected AutoPulse reference. Oversized light Geist typography, the selected car image, aligned shadow, restrained entrance motion and real workshop information replace the previous text-only hero. Geist continues to use the repository's self-hosted font.

The service directory follows the hero and introductory actions. A public interactive service desk uses the six published entries in `lib/service-catalog.ts`. Visitors can select a service, read its actual description, open its page or start an enquiry with that service included in the existing contact URL. On phones, a labelled native select replaces the desktop service buttons. This is a public navigator; it does not introduce an account area or booking backend.

The existing business-facts and service-catalogue sources remain authoritative. Phone numbers, address, hours, service destinations and contact fallbacks are retained. Unverified WhatsApp, establishment-year and unpublished-service flags are unchanged. Existing lower-page details and inner-page functionality remain available.

## Implementation

- `components/immersive/immersive-hero.tsx`: server-rendered studio hero, local optimised image layers and contact facts.
- `components/immersive/service-desk.tsx`: small client boundary for selection and enquiry links.
- `components/editorial-home.tsx`: services moved earlier in the page; redundant contact strip removed from the homepage.
- `app/styles/autopulse.css`: responsive component styling, native anchor offsets and reduced-motion support.
- `app/styles/site.css`: opt-outs for the studio photographs and explicit typography variables to prevent the shared heading rules from compressing smaller hero text.
- `public/images/studio/README.md`: exact reference-asset sources.

The car uses small pointer-driven perspective and translation changes on fine-pointer devices, with a gentle zoom settling during the first part of a native scroll. The original image and aligned shadow stay together. Movement is scheduled only in response to events, pauses outside the viewport, and makes no React state updates per frame. Touch scrolling stays native. Reduced-motion users receive a static composition.

The scrolled navigation uses a compact translucent backdrop with blur and saturation, keeping the page visible underneath. The expanded phone menu retains an opaque background. Browsers without backdrop-filter support receive a readable solid fallback.

The six service cards now use the service-specific photographs already present in the repository. An intersection observer triggers a single masked image movement on entry; pointer hover adds a small image zoom. Card text stays in normal flow. Reduced motion disables both movements. The photographs illustrate the services and are not newly introduced claims about the actual workshop. The mobile call, booking and directions actions use the existing contact destinations.

## Local validation

The car-service page also includes an optional photographic hero and a five-scene service process. The image changes with the existing process selection, while the original instructions remain intact. On phones, compact process controls keep all five choices visible. Photographs load locally through the image optimiser; inactive process images are hidden from assistive technology. The image-led editorial direction references https://forgeautomotive.co.uk/ and uses the project's existing illustrative car and workshop photographs.

Run `npm run typecheck`, `npm run build` and `npm run test:smoke`. The Playwright suite includes reference-image loading, reduced motion, keyboard and phone service selection, contact routing, mobile menu operation, colour contrast, security headers and the existing eleven-page responsive matrix.

`package-lock.json` also restores missing optional platform dependency records required for a clean install. Existing locked package versions are unchanged; this change does not add an application dependency.
