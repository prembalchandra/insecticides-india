'use strict';

/**
 * Uploads all 10 standalone Impact in Numbers icon SVGs (+ world-map-dots.svg)
 * into Strapi Media Library -> "Icons & Logos" folder, and links every icon +
 * hoverImage directly to the Home page's Impact in Numbers section.
 */

const fs = require('fs');
const path = require('path');
const { createStrapi } = require('@strapi/strapi');

const ICONS_DIR = path.resolve(__dirname, '../../frontend-nextjs/public/images/icons');

async function getFolder(strapi, name) {
  let folder = await strapi.query('plugin::upload.folder').findOne({ where: { name, parent: null } });
  if (!folder) {
    const all = await strapi.query('plugin::upload.folder').findMany({ select: ['pathId'] });
    const nextPathId = all.reduce((m, f) => Math.max(m, f.pathId || 0), 0) + 1;
    folder = await strapi.query('plugin::upload.folder').create({
      data: { name, pathId: nextPathId, path: `/${nextPathId}`, parent: null },
    });
  }
  return folder;
}

async function uploadIcon(strapi, filename, folder, altText) {
  const existing = await strapi.query('plugin::upload.file').findOne({ where: { name: filename } });
  if (existing) {
    await strapi.query('plugin::upload.file').update({
      where: { id: existing.id },
      data: { folder: folder.id, folderPath: folder.path },
    });
    return existing;
  }

  const fullPath = path.join(ICONS_DIR, filename);
  const stat = fs.statSync(fullPath);
  const uploaded = await strapi.plugin('upload').service('upload').upload({
    data: { fileInfo: { name: filename, alternativeText: altText, caption: '' } },
    files: { filepath: fullPath, originalFilename: filename, mimetype: 'image/svg+xml', size: stat.size },
  });
  const file = Array.isArray(uploaded) ? uploaded[0] : uploaded;
  await strapi.query('plugin::upload.file').update({
    where: { id: file.id },
    data: { folder: folder.id, folderPath: folder.path },
  });
  console.log(`  ↑ Uploaded ${filename} into "${folder.name}" (id: ${file.id})`);
  return file;
}

async function getMediaId(strapi, name) {
  const f = await strapi.query('plugin::upload.file').findOne({ where: { name } });
  return f ? f.id : null;
}

async function run() {
  const strapi = await createStrapi().load();
  try {
    const iconsFolder = await getFolder(strapi, 'Icons & Logos');
    const iconFiles = [
      ['formulation.svg', 'Formulation Icon'],
      ['technical.svg', 'Technical Icon'],
      ['patents.svg', 'Patents Icon'],
      ['countries.svg', 'Country Reached Icon'],
      ['retailers.svg', 'Retailers Icon'],
      ['technical-plants.svg', 'Technical Plants Icon'],
      ['formulation-plants.svg', 'Formulation Plants Icon'],
      ['distributors.svg', 'Distributors Icon'],
      ['rd-centres.svg', 'State of the Art R&D Centres Icon'],
      ['farmers-reach.svg', 'Farmers Reach Icon'],
      ['world-map-dots.svg', 'World Map Dotted Watermark'],
    ];

    const iconIds = {};
    for (const [fn, alt] of iconFiles) {
      const f = await uploadIcon(strapi, fn, iconsFolder, alt);
      iconIds[fn] = f.id;
    }

    // Link all 10 icons + hoverImages directly to Home -> Impact in Numbers
    const home = await strapi.documents('api::page.page').findFirst({
      filters: { slug: 'home' },
      populate: { sections: { populate: '*' } },
    });

    if (home && Array.isArray(home.sections)) {
      const updatedSections = await Promise.all(
        home.sections.map(async (sec) => {
          if (sec.__component !== 'sections.stats-counter') return sec;
          return {
            ...sec,
            stats: [
              { number: '130', suffix: '+', label: 'Formulation', icon: iconIds['formulation.svg'], hoverImage: await getMediaId(strapi, 'glance-formulation.webp'), isVisible: true },
              { number: '20', suffix: '+', label: 'Technical', icon: iconIds['technical.svg'], hoverImage: await getMediaId(strapi, 'glance-research.webp'), isVisible: true },
              { number: '27', suffix: '', label: 'Patents', icon: iconIds['patents.svg'], hoverImage: await getMediaId(strapi, 'innovation-lab.webp'), isVisible: true },
              { number: '22', suffix: '+', label: 'Country Reached', icon: iconIds['countries.svg'], hoverImage: await getMediaId(strapi, 'news-conference.webp'), isVisible: true },
              { number: '70', suffix: 'K+', label: 'Retailers', icon: iconIds['retailers.svg'], hoverImage: await getMediaId(strapi, 'sol-insecticides.webp'), isVisible: true },
              { number: '2', suffix: '', label: 'Technical Plants', icon: iconIds['technical-plants.svg'], hoverImage: await getMediaId(strapi, 'glance-synthesis.webp'), isVisible: true },
              { number: '6', suffix: '', label: 'Formulation Plants', icon: iconIds['formulation-plants.svg'], hoverImage: await getMediaId(strapi, 'sol-herbicides.webp'), isVisible: true },
              { number: '8.5', suffix: 'K+', label: 'Distributors', icon: iconIds['distributors.svg'], hoverImage: await getMediaId(strapi, 'news-paddy.webp'), isVisible: true },
              { number: '4', suffix: '', label: 'State of the Art\nR&D Centres', icon: iconIds['rd-centres.svg'], hoverImage: await getMediaId(strapi, 'rd-hero.webp'), isVisible: true },
              { number: '7.5', suffix: 'M+', label: 'Farmers Reach', icon: iconIds['farmers-reach.svg'], hoverImage: await getMediaId(strapi, 'farmer-expert.webp'), isVisible: true },
            ],
          };
        })
      );

      await strapi.documents('api::page.page').update({
        documentId: home.documentId,
        data: { sections: updatedSections },
        status: 'published',
      });
      console.log('✓ Linked all 10 icon SVGs + hover images directly to Home -> Impact in Numbers!');
    }
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
