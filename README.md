# Solaris Holidays

Frontend application for **Solaris Holidays**, built with React 18, React Router v6, Vite, Tailwind CSS v3, GSAP 3 (`ScrollTrigger` and `@gsap/react`), Lenis smooth scrolling, and `lucide-react`.

## Running locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Pages & Key Motion Features

- `/` — Homepage featuring:
  - Cinematic sun-and-wave logo-formation preloader on site open
  - 5-slide auto-rotating hero image carousel (3-second interval with per-slide overlay copy and scrub parallax)
  - 24-shard micro-broken Destinations mosaic that fuses into an interlocking grid on scroll
  - Interactive 3D-tilt Featured Guided Tours deck with quick-style filter pills and inertia drag
  - Overlapping Travel Styles scroll curtain
  - Interactive Solaris Horizon stage with custom Solaris logo mouse pointer and a scroll-reactive sun character (happy while scrolling/moving, sad when cursor pauses)
  - Threaded vertical route animation for Tailor-made planning
- `/tours` — Guided tours catalog with destination, style, duration, 3–5 star hotel tier preview, and ticket bundle filters
- `/tours/:slug` — Dedicated Trip Detail Page with sticky anchor sub-header (`Overview`, `Media`, `Itinerary`, `Includes`, `FAQs`, `Reviews`), interactive day-by-day itinerary, right-side live booking card with 3–5 star hotels, and include-tickets toggle
- `/destinations`, `/deals`, `/group-travel`, `/plan-a-trip`, `/about` — Content-rich subpages

## Editing content and assets

All copy, prices, tour metadata, day-by-day itineraries, FAQs, and media references live in `src/data/`. Local compressed `.webp` photography lives in `public/images/`.

## Currency support (`USD`, `EUR`, `GBP`, `NPR`)

Live currency conversion—including **NPR (Nepali Rupee)**—lives in `src/hooks/useCurrency.jsx` and updates all trip, hotel-tier, and ticket-bundle prices across every page.

## Placeholder items and TODOs

- **TODO (Logo)**: Replace `src/assets/solaris_logo.png` with a clean, transparent-background SVG mark to eliminate the faint baked-in watermark and fixed white backdrop requirement.
- **Placeholder figures**: The trust strip metrics in `src/data/site.js` and sample booking lookup (`SOL-2027-418`) are illustrative demo figures with no backend API connected.
