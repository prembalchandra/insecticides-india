'use strict';

/**
 * Seeds the "Our Journey" page (/our-journey) with hero banner, 4 highlight
 * cards, interactive era-tabbed timeline (2001–2026), and updates ABOUT US menu.
 * Safe & idempotent. Run from backend-strapi/: node ./scripts/seed-our-journey.js
 */

const fs = require('fs');
const path = require('path');
const { createStrapi } = require('@strapi/strapi');

const HERO_PATH = path.resolve(
  __dirname,
  '../../frontend-nextjs/public/images/hero/journey-hero.webp'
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
  const filename = 'journey-hero.webp';
  const existing = await strapi.query('plugin::upload.file').findOne({ where: { name: filename } });
  if (existing) return existing;
  const stat = fs.statSync(HERO_PATH);
  const up = await strapi.plugin('upload').service('upload').upload({
    data: { fileInfo: { name: filename, alternativeText: 'Our Journey — Growing Through Innovation', caption: '' } },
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
      title: 'Our Journey',
      slug: 'our-journey',
      seo: {
        metaTitle: 'Our Journey — Growing Through Innovation | Insecticides (India) Limited',
        metaDescription:
          'Since commencing operations in 2001, discover every milestone that shaped Insecticides (India) Limited.',
        ogImage: heroFile.id,
      },
      sections: [
        {
          __component: 'sections.inner-hero-banner',
          sectionId: 'journey-hero',
          isVisible: true,
          badgeLabel: 'OUR JOURNEY',
          title: 'Growing Through Innovation.\nLeading Through Trust.',
          overlayStyle: 'boardroom',
          backgroundImage: { desktopImage: heroFile.id, altText: 'Our Journey forward vision' },
          breadcrumbs: [
            { label: 'Home', url: '/', isVisible: true },
            { label: 'About Us', url: '/about', isVisible: true },
            { label: 'Our Journey', url: '/our-journey', isVisible: true },
          ],
        },
        {
          __component: 'sections.journey-showcase',
          sectionId: 'growth-journey',
          isVisible: true,
          heading: 'A Journey Of Growth,\nInnovation And Excellence',
          subtitle:
            'Since commencing operations in 2001, Insecticides India Limited has continuously evolved to strengthen India’s agricultural ecosystem. From establishing manufacturing facilities and expanding our product portfolio to building international partnerships and advancing research, every milestone reflects our commitment to farmers and sustainable agricultural progress.',
          highlights: [
            { title: '2001', subtitle: 'Journey Began', description: 'Journey Began | Commencement of operations', isVisible: true },
            { title: '6', subtitle: 'Manufacturing Facilities', description: 'Manufacturing Facilities | Established manufacturing network', isVisible: true },
            { title: 'Global', subtitle: 'Collaborations', description: 'Collaborations | International technology partnerships', isVisible: true },
            { title: 'R&D', subtitle: 'Research & Innovation', description: 'Research & Innovation | Continuous product development', isVisible: true },
          ],
          timelineEyebrow: 'OUR GROWTH TIMELINE',
          timelineHeading: 'Every Milestone. A Step Forward.',
          timelineSubtitle:
            'Explore the defining moments that shaped IIL’s journey from a growing agricultural enterprise into an established crop protection company.',
          milestones: [
            // Era 1: 2001 – 2006
            { title: '2001 – 2006', subtitle: '2001', description: 'Commenced operations with the first manufacturing facility at Chopanki, Rajasthan.', isVisible: true },
            { title: '2001 – 2006', subtitle: '2002', description: 'Started commercial production at the Chopanki formulation plant.', isVisible: true },
            { title: '2001 – 2006', subtitle: '2003', description: 'Acquired 21 distinguished brands from Montari Industries.', isVisible: true },
            { title: '2001 – 2006', subtitle: '2004', description: 'Established the second manufacturing facility at Samba, Jammu & Kashmir.', isVisible: true },
            { title: '2001 – 2006', subtitle: '2005', description: 'Achieved ISO 9001 certification at Chopanki and established the first R&D unit.', isVisible: true },
            { title: '2001 – 2006', subtitle: '2006', description: 'Entered a technical partnership with AMVAC, USA, for Thimet.', isVisible: true },
            // Era 2: 2007 – 2011
            { title: '2007 – 2011', subtitle: '2007', description: 'Listed on BSE & NSE, scaling formulation capacity and national reach.', isVisible: true },
            { title: '2007 – 2011', subtitle: '2008', description: 'Expanded Tractor Brand portfolio across key agricultural states in India.', isVisible: true },
            { title: '2007 – 2011', subtitle: '2009', description: 'Launched backward integration projects for technical synthesis.', isVisible: true },
            { title: '2007 – 2011', subtitle: '2010', description: 'Established advanced quality assurance and testing laboratories.', isVisible: true },
            { title: '2007 – 2011', subtitle: '2011', description: 'Commissioned state-of-the-art technical synthesis plant at Dahej, Gujarat.', isVisible: true },
            // Era 3: 2012 – 2016
            { title: '2012 – 2016', subtitle: '2012', description: 'Formed strategic marketing collaboration with Nissan Chemical Corporation, Japan.', isVisible: true },
            { title: '2012 – 2016', subtitle: '2013', description: 'Set up OAT & IIL India Laboratories Pvt. Ltd. — dedicated R&D joint venture.', isVisible: true },
            { title: '2012 – 2016', subtitle: '2014', description: 'Partnered with Momentive Performance Materials for specialty agro solutions.', isVisible: true },
            { title: '2012 – 2016', subtitle: '2015', description: 'Expanded automated formulation lines across manufacturing plants.', isVisible: true },
            { title: '2012 – 2016', subtitle: '2016', description: 'Introduced new-generation Japanese technology crop protection solutions.', isVisible: true },
            // Era 4: 2017 – 2026
            { title: '2017 – 2026', subtitle: '2018', description: 'Received key patents strengthening proprietary crop protection innovation.', isVisible: true },
            { title: '2017 – 2026', subtitle: '2020', description: 'Scaled international exports reaching over 22 countries worldwide.', isVisible: true },
            { title: '2017 – 2026', subtitle: '2022', description: 'Launched next-generation biologicals and sustainable green chemistries.', isVisible: true },
            { title: '2017 – 2026', subtitle: '2025', description: 'Launched SPARCLE with Corteva Agriscience and Altair with Nissan Chemical.', isVisible: true },
            { title: '2017 – 2026', subtitle: '2026', description: 'Celebrating 25 years ("25 के हम साथ बढ़ते क़दम") empowering 7.5M+ farmers.', isVisible: true },
          ],
        },
      ],
    };

    const existing = await strapi.documents('api::page.page').findFirst({
      filters: { slug: 'our-journey' },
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
    console.log('✓ Page seeded & published: Our Journey (/our-journey)');

    // Update ABOUT US -> Our Journey URL to /our-journey
    const gs = await strapi.documents('api::global-setting.global-setting').findFirst({
      populate: { headerMenu: { populate: '*' } },
    });
    if (gs && Array.isArray(gs.headerMenu)) {
      const updatedMenu = gs.headerMenu.map((item) => {
        if (item.label !== 'ABOUT US') return item;
        const subLinks = (item.subLinks || []).map((s) =>
          /our journey/i.test(s.label || '') ? { ...s, url: '/our-journey' } : s
        );
        return { ...item, subLinks };
      });
      await strapi.documents('api::global-setting.global-setting').update({
        documentId: gs.documentId,
        data: { headerMenu: updatedMenu },
      });
      console.log('✓ Updated ABOUT US -> Our Journey URL to /our-journey');
    }
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
