'use strict';

/**
 * Organizes all Strapi 5 Media Library assets into clean top-level folders:
 *   - Board Members  (all 9 director portraits)
 *   - Blog & Media   (news / press release / blog visuals)
 *   - Icons & Logos  (brand logos & icons)
 *   - Other Images   (heroes, products, crops, R&D & section banners)
 *
 * Also cleans up old duplicate .jpg/.png records when a .webp replacement exists.
 * Run: node ./scripts/organize-media.js
 */

const { createStrapi } = require('@strapi/strapi');

const BOARD_MATCH = /hc-aggarwal|rajesh-aggarwal|sanskar-aggarwal|anil-kumar-goyal|praveen-gupta|anil-kumar-bhatia|supratim-bandyopadhyay|shyam-lal-bansal|veerabhadram/i;
const BLOG_MATCH = /^news-/i;
const LOGO_MATCH = /logo|icon|favicon/i;

function pickFolderName(fileName) {
  if (BOARD_MATCH.test(fileName)) return 'Board Members';
  if (BLOG_MATCH.test(fileName)) return 'Blog & Media';
  if (LOGO_MATCH.test(fileName)) return 'Icons & Logos';
  return 'Other Images';
}

async function getOrCreateFolder(strapi, name) {
  const existing = await strapi.query('plugin::upload.folder').findOne({
    where: { name, parent: null },
  });
  if (existing) return existing;

  const allFolders = await strapi.query('plugin::upload.folder').findMany({
    select: ['pathId'],
  });
  const nextPathId = allFolders.reduce((max, f) => Math.max(max, f.pathId || 0), 0) + 1;

  return await strapi.query('plugin::upload.folder').create({
    data: {
      name,
      pathId: nextPathId,
      path: `/${nextPathId}`,
      parent: null,
    },
  });
}

async function run() {
  const strapi = await createStrapi().load();

  try {
    const folderNames = ['Board Members', 'Blog & Media', 'Icons & Logos', 'Other Images'];
    const folders = {};
    for (const name of folderNames) {
      folders[name] = await getOrCreateFolder(strapi, name);
      console.log(`✓ Folder ready: "${name}" (id: ${folders[name].id}, path: ${folders[name].path})`);
    }

    const files = await strapi.query('plugin::upload.file').findMany({ limit: 500 });
    const webpBases = new Set(
      files
        .filter((f) => /\.webp$/i.test(f.name))
        .map((f) => f.name.replace(/\.webp$/i, '').toLowerCase())
    );

    const counts = {
      'Board Members': 0,
      'Blog & Media': 0,
      'Icons & Logos': 0,
      'Other Images': 0,
    };
    let removedOld = 0;

    for (const file of files) {
      const base = file.name.replace(/\.[^.]+$/, '').toLowerCase();
      const isOldRaster = /\.(jpe?g|png)$/i.test(file.name) && webpBases.has(base);

      if (isOldRaster) {
        await strapi.plugin('upload').service('upload').remove(file);
        removedOld++;
        continue;
      }

      const targetName = pickFolderName(file.name);
      const targetFolder = folders[targetName];

      await strapi.query('plugin::upload.file').update({
        where: { id: file.id },
        data: {
          folder: targetFolder.id,
          folderPath: targetFolder.path,
        },
      });
      counts[targetName]++;
    }

    console.log('\n📁 Strapi Media Library Organized:');
    for (const [k, v] of Object.entries(counts)) {
      console.log(`  - ${k}: ${v} files`);
    }
    console.log(`  - Removed old jpg/png duplicates: ${removedOld}`);
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
