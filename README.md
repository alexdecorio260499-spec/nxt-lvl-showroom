# NXT LVL — Escape The Ordinary
## Brand Identity Showroom & Interactive Creative Platform

Interactive brand identity exploration, 10-concept website showroom, and 10-year anniversary Instagram campaigns for **NXT LVL** (Next Level — Mauritius).

---

## ⚡ Overview

**NXT LVL** is a multidisciplinary creative and experiences agency based in Mauritius, founded in 2014 by Ryan. This repository houses the complete interactive web showroom showcasing:

1. **10 Distinct Website Design Concepts**: Exploring different layout philosophies, typography systems, and interaction models—all unified by the core NXT LVL brand identity.
2. **Instagram Visual Identity & Grid Campaigns**:
   - **Baseline Grid**: 4 color-coded editorial pillars, constellation node graphs, circular photo bubbles, and stacked typography.
   - **Campaign 01 (The Roman X)**: 3×3 grid forming a bold, geometric Roman numeral X for the 10-year anniversary.
   - **Campaign 02 (The Living X)**: Fluid, organic, wavy ribbons inspired by the iconic arms of the NXT LVL logo figure.
3. **Interactive Showroom Controls**: Live concept switching, side-by-side comparisons, feedback voting, client journey selector, and high-resolution export tools.

---

## 🎨 Visual Identity & Brand System

- **Color Palette**:
  - Poppy Red: `#D1211E`
  - Cobalt Electric Blue: `#4076E6`
  - Obsidian Black: `#000000`
  - Crisp Architectural White: `#FFFFFF` / Soft White `#FAF9F6`
- **Core Graphic Motifs**:
  - Raised wavy arms (human silhouette)
  - Radiating spikes / crown of energy
  - Concentric eye / focal aperture
  - Intertwined wavy 'S' monogram
  - Constellation node graphs (Mycélium collective)
- **The 4 Brand Pillars**:
  - `01 THE ECOSYSTEM`: The Mycélium creative network (120+ artisans, technicians, selectors).
  - `02 THE TALENT`: Local roots, global vision; curating emerging and established selectors.
  - `03 THE EXPERIENCE`: Sensory architecture from Chamarel forest to lagoon catamarans.
  - `04 THE NEXT LEVEL WAY`: Four-phase methodology: Listen → Design → Refine → Elevate.
- **The 3 Client Journeys**:
  - `01 I WANT TO ORGANISE AN EVENT` (Full 360° turnkey production).
  - `02 I NEED A SERVICE` (Scenography, high-end sound, lighting, film, branding).
  - `03 I WANT TO OFFER MY SERVICES` (Creative roster & Mycélium application).

---

## 💻 Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Space Grotesk, Syne, Inter, JetBrains Mono
- **Rendering**: Fast client-side routing & interactive mode toggling

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm / pnpm / yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/alexdecorio260499-spec/nxt-lvl-showroom.git
cd nxt-lvl-showroom

# Install dependencies
npm install

# Start local development server
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Build for Production

```bash
npm run build
```

The production assets will be built into the `dist/` folder.

---

## 📂 Project Structure

```
nxt-lvl-showroom/
├── public/
│   ├── assets/
│   │   ├── brand/          # Vector motifs, mascots, badges, lockups
│   │   ├── photos/         # Festival & editorial event photography
│   │   └── social/         # Rendered Instagram grid assets (Living X & Roman X)
├── src/
│   ├── components/
│   │   ├── brand/          # Reusable brand motif components (Wavy arms, spikes, stamps)
│   │   ├── common/         # Bottom CTA, navigation, feedback modals
│   │   ├── concepts/       # 10 Website Concepts (Concept 01 to Concept 10)
│   │   ├── showroom/       # Overview hub, side-by-side comparative views
│   │   └── social/         # Instagram grid visualizers and comparison boards
│   ├── data/
│   │   ├── brandContent.js # Curated brand archive, timeline, pillars, services
│   │   └── concepts.js     # Metadata and specs for the 10 website directions
│   ├── App.jsx             # Main interactive application & routing
│   ├── main.jsx            # Application entrypoint
│   └── index.css           # Global typography & design tokens
├── index.html
├── package.json
└── vite.config.js
```

---

## 📜 License & Ownership

Designed and developed for **NXT LVL Ltd** (Mauritius). All rights reserved.
