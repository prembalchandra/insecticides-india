'use strict';

/**
 * Configures the 6 Solutions category pages in Strapi 5, tags Maharatna &
 * Focus Maharatna products, and updates the SOLUTIONS header dropdown to match
 * the exact menu structure requested by the user.
 * Safe & idempotent. Run from backend-strapi/: node ./scripts/seed-solutions-pages.js
 */

const { createStrapi } = require('@strapi/strapi');

const MAHARATNA_SLUGS = new Set([
  'spinoace',
  'granuvia',
  'sparcle',
  'victor-gold',
  'brahmos',
  'shinwa',
  'altair',
  'hachiman',
  'green-label',
  'sofia',
  'kayakalp',
  'lethal-gold',
]);

const FOCUS_MAHARATNA_SLUGS = new Set([
  'spinoace',
  'granuvia',
  'sparcle',
  'shinwa',
  'altair',
  'hachiman',
  'torry-super',
  'centran',
  'mycoraja-pro',
]);

const SOLUTION_PAGES = [
  {
    title: 'Insecticides',
    slug: 'insecticide',
    heading: 'Advanced Protection',
    subheading: 'Explore Tractor Brand insecticides delivering reliable control of chewing and sucking pests.',
    metaTitle: 'Insecticides — Advanced Protection | Insecticides (India) Limited',
    metaDescription: 'Browse Tractor Brand insecticides engineered for superior crop protection and yield security.',
  },
  {
    title: 'Herbicides',
    slug: 'herbicides',
    heading: 'Smart Weed Control',
    subheading: 'Selective pre-emergent and post-emergent herbicides tailored for Indian farming.',
    metaTitle: 'Herbicides — Smart Weed Control | Insecticides (India) Limited',
    metaDescription: 'Discover Tractor Brand herbicides for paddy, maize, and field crop weed management.',
  },
  {
    title: 'Fungicides',
    slug: 'fungicides',
    heading: 'Disease Defense',
    subheading: 'Preventive and curative fungicides protecting crop foliage and harvest quality.',
    metaTitle: 'Fungicides — Disease Defense | Insecticides (India) Limited',
    metaDescription: 'Trusted Tractor Brand fungicides safeguarding crops from fungal diseases.',
  },
  {
    title: 'Biologicals/PGR',
    slug: 'biologicals-pgr',
    heading: 'Sustainable Growth',
    subheading: 'Bio-enriched soil conditioners, mycorrhizal inputs, and plant growth regulators.',
    metaTitle: 'Biologicals & PGR — Sustainable Growth | Insecticides (India) Limited',
    metaDescription: 'Explore biological crop nutrition and plant growth regulators from Insecticides (India) Limited.',
  },
  {
    title: 'Maharatna Products',
    slug: 'maharatna-products',
    heading: 'Flagship Portfolio',
    subheading: 'Our flagship Maharatna crop protection brands trusted across India.',
    metaTitle: 'Maharatna Products — Flagship Portfolio | Insecticides (India) Limited',
    metaDescription: 'Explore flagship Maharatna brands from Insecticides (India) Limited.',
  },
  {
    title: 'Focus Maharatna',
    slug: 'focus-maharatna',
    heading: 'Innovation Leaders',
    subheading: 'Next-generation Focus Maharatna solutions driving modern agriculture.',
    metaTitle: 'Focus Maharatna — Innovation Leaders | Insecticides (India) Limited',
    metaDescription: 'Discover Focus Maharatna innovation-led products from Insecticides (India) Limited.',
  },
];

async function upsertPage(strapi, pg) {
  const payload = {
    title: pg.title,
    slug: pg.slug,
    seo: {
      metaTitle: pg.metaTitle,
      metaDescription: pg.metaDescription,
    },
    sections: [
      {
        __component: 'sections.product-showcase',
        sectionId: `${pg.slug}-catalog`,
        isVisible: true,
        heading: pg.heading,
        subheading: pg.subheading,
        layout: 'grid',
      },
    ],
  };

  const existing = await strapi.documents('api::page.page').findFirst({ filters: { slug: pg.slug } });
  if (existing) {
    await strapi.documents('api::page.page').update({
      documentId: existing.documentId,
      data: payload,
      status: 'published',
    });
  } else {
    await strapi.documents('api::page.page').create({
      data: payload,
      status: 'published',
    });
  }
  console.log(`  ✓ Page published: ${pg.title} (/${pg.slug})`);
}

async function run() {
  const strapi = await createStrapi().load();
  try {
    // 1. Tag Maharatna & Focus Maharatna flags on products
    const allProducts = await strapi.documents('api::product.product').findMany({
      status: 'published',
      limit: 100,
    });
    let mCount = 0;
    let fCount = 0;
    for (const p of allProducts) {
      const isMaharatna = MAHARATNA_SLUGS.has(p.slug);
      const isFocusMaharatna = FOCUS_MAHARATNA_SLUGS.has(p.slug);
      if (isMaharatna) mCount++;
      if (isFocusMaharatna) fCount++;
      await strapi.documents('api::product.product').update({
        documentId: p.documentId,
        data: { isMaharatna, isFocusMaharatna },
        status: 'published',
      });
    }
    console.log(`✓ Tagged ${mCount} Maharatna & ${fCount} Focus Maharatna products`);

    // 2. Seed all 6 Dynamic Zone Pages
    for (const pg of SOLUTION_PAGES) {
      await upsertPage(strapi, pg);
    }

    // 3. Update Global Setting -> headerMenu -> SOLUTIONS dropdown
    const gs = await strapi.documents('api::global-setting.global-setting').findFirst({
      populate: { headerMenu: { populate: '*' } },
    });
    if (gs && Array.isArray(gs.headerMenu)) {
      const updatedMenu = gs.headerMenu.map((item) => {
        if (item.label !== 'SOLUTIONS') return item;
        return {
          ...item,
          url: '/insecticide',
          subLinks: [
            { label: 'Insecticides', url: '/insecticide', isVisible: true },
            { label: 'Herbicides', url: '/herbicides', isVisible: true },
            { label: 'Fungicides', url: '/fungicides', isVisible: true },
            { label: 'Biologicals/PGR', url: '/biologicals-pgr', isVisible: true },
            { label: 'Maharatna Products', url: '/maharatna-products', isVisible: true },
            { label: 'Focus Maharatna', url: '/focus-maharatna', isVisible: true },
          ],
        };
      });
      await strapi.documents('api::global-setting.global-setting').update({
        documentId: gs.documentId,
        data: { headerMenu: updatedMenu },
      });
      console.log('✓ Updated Header Menu -> SOLUTIONS dropdown (6 exact links)');
    }
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
