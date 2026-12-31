'use strict';

/**
 * Seeds the "Collaboration and Tie-ups" page (/collaboration-tieups) matching
 * the exact screenshot design, and updates ABOUT US -> Collaboration & Tie ups.
 * Safe & idempotent. Run from backend-strapi/: node ./scripts/seed-collaboration-tieups.js
 */

const fs = require('fs');
const path = require('path');
const { createStrapi } = require('@strapi/strapi');

const HERO_PATH = path.resolve(
  __dirname,
  '../../frontend-nextjs/public/images/hero/collaboration-hero.webp'
);

async function getOrCreateFolder(strapi, name) {
  const existing = await strapi.query('plugin::upload.folder').findOne({ where: { name, parent: null } });
  if (existing) return existing;
  const all = await strapi.query('plugin::upload.folder').findMany({ select: ['pathId'] });
  const nextPathId = all.reduce((m, f) => Math.max(m, f.pathId || 0), 0) + 1;
  return await strapi.query('plugin::upload.folder').create({
    data: { name, pathId: nextPathId, path: `/${nextPathId}`, parent: null },
  });
}

async function uploadHero(strapi, folder) {
  const filename = 'collaboration-hero.webp';
  const existing = await strapi.query('plugin::upload.file').findOne({ where: { name: filename } });
  if (existing) return existing;
  const stat = fs.statSync(HERO_PATH);
  const up = await strapi.plugin('upload').service('upload').upload({
    data: { fileInfo: { name: filename, alternativeText: 'Together, We Cultivate Innovation — Business Partnership', caption: '' } },
    files: { filepath: HERO_PATH, originalFilename: filename, mimetype: 'image/webp', size: stat.size },
  });
  const file = Array.isArray(up) ? up[0] : up;
  await strapi.query('plugin::upload.file').update({
    where: { id: file.id },
    data: { folder: folder.id, folderPath: folder.path },
  });
  console.log(`  ↑ Uploaded ${filename} into "${folder.name}" (id: ${file.id})`);
  return file;
}

async function run() {
  const strapi = await createStrapi().load();

  try {
    const otherFolder = await getOrCreateFolder(strapi, 'Other Images');
    const heroFile = await uploadHero(strapi, otherFolder);

    const payload = {
      title: 'Collaboration and Tie-ups',
      slug: 'collaboration-tieups',
      seo: {
        metaTitle: 'Collaboration and Tie-ups — Together, We Cultivate Innovation | Insecticides (India) Limited',
        metaDescription:
          'Collaborations and tie-ups with globally renowned agrochemical brands bringing advanced, cost-effective crop protection to Indian farmers.',
        ogImage: heroFile.id,
      },
      sections: [
        {
          __component: 'sections.inner-hero-banner',
          sectionId: 'collab-hero',
          isVisible: true,
          badgeLabel: 'COLLABORATION AND TIE-UPS',
          title: 'Together, We Cultivate Innovation',
          overlayStyle: 'boardroom',
          backgroundImage: { desktopImage: heroFile.id, altText: 'Strategic global partnership handshake' },
          breadcrumbs: [
            { label: 'Home', url: '/', isVisible: true },
            { label: 'About Us', url: '/about', isVisible: true },
            { label: 'Collaboration and Tie-ups', url: '/collaboration-tieups', isVisible: true },
          ],
        },
        {
          __component: 'sections.collaborations-grid',
          sectionId: 'our-collaborations',
          isVisible: true,
          heading: 'Our Current Collaborations',
          subtitle:
            'Without the support of the ever-expanding green technology, it’s impossible to pursue a greener future where a sustainable development of agriculture is the lone direction to meet the rising needs of healthy, vital and safe food. For IIL, collaborations and tie ups with globally renowned agrochemical brands are the means to provide highly-efficient and cost-effective products to farmers.',
          items: [
            {
              title: '01. Nissan Chemical Corporation, Japan',
              subtitle: 'nissan',
              description:
                'Marketing tie-up for speciality products, bringing advanced agrochemical solutions to the Indian market.',
              isVisible: true,
            },
            {
              title: '02. OAT & IIL India Laboratories',
              subtitle: 'oat',
              description:
                'JV for OAT & IIL INDIA Laboratories Pvt. Ltd., a product invention R&D centre in India. Marketing Tie-up for speciality products.',
              isVisible: true,
            },
            {
              title: '03. Corteva Agriscience',
              subtitle: 'corteva',
              description:
                'Marketing Tie-up with Corteva Agriscience for speciality products.',
              isVisible: true,
            },
            {
              title: '04. Momentive Performance Materials',
              subtitle: 'momentive',
              description:
                'Marketing tie-up with Momentive Performance Materials for speciality products.',
              isVisible: true,
            },
          ],
        },
      ],
    };

    const existing = await strapi.documents('api::page.page').findFirst({
      filters: { slug: 'collaboration-tieups' },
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
    console.log('✓ Page seeded & published: Collaboration and Tie-ups (/collaboration-tieups)');

    // Update ABOUT US -> Collaboration & Tie ups link
    const gs = await strapi.documents('api::global-setting.global-setting').findFirst({
      populate: { headerMenu: { populate: '*' } },
    });
    if (gs && Array.isArray(gs.headerMenu)) {
      const updatedMenu = gs.headerMenu.map((item) => {
        if (item.label !== 'ABOUT US') return item;
        const subLinks = (item.subLinks || []).map((s) =>
          /collaboration/i.test(s.label || '') ? { ...s, url: '/collaboration-tieups' } : s
        );
        return { ...item, subLinks };
      });
      await strapi.documents('api::global-setting.global-setting').update({
        documentId: gs.documentId,
        data: { headerMenu: updatedMenu },
      });
      console.log('✓ Updated ABOUT US -> Collaboration & Tie ups URL to /collaboration-tieups');
    }
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
