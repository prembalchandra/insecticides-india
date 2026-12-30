# Strapi 5 Headless CMS — API Integration Guide

## 1. Switching Database to MySQL 8+
Open `backend-strapi/.env` and update:
```env
DATABASE_CLIENT=mysql
DATABASE_HOST=127.0.0.1
DATABASE_PORT=3306
DATABASE_NAME=insecticides_india
DATABASE_USERNAME=root
DATABASE_PASSWORD=your_mysql_password
DATABASE_SSL=false
```
*(Local preview currently uses `DATABASE_CLIENT=sqlite` because no local MySQL server is running on this machine.)*

## 2. Deep-Populated API Endpoints (Public Role Pre-Configured)
Our custom middleware (`src/middlewares/deep-populate.js`) automatically resolves nested components, Dynamic Zone sections, media objects, and relations whenever `populate=*` (or default GET) is called:

| Endpoint | Access | Purpose |
|---|---|---|
| `GET /api/global-setting?populate=*` | Public (`find`) | Site logo, header menu (`subLinks`), header CTA, footer columns, socials, contact info, default SEO |
| `GET /api/pages?filters[slug][$eq]=home&populate=*` | Public (`find`, `findOne`) | Dynamic Zone page builder with `isVisible`, `sectionId`, `backgroundColor`, `backgroundImage` |
| `GET /api/products?populate=*` | Public (`find`, `findOne`) | Full product catalog with category, crops, pack sizes, brochure PDF, media |
| `GET /api/product-categories?sort=displayOrder:asc&populate=*` | Public (`find`, `findOne`) | Categories (`Insecticides`, `Herbicides`, `Fungicides`, `Biologicals`, `PGR`) |
| `GET /api/crop-solutions?populate=*` | Public (`find`, `findOne`) | Crop advisory & recommended product relations |
| `GET /api/blog-and-medias?populate=*` | Public (`find`, `findOne`) | News, Events, Press Releases, Blogs |
| `GET /api/board-members?sort=order:asc&populate=*` | Public (`find`, `findOne`) | Board of Directors portraits, bios, committees |
| `POST /api/contact-submissions` | Public (`create` only) | Enquiry form submissions (admin-read only) |

## 3. Fetching Pages by `slug` & Filtering `isVisible === true` in Next.js
```jsx
// src/app/[slug]/page.jsx (or page.jsx)
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export async function getPageBySlug(slug) {
  const res = await fetch(
    `${STRAPI_URL}/api/pages?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`,
    { next: { revalidate: 60 } }
  );
  const json = await res.json();
  const page = json?.data?.[0];
  if (!page) return null;

  // Strictly hide sections where admin toggled isVisible = false
  return {
    ...page,
    sections: (page.sections || []).filter((sec) => sec.isVisible !== false),
  };
}

// Resolve Strapi Media Library URL
export function getMediaUrl(media) {
  const url = media?.desktopImage?.url || media?.url;
  if (!url) return '';
  return url.startsWith('http') ? url : `${STRAPI_URL}${url}`;
}
```

## 4. Full Admin Controls
Inside **Strapi Admin (`http://localhost:1337/admin`)**:
- **Add / Edit / Delete** any page, product, category, crop solution, news item, director, menu link, or footer column.
- **Reorder** sections simply by dragging blocks inside `Page -> sections` Dynamic Zone.
- **Hide without deleting** by toggling `isVisible = false` on any section, nav item, sub-link, button, card, slide, or stat item.
