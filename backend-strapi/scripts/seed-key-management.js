'use strict';

/**
 * Seeds the "Key Management" page (11 leaders + hero banner + Strapi Media Library folder + nav link).
 * 100% idempotent — safe to re-run without duplicates.
 * Run: node ./scripts/seed-key-management.js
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
  if (existing) {
    await strapi.query('plugin::upload.file').update({
      where: { id: existing.id },
      data: { folder: folder.id, folderPath: folder.path },
    });
    return existing;
  }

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

async function upsertDoc(strapi, uid, slugVal, data) {
  const existing = await strapi.documents(uid).findFirst({ filters: { slug: slugVal } });
  if (existing) {
    return await strapi.documents(uid).update({
      documentId: existing.documentId,
      data,
      status: 'published',
    });
  }
  return await strapi.documents(uid).create({ data, status: 'published' });
}

async function run() {
  const strapi = await createStrapi().load();

  try {
    const kmFolder = await getOrCreateFolder(strapi, 'Key Management');
    const otherFolder = await getOrCreateFolder(strapi, 'Other Images');

    const heroFile = await uploadToFolder(
      strapi,
      'hero/key-management-hero.webp',
      otherFolder,
      'Key Management Team — Behind Our Growth'
    );

    const leaders = [
      { name: 'Sandeep Aggarwal', slug: 'sandeep-aggarwal', role: 'CFO', file: 'key-management/sandeep-aggarwal.webp', order: 1 },
      { name: 'Sandeep Kumar', slug: 'sandeep-kumar', role: 'CCO & Company Secretary', file: 'key-management/sandeep-kumar.webp', order: 2 },
      { name: 'Dushyant Sood', slug: 'dushyant-sood', role: 'CMO', file: 'key-management/dushyant-sood.webp', order: 3 },
      { name: 'D K Ray', slug: 'd-k-ray', role: 'COO', file: 'key-management/d-k-ray.webp', order: 4 },
      { name: 'V K Garg', slug: 'v-k-garg', role: 'Vice President', file: 'key-management/v-k-garg.webp', order: 5 },
      { name: 'M. K. Singhal', slug: 'm-k-singhal', role: 'Vice President', file: 'key-management/m-k-singhal.webp', order: 6 },
      { name: 'Shrikant Satwe', slug: 'shrikant-satwe', role: 'Head - International Business', file: 'key-management/shrikant-satwe.webp', order: 7 },
      { name: 'Dr. Arun Kohli', slug: 'dr-arun-kohli', role: 'Vice President – Institutional Sales', file: 'key-management/dr-arun-kohli.webp', order: 8 },
      { name: 'Sanjeev Aggarwal', slug: 'sanjeev-aggarwal', role: 'Vice President – Operations & IT', file: 'key-management/sanjeev-aggarwal.webp', order: 9 },
      { name: 'Sunil Wason', slug: 'sunil-wason', role: 'Vice President – Procurement', file: 'key-management/sunil-wason.webp', order: 10 },
      { name: 'Dr. Mukesh Kumar', slug: 'dr-mukesh-kumar', role: 'AVP - R&D', file: 'key-management/dr-mukesh-kumar.webp', order: 11 },
    ];

    const memberIds = [];
    for (const leader of leaders) {
      const photoFile = await uploadToFolder(strapi, leader.file, kmFolder, `${leader.name} — ${leader.role}`);
      const doc = await upsertDoc(strapi, 'api::board-member.board-member', leader.slug, {
        name: leader.name,
        slug: leader.slug,
        role: leader.role,
        category: 'Key Management',
        order: leader.order,
        shortBio: `${leader.name} serves as ${leader.role} at Insecticides (India) Limited.`,
        fullBio: `${leader.name} serves as ${leader.role} at Insecticides (India) Limited, contributing strategic leadership and operational excellence across the organization.`,
        photo: photoFile.id,
      });
      memberIds.push(doc.documentId);
    }
    console.log(`✓ Seeded & published ${memberIds.length} Key Management leaders`);

    // Create/Update Key Management Dynamic Zone Page
    await upsertDoc(strapi, 'api::page.page', 'key-management', {
      title: 'Key Management',
      slug: 'key-management',
      seo: {
        metaTitle: 'Key Management — Behind Our Growth | Insecticides (India) Limited',
        metaDescription: 'Meet the strong leadership team behind Insecticides (India) Limited.',
        ogImage: heroFile.id,
      },
      sections: [
        {
          __component: 'sections.inner-hero-banner',
          sectionId: 'km-hero',
          isVisible: true,
          badgeLabel: 'KEY MANAGEMENT',
          title: 'Behind Our Growth',
          overlayStyle: 'boardroom',
          backgroundImage: { desktopImage: heroFile.id, altText: 'Key Management Team' },
          breadcrumbs: [
            { label: 'Home', url: '/', isVisible: true },
            { label: 'About Us', url: '/about', isVisible: true },
            { label: 'Key Management', url: '/about/key-management', isVisible: true },
          ],
        },
        {
          __component: 'sections.key-management-grid',
          sectionId: 'strong-leadership',
          isVisible: true,
          heading: 'Strong Leadership',
          members: memberIds,
        },
      ],
    });
    console.log('✓ Page seeded & published: Key Management (slug: key-management)');

    // Add Key Management link to Global Setting -> ABOUT US dropdown if missing
    const gs = await strapi.documents('api::global-setting.global-setting').findFirst({
      populate: { headerMenu: { populate: '*' } },
    });
    if (gs && Array.isArray(gs.headerMenu)) {
      const updatedMenu = gs.headerMenu.map((item) => {
        if (item.label !== 'ABOUT US') return item;
        const subLinks = item.subLinks || [];
        const hasKm = subLinks.some((s) => s.url === '/about/key-management');
        if (hasKm) return item;
        return {
          ...item,
          subLinks: [
            ...subLinks,
            { label: 'Key Management', url: '/about/key-management', isVisible: true },
          ],
        };
      });
      await strapi.documents('api::global-setting.global-setting').update({
        documentId: gs.documentId,
        data: { headerMenu: updatedMenu },
      });
      console.log('✓ Added "Key Management" to Header Menu -> ABOUT US');
    }
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
