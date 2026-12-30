# Insecticides (India) Limited — Full-Stack Web Application

Pixel-perfect, responsive, and Strapi 5-editable web application matching the **Insect-Icides-India** Figma design (`Homepage v2`, `About Us - Board of Directors` node `697-2597` + interactive `Mr. H.C. Aggarwal` bio modal, and `About Us - Vision and Mission`).

## Architecture

```text
insecticides-india/
├── backend-strapi/          # Strapi 5 Headless CMS (MySQL default; SQLite/Postgres optional)
│   ├── config/database.js   # MySQL/PostgreSQL/SQLite config
│   ├── scripts/seed.js      # Starter REST seed script
│   └── src/
│       ├── api/             # global-setting, page, board-member, product, crop-solution, blog, contact-submission
│       └── components/
│           ├── shared/      # seo, link, nav-item, social-link, footer-column, office-pin, stat-item, etc.
│           └── sections/    # 18 Dynamic Zone section schemas matching frontend 1:1
│
└── frontend-nextjs/         # Next.js App Router (JS .jsx, Standalone Vanilla CSS — NO Tailwind / NO CSS Modules)
    ├── public/images/       # Official director portraits, verified photography, wheat & India map SVGs
    └── src/
        ├── app/             # Home, About, Board of Directors, Products, Product Detail, Crop Solutions, R&D, Sustainability, Media, Contact
        ├── components/      # Header, Footer, Button, BrandLogos, AnimatedReveal, SectionRenderer
        ├── sections/        # 18 self-contained sections (<SectionName>/<SectionName>.jsx + .css)
        ├── data/            # Curated fallback seed data (auto-used when Strapi is offline)
        └── lib/             # strapi.js (ISR + media URL resolver), animations.js (GSAP ScrollTrigger + text reveal)
```

## Quick Start

### 1. Frontend (Next.js App Router)
```bash
cd insecticides-india/frontend-nextjs
cp .env.example .env.local
npm install
npm run dev
```
Open http://localhost:3000 (and specifically http://localhost:3000/about/board-of-directors for Figma node `697-2597`).

### 2. Backend (Strapi 5 + MySQL)
> **Note:** Strapi 5 officially supports Node.js **18 / 20 / 22 LTS**.

```bash
cd insecticides-india/backend-strapi
cp .env.example .env
# Update MySQL credentials (or set DATABASE_CLIENT=sqlite for quick local preview)
npm install
npm run develop
```
Strapi Admin runs at http://localhost:1337/admin. After creating an API token, run `STRAPI_API_TOKEN=<token> npm run seed` to load starter entries.

## Tech Stack
- **Frontend:** Next.js 15 (App Router, `.jsx`), Standalone Vanilla CSS
- **Animations:** GSAP (`ScrollTrigger` + custom GPU-accelerated word split reveal) & Framer Motion
- **Carousels:** Swiper.js (`HeroSlider`, `IIL at Glance`, `MediaNewsCarousel`, `TestimonialsCarousel`)
- **CMS:** Strapi 5 with MySQL default config and full Dynamic Zone editability
