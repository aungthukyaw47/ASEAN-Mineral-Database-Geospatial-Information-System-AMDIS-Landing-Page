# AMDIS Landing Page

Professional gateway portal for the **ASEAN Mineral Database and Geospatial Information System (AMDIS)**.

This site introduces AMDIS, highlights ASEAN mineral cooperation, and links users to the main GIS application:

**https://geohazards-info.gsj.jp/amdis/index.php**

## Tech Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion
- Lucide React
- Leaflet (interactive ASEAN map)
- Recharts (statistics dashboards)

## Getting Started

```bash
cd amdis-landing
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/              # Layout, page, global styles
├── components/
│   ├── layout/       # Navbar, Footer, PageLoader
│   ├── map/          # Leaflet map (client-only)
│   ├── sections/     # All 10 landing sections
│   └── ui/           # Reusable UI primitives
├── data/             # Countries, features, chart data
└── lib/              # Constants and portal URL
```

## Design

- **Primary green:** `#0B5D3B`
- **Accent gold:** `#D4A017`
- Government / geological survey aesthetic with GIS dashboard styling

## Sections

1. Hero — animated background, portal CTA
2. About AMDIS — institutional overview
3. Interactive ASEAN Map — Leaflet with country popups
4. ASEAN Member Countries — flag cards
5. Key Features — 8 capability cards
6. Mineral Data Statistics — counters + charts
7. Governance & Partners — institutional framework
8. Investment & Development
9. Call to Action
10. Footer

## License

Demonstration landing page for AMDIS gateway purposes. ASEAN logos and flags are used from public CDN sources for illustrative purposes.
