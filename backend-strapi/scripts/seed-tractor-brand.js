'use strict';

/**
 * Seeds the "Tractor Brand" page (/tractor-brand) with hero banner, official
 * Tractor Brand IIL emblem, exact 3 paragraphs, and updates ABOUT US -> Tractor Brand.
 * Safe & idempotent. Run from backend-strapi/: node ./scripts/seed-tractor-brand.js
 */

const fs = require('fs');
const path = require('path');
const { createStrapi } = require('@strapi/strapi');

const IMG_ROOT = path.resolve(__dirname, '../../frontend-nextjs/public/images');

async function getOrCreateFolder(strapi, name) {
  const existing = await strapi.query('plugin::upload.folder').findOne({ where: { name, parent: null } });
  if (existing) return existing;
  const all = await strapi.query('plugin::upload.folder').findMany({ select: ['pathId'] });
  const nextPathId = all.reduce((m, f) => Math.max(m, f.pathId || 0), 0) + 1;
  return await strapi.query('plugin::upload.folder').create({
    data: { name, pathId: nextPathId, path: `/${nextPathId}`, parent: null },
  });
}

async function uploadToFolder(strapi, relPath, folder, altText) {
  const filename = path.basename(relPath);
  const existing = await strapi.query('plugin::upload.file').findOne({ where: { name: filename } });
  if (existing) return existing;
  const fullPath = path.join(IMG_ROOT, relPath);
  const stat = fs.statSync(fullPath);
  const up = await strapi.plugin('upload').service('upload').upload({
    data: { fileInfo: { name: filename, alternativeText: altText, caption: '' } },
    files: { filepath: fullPath, originalFilename: filename, mimetype: 'image/webp', size: stat.size },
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
    const iconsFolder = await getOrCreateFolder(strapi, 'Icons & Logos');

    const heroFile = await uploadToFolder(
      strapi,
      'hero/tractor-brand-hero.webp',
      otherFolder,
      'Tractor driving in agricultural field at sunset'
    );
    const emblemFile = await uploadToFolder(
      strapi,
      'tractor-brand-emblem.webp',
      iconsFolder,
      'Official Tractor Brand IIL Emblem'
    );

    const payload = {
      title: 'Tractor Brand',
      slug: 'tractor-brand',
      seo: {
        metaTitle: 'Tractor Brand — Driving Agriculture Towards A Better Tomorrow | Insecticides (India) Limited',
        metaDescription:
          'Advancing farming through new-age Tractor Brand crop protection solutions trusted by millions of farmers across India.',
        ogImage: heroFile.id,
      },
      sections: [
        {
          __component: 'sections.inner-hero-banner',
          sectionId: 'tractor-brand-hero',
          isVisible: true,
          badgeLabel: 'TRACTOR BRAND',
          title: 'Driving Agriculture\nTowards A Better Tomorrow',
          overlayStyle: 'agri-dark',
          backgroundImage: { desktopImage: heroFile.id, altText: 'Tractor in agricultural field' },
          breadcrumbs: [
            { label: 'Home', url: '/', isVisible: true },
            { label: 'About Us', url: '/about', isVisible: true },
            { label: 'Tractor Brand', url: '/tractor-brand', isVisible: true },
          ],
        },
        {
          __component: 'sections.brand-showcase-card',
          sectionId: 'tractor-brand-overview',
          isVisible: true,
          heading: 'Advancing Farming Through\nNew-Age Solutions',
          subtitle:
            'We believe the future of agriculture depends on adopting modern practices, embracing innovation and making smarter use of available resources.',
          emblemImage: emblemFile.id,
          bodyText: [
            'Hence, IIL is devoted to fortifying agriculture with highly productive and modern approach such as ‘Tractor Brand’ products.',
            'Our umbrella brand just like an agriculture tool, the tractor is the mark of dynamism and reliance in the agriculture sector. This brand is continuously adopting innovative measures to deliver excellent products and newer technologies.',
            'For us, bringing next-generation agricultural practices to increase yield and optimize usage of available resources, has been the mantra for the Tractor Brand. Hence, to make these transitions more comprehensive and user-friendly, Tractor Brand – the finest and favorite brand of farmers has refreshed its identity and product line. We hope to sustain the same affection and admiration from our farmer friends in the coming future for this umbrella brand.',
          ].join('\n\n'),
        },
      ],
    };

    const existing = await strapi.documents('api::page.page').findFirst({
      filters: { slug: 'tractor-brand' },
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
    console.log('✓ Page seeded & published: Tractor Brand (/tractor-brand)');

    // Update ABOUT US -> Tractor Brand URL to /tractor-brand
    const gs = await strapi.documents('api::global-setting.global-setting').findFirst({
      populate: { headerMenu: { populate: '*' } },
    });
    if (gs && Array.isArray(gs.headerMenu)) {
      const updatedMenu = gs.headerMenu.map((item) => {
        if (item.label !== 'ABOUT US') return item;
        const subLinks = (item.subLinks || []).map((s) =>
          /tractor brand/i.test(s.label || '') ? { ...s, url: '/tractor-brand' } : s
        );
        return { ...item, subLinks };
      });
      await strapi.documents('api::global-setting.global-setting').update({
        documentId: gs.documentId,
        data: { headerMenu: updatedMenu },
      });
      console.log('✓ Updated ABOUT US -> Tractor Brand URL to /tractor-brand');
    }
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
