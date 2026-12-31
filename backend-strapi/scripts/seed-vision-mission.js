'use strict';

/**
 * Seeds the "Vision and Mission" page (/vision-and-mission) matching the exact
 * 4-section layout from the user's screenshot, and updates ABOUT US dropdown.
 * Safe & idempotent. Run from backend-strapi/: node ./scripts/seed-vision-mission.js
 */

const { createStrapi } = require('@strapi/strapi');

async function findMediaId(strapi, names) {
  for (const name of names) {
    const file = await strapi.query('plugin::upload.file').findOne({ where: { name } });
    if (file) return file.id;
  }
  return null;
}

async function run() {
  const strapi = await createStrapi().load();

  try {
    const heroId = await findMediaId(strapi, ['vision-hero.webp', 'hero-harvest.webp']);
    const visionCardId = await findMediaId(strapi, ['together-field.webp', 'sol-insecticides.webp']);
    const missionCardId = await findMediaId(strapi, ['farmer-expert.webp', 'crop-cotton.webp']);
    const splitPhotoId = await findMediaId(strapi, ['farmer-expert.webp', 'together-field.webp']);

    console.log('Media IDs:', { heroId, visionCardId, missionCardId, splitPhotoId });

    const payload = {
      title: 'Vision and Mission',
      slug: 'vision-and-mission',
      seo: {
        metaTitle: 'Vision and Mission — Growing Together | Insecticides (India) Limited',
        metaDescription:
          'Growing Together. Building a Sustainable Tomorrow. Discover our vision, mission, core values, and commitment to every farmer.',
        ...(heroId ? { ogImage: heroId } : {}),
      },
      sections: [
        {
          __component: 'sections.inner-hero-banner',
          sectionId: 'vision-hero',
          isVisible: true,
          badgeLabel: 'VISION AND MISSION',
          title: 'Growing Together.\nBuilding a Sustainable Tomorrow.',
          overlayStyle: 'agri-dark',
          ...(heroId ? { backgroundImage: { desktopImage: heroId, altText: 'Indian farmer in green paddy field' } } : {}),
          breadcrumbs: [
            { label: 'Home', url: '/', isVisible: true },
            { label: 'About Us', url: '/about', isVisible: true },
            { label: 'Vision and Mission', url: '/vision-and-mission', isVisible: true },
          ],
        },
        {
          __component: 'sections.purpose-split-cards',
          sectionId: 'purpose',
          isVisible: true,
          heading: 'Our Purpose. Our Promise.',
          subtitle:
            'Our commitment goes beyond crop protection. We strive to empower farmers, strengthen agriculture and create a sustainable future.',
          cards: [
            {
              title: 'A Future of Sustainable Agriculture',
              subtitle: 'OUR VISION',
              description: "To be every farmer's first choice for sustainable agriculture.",
              isVisible: true,
              ...(visionCardId ? { iconOrImage: visionCardId } : {}),
            },
            {
              title: 'Empowering Farmers. Enabling Growth.',
              subtitle: 'OUR MISSION',
              description:
                'Empower farmers with effective world-class products and services that are affordable and accessible.',
              isVisible: true,
              ...(missionCardId ? { iconOrImage: missionCardId } : {}),
            },
          ],
        },
        {
          __component: 'sections.values-grid',
          sectionId: 'values',
          isVisible: true,
          eyebrow: 'WHAT WE BELIEVE IN',
          heading: 'The Values That Move Us Forward',
          subtitle:
            'Our principles guide every decision, innovation and relationship as we work towards better agriculture.',
          items: [
            {
              title: 'Innovation',
              description: 'Driving agricultural progress through research and modern solutions.',
              isVisible: true,
            },
            {
              title: 'Sustainability',
              description: 'Encouraging responsible practices for a greener tomorrow.',
              isVisible: true,
            },
            {
              title: 'Farmer First',
              description: 'Keeping farmers at the heart of everything we do.',
              isVisible: true,
            },
            {
              title: 'Quality & Trust',
              description: 'Building lasting relationships through dependable solutions.',
              isVisible: true,
            },
          ],
        },
        {
          __component: 'sections.about-intro',
          sectionId: 'beyond-crop-protection',
          isVisible: true,
          tagline: 'BEYOND CROP PROTECTION',
          heading: 'Committed to Every Farmer.\nDedicated to Every Harvest.',
          description:
            'We believe stronger agriculture begins with empowered farmers. Through accessible solutions, agricultural innovation and sustainable practices, we aim to support farming communities and contribute to a more sustainable agricultural ecosystem.',
          ...(splitPhotoId
            ? { sideImage: { desktopImage: splitPhotoId, altText: 'Agronomist supporting farmer in green crop field' } }
            : {}),
          ctaButton: {
            label: 'EXPLORE OUR SOLUTIONS',
            url: '/insecticide',
            variant: 'primary',
            openInNewTab: false,
            isVisible: true,
          },
        },
      ],
    };

    const existing = await strapi.documents('api::page.page').findFirst({
      filters: { slug: 'vision-and-mission' },
    });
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
    console.log('✓ Page seeded & published: Vision and Mission (/vision-and-mission)');

    // Update Header Menu -> ABOUT US -> Vision & Mission link to /vision-and-mission
    const gs = await strapi.documents('api::global-setting.global-setting').findFirst({
      populate: { headerMenu: { populate: '*' } },
    });
    if (gs && Array.isArray(gs.headerMenu)) {
      const updatedMenu = gs.headerMenu.map((item) => {
        if (item.label !== 'ABOUT US') return item;
        const subLinks = (item.subLinks || []).map((s) =>
          s.label === 'Vision & Mission' ? { ...s, url: '/vision-and-mission' } : s
        );
        return { ...item, subLinks };
      });
      await strapi.documents('api::global-setting.global-setting').update({
        documentId: gs.documentId,
        data: { headerMenu: updatedMenu },
      });
      console.log('✓ Updated ABOUT US -> Vision & Mission URL to /vision-and-mission');
    }
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
