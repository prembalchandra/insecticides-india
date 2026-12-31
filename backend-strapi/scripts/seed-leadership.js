'use strict';

/**
 * Seeds the "Our Leadership" page (/leadership) with hero banner + 2 executive
 * leaders (Mr. H.C. Aggarwal & Mr. Rajesh Aggarwal), fixes the minor name typo,
 * and sets the exact 7-item ABOUT US dropdown menu matching the user's screenshot.
 * Safe & idempotent. Run from backend-strapi/: node ./scripts/seed-leadership.js
 */

const fs = require('fs');
const path = require('path');
const { createStrapi } = require('@strapi/strapi');

const HERO_PATH = path.resolve(
  __dirname,
  '../../frontend-nextjs/public/images/hero/leadership-hero.webp'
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
  const filename = 'leadership-hero.webp';
  const existing = await strapi.query('plugin::upload.file').findOne({ where: { name: filename } });
  if (existing) return existing;
  const stat = fs.statSync(HERO_PATH);
  const up = await strapi.plugin('upload').service('upload').upload({
    data: { fileInfo: { name: filename, alternativeText: 'Our Leadership — The People Behind Our Purpose', caption: '' } },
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

    // Fix minor typo on Chairman name and align order
    const allMembers = await strapi.documents('api::board-member.board-member').findMany({
      status: 'published',
      limit: 50,
    });
    const chairman = allMembers.find((m) => /h\.?c\.?\s*aggarwal/i.test(m.name));
    const md = allMembers.find((m) => /rajesh\s*aggarwal/i.test(m.name));

    const memberIds = [];
    if (chairman) {
      await strapi.documents('api::board-member.board-member').update({
        documentId: chairman.documentId,
        data: { name: 'Mr. H.C. Aggarwal' },
        status: 'published',
      });
      memberIds.push(chairman.documentId);
      console.log('✓ Fixed Chairman name -> Mr. H.C. Aggarwal');
    }
    if (md) {
      memberIds.push(md.documentId);
    }

    const payload = {
      title: 'Our Leadership',
      slug: 'leadership',
      seo: {
        metaTitle: 'Our Leadership — The People Behind Our Purpose | Insecticides (India) Limited',
        metaDescription:
          'Meet the experienced leaders guiding Insecticides (India) Limited with strategic vision and responsible corporate governance.',
        ogImage: heroFile.id,
      },
      sections: [
        {
          __component: 'sections.inner-hero-banner',
          sectionId: 'leadership-hero',
          isVisible: true,
          badgeLabel: 'OUR LEADERSHIP',
          title: 'The People Behind Our Purpose',
          overlayStyle: 'boardroom',
          backgroundImage: { desktopImage: heroFile.id, altText: 'Executive skyline view' },
          breadcrumbs: [
            { label: 'Home', url: '/', isVisible: true },
            { label: 'About Us', url: '/about', isVisible: true },
            { label: 'Our Leadership', url: '/leadership', isVisible: true },
          ],
        },
        {
          __component: 'sections.board-directors-grid',
          sectionId: 'leadership-cards',
          isVisible: true,
          heading: 'A Vision That Inspires.\nA Future We Build Together.',
          subtitle:
            'A team of experienced leaders bringing together industry expertise, strategic vision, and a commitment to responsible corporate governance.',
          members: memberIds,
        },
      ],
    };

    const existing = await strapi.documents('api::page.page').findFirst({ filters: { slug: 'leadership' } });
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
    console.log('✓ Page seeded & published: Our Leadership (/leadership)');

    // Update Global Setting -> ABOUT US dropdown to exact 7-item order from screenshot
    const gs = await strapi.documents('api::global-setting.global-setting').findFirst({
      populate: { headerMenu: { populate: '*' } },
    });
    if (gs && Array.isArray(gs.headerMenu)) {
      const updatedMenu = gs.headerMenu.map((item) => {
        if (item.label !== 'ABOUT US') return item;
        return {
          ...item,
          subLinks: [
            { label: 'Vision and mission', url: '/vision-and-mission', isVisible: true },
            { label: 'Board Of Directors', url: '/about/board-of-directors', isVisible: true },
            { label: 'Leadership', url: '/leadership', isVisible: true },
            { label: 'Key Management', url: '/about/key-management', isVisible: true },
            { label: 'Our Journey', url: '/about#journey', isVisible: true },
            { label: 'Collaboration & Tie ups', url: '/#collaborations', isVisible: true },
            { label: 'Tractor Brand', url: '/products', isVisible: true },
          ],
        };
      });
      await strapi.documents('api::global-setting.global-setting').update({
        documentId: gs.documentId,
        data: { headerMenu: updatedMenu },
      });
      console.log('✓ Updated Header Menu -> ABOUT US dropdown (exact 7 items)');
    }
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
