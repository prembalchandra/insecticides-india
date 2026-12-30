'use strict';

/**
 * Full Idempotent Seeder for Insecticides (India) Limited — Strapi 5
 * Uploads ALL real images into Strapi Media Library and populates:
 *   - Global Setting (with logo, headerMenu, utilityLinks, footer, socials, contactInfo, pins)
 *   - ALL 9 Board Members (with real portrait photos)
 *   - ALL 5 Product Categories (with banner images)
 *   - ALL 8 Products (with images, specs, pack sizes, features, category relations)
 *   - ALL 6 Crop Solutions (with images, pests, recommendedProducts relations)
 *   - ALL 4 Blog & Media entries (Press Releases, Event, Blog with thumbnails/banners)
 *   - ALL 9 Figma Pages (every Dynamic Zone section populated with real images + isVisible)
 *
 * Preserves existing Strapi Admin user login!
 * Run: node ./scripts/seed-all.js
 */

const fs = require('fs');
const path = require('path');
const { createStrapi } = require('@strapi/strapi');

const IMAGES_ROOT = path.resolve(__dirname, '../../frontend-nextjs/public/images');

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.svg') return 'image/svg+xml';
  return 'image/jpeg';
}

async function uploadOrGetMedia(strapi, relPath, altText = '') {
  const fullPath = path.join(IMAGES_ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    console.warn(`  ! Missing local file: ${relPath}`);
    return null;
  }

  const filename = path.basename(relPath);
  const existing = await strapi.query('plugin::upload.file').findOne({
    where: { name: filename },
  });
  if (existing) {
    return existing;
  }

  const stat = fs.statSync(fullPath);
  const uploaded = await strapi.plugin('upload').service('upload').upload({
    data: {
      fileInfo: {
        name: filename,
        alternativeText: altText || filename.replace(/\.[^.]+$/, ''),
        caption: altText || '',
      },
    },
    files: {
      filepath: fullPath,
      originalFilename: filename,
      mimetype: getMimeType(fullPath),
      size: stat.size,
    },
  });

  const file = Array.isArray(uploaded) ? uploaded[0] : uploaded;
  console.log(`  ↑ Uploaded ${filename} (id: ${file?.id})`);
  return file;
}

async function upsertDoc(strapi, uid, slugField, slugVal, data, publish = true) {
  const existing = await strapi.documents(uid).findFirst({
    filters: { [slugField]: slugVal },
  });

  if (existing) {
    const res = await strapi.documents(uid).update({
      documentId: existing.documentId,
      data,
      status: publish ? 'published' : 'draft',
    });
    if (!publish) {
      await strapi.documents(uid).unpublish({ documentId: existing.documentId }).catch(() => {});
    }
    return res;
  }
  return await strapi.documents(uid).create({
    data,
    status: publish ? 'published' : 'draft',
  });
}

async function run() {
  console.log('Booting Strapi 5 for full seeding...');
  const strapi = await createStrapi({ appDir: path.resolve(__dirname, '..') }).load();

  try {
    // 1. Upload ALL media assets into Strapi Media Library
    console.log('\n[1/7] Uploading images to Strapi Media Library...');
    const mediaPaths = {
      logo: ['iil-logo.webp', 'Insecticides (India) Limited Logo'],
      // Heroes
      boardroomHero: ['hero/boardroom-hero.webp', 'Board of Directors Glass Boardroom'],
      homeFarmerHero: ['hero/home-farmer-hero.webp', 'Golden Wheat Field Farmer Sunrise'],
      visionHero: ['hero/vision-hero.webp', 'Sustainable Agriculture Crops Field'],
      productsHero: ['hero/products-hero.webp', 'Tractor Brand Crop Protection Field'],
      rdHero: ['hero/rd-hero.webp', 'Agricultural Research Laboratory'],
      sustainabilityHero: ['hero/sustainability-hero.webp', 'Sustainable Organic Farming'],
      // Sections
      innovationLab: ['sections/innovation-lab.webp', 'R&D Scientist Laboratory'],
      togetherField: ['sections/together-field.webp', 'Lush Green Seedlings Crop Rows'],
      solInsecticides: ['sections/sol-insecticides.webp', 'Insecticides Crop Protection'],
      solHerbicides: ['sections/sol-herbicides.webp', 'Herbicides Weed Control'],
      solFungicides: ['sections/sol-fungicides.webp', 'Fungicides Healthy Foliage'],
      solBiologicals: ['sections/sol-biologicals.webp', 'Biologicals Organic Nutrition'],
      glanceSynthesis: ['sections/glance-synthesis.webp', 'Technical Synthesis Plant'],
      glanceResearch: ['sections/glance-research.webp', 'Research & Discovery Lab'],
      glanceFormulation: ['sections/glance-formulation.webp', 'Formulation Manufacturing'],
      ctaGreenField: ['sections/cta-green-field.webp', 'Green Agricultural Field Banner'],
      newsPaddy: ['sections/news-paddy.webp', 'Golden Harvest Paddy Field Partnership'],
      newsConference: ['sections/news-conference.webp', 'Corporate Product Launch Event'],
      newsCommunity: ['sections/news-community.webp', 'Farmer Awareness Community Drive'],
      farmerExpert: ['sections/farmer-expert.webp', 'Agronomist Assisting Farmer'],
      cropWheat: ['sections/crop-wheat.webp', 'Golden Wheat Crop'],
      cropCotton: ['sections/crop-cotton.webp', 'Healthy Cotton Crop'],
      // Directors (ALL 9 official portraits)
      hcAggarwal: ['directors/hc-aggarwal.webp', 'Mr. H.C. Aggarwal - Chairman'],
      rajeshAggarwal: ['directors/rajesh-aggarwal.webp', 'Mr. Rajesh Aggarwal - Managing Director'],
      sanskarAggarwal: ['directors/sanskar-aggarwal.webp', 'Mr. Sanskar Aggarwal - Whole Time Director'],
      anilGoyal: ['directors/anil-kumar-goyal.webp', 'Mr. Anil Kumar Goyal - Whole Time Director'],
      praveenGupta: ['directors/praveen-gupta.webp', 'Mrs. Praveen Gupta - Independent Women Director'],
      anilBhatia: ['directors/anil-kumar-bhatia.webp', 'Mr. Anil Kumar Bhatia - Lead Independent Director'],
      supratim: ['directors/supratim-bandyopadhyay.webp', 'Mr. Supratim Bandyopadhyay - Independent Director'],
      shyamBansal: ['directors/shyam-lal-bansal.webp', 'Mr. Shyam Lal Bansal - Independent Director'],
      veerabhadram: ['directors/veerabhadram-garimella.webp', 'Mr. Veerabhadram Garimella - Independent Director'],
    };

    const m = {};
    for (const [key, [relPath, alt]] of Object.entries(mediaPaths)) {
      const uploaded = await uploadOrGetMedia(strapi, relPath, alt);
      m[key] = uploaded ? uploaded.id : null;
    }

    // 2. Global Setting (with real logo + full 7-item Figma header menu)
    console.log('\n[2/7] Seeding Global Setting...');
    const existingGlobal = await strapi.documents('api::global-setting.global-setting').findFirst();
    const globalData = {
      siteName: 'Insecticides (India) Limited',
      logo: m.logo,
      logoFooter: m.logo,
      favicon: m.logo,
      headerMenu: [
        {
          label: 'ABOUT US',
          url: '/about',
          isVisible: true,
          subLinks: [
            { label: 'Vision & Mission', url: '/about', isVisible: true },
            { label: 'Board of Directors', url: '/about/board-of-directors', isVisible: true },
            { label: 'Our Journey', url: '/about#journey', isVisible: true },
            { label: 'Tractor Brand', url: '/products', isVisible: true },
            { label: 'Collaborations & Tie-ups', url: '/#collaborations', isVisible: true },
          ],
        },
        {
          label: 'OUR BUSINESS',
          url: '/products',
          isVisible: true,
          subLinks: [
            { label: 'Domestic Business', url: '/products', isVisible: true },
            { label: 'International Business', url: '/about#journey', isVisible: true },
          ],
        },
        {
          label: 'SOLUTIONS',
          url: '/crop-solutions',
          isVisible: true,
          subLinks: [
            { label: 'All Products', url: '/products', isVisible: true },
            { label: 'Crop Solutions', url: '/crop-solutions', isVisible: true },
            { label: 'Insecticides', url: '/products?category=Insecticides', isVisible: true },
            { label: 'Herbicides', url: '/products?category=Herbicides', isVisible: true },
            { label: 'Fungicides', url: '/products?category=Fungicides', isVisible: true },
            { label: 'Biologicals / PGR', url: '/products?category=Biologicals', isVisible: true },
          ],
        },
        {
          label: 'R&D',
          url: '/r-and-d',
          isVisible: true,
          subLinks: [
            { label: 'Innovation Overview', url: '/r-and-d', isVisible: true },
            { label: 'OAT & IIL R&D Centre', url: '/r-and-d#oat-centre', isVisible: true },
          ],
        },
        { label: 'MANUFACTURING', url: '/r-and-d#manufacturing', isVisible: true, subLinks: [] },
        {
          label: 'CARE FOR COMMUNITY',
          url: '/sustainability',
          isVisible: true,
          subLinks: [
            { label: 'Sustainability Overview', url: '/sustainability', isVisible: true },
            { label: 'Sustainability Report FY25', url: '/sustainability#report', isVisible: true },
          ],
        },
        {
          label: "INVESTOR'S DESK",
          url: '/about/board-of-directors',
          isVisible: true,
          subLinks: [
            { label: 'Board of Directors', url: '/about/board-of-directors', isVisible: true },
            { label: 'Press Releases & Media', url: '/media', isVisible: true },
          ],
        },
      ],
      utilityLinks: [
        { label: 'ANNUAL REPORT FY25', url: '/about#reports', isVisible: true },
        { label: 'DOWNLOAD APP', url: '/contact#app', isVisible: true },
        { label: 'SUSTAINABILITY REPORT FY 2025', url: '/sustainability#report', isVisible: true },
        { label: 'CONTACT', url: '/contact', isVisible: true },
      ],
      headerCta: {
        label: 'CAREER',
        url: '/contact?inquiry=Careers',
        variant: 'primary',
        openInNewTab: false,
        isVisible: true,
      },
      footerDescription:
        'Innovating crop protection with science-driven agricultural solutions for healthier crops and sustainable farming.',
      footerColumns: [
        {
          heading: 'ABOUT US',
          isVisible: true,
          links: [
            { label: 'Brand IIL', url: '/about', isVisible: true },
            { label: 'Vision and Mission', url: '/about#vision', isVisible: true },
            { label: 'Our Journey', url: '/about#journey', isVisible: true },
            { label: 'Tractor Brand', url: '/products', isVisible: true },
            { label: 'Board of Directors', url: '/about/board-of-directors', isVisible: true },
          ],
        },
        {
          heading: 'OUR BUSINESS',
          isVisible: true,
          links: [
            { label: 'Domestic', url: '/products', isVisible: true },
            { label: 'International', url: '/about#global', isVisible: true },
            { label: 'R&D', url: '/r-and-d', isVisible: true },
            { label: 'Manufacturing', url: '/r-and-d#manufacturing', isVisible: true },
          ],
        },
        {
          heading: 'QUICK LINKS',
          isVisible: true,
          links: [
            { label: 'Careers', url: '/contact?inquiry=Careers', isVisible: true },
            { label: 'Contact Us', url: '/contact', isVisible: true },
            { label: 'Media', url: '/media', isVisible: true },
            { label: 'Press Release', url: '/media?category=Press+Release', isVisible: true },
            { label: 'Blogs', url: '/media?category=Blog', isVisible: true },
          ],
        },
      ],
      socialLinks: [
        { platform: 'facebook', url: 'https://www.facebook.com/insecticidesindia', label: 'Facebook', isVisible: true },
        { platform: 'twitter', url: 'https://twitter.com/IIL_Tractor', label: 'X', isVisible: true },
        { platform: 'linkedin', url: 'https://www.linkedin.com/company/insecticides-india-limited', label: 'LinkedIn', isVisible: true },
        { platform: 'youtube', url: 'https://www.youtube.com/user/insecticidesindia', label: 'YouTube', isVisible: true },
        { platform: 'instagram', url: 'https://www.instagram.com/insecticidesindialtd', label: 'Instagram', isVisible: true },
      ],
      contactInfo: {
        phone: '+91-11-27679700 to 04',
        tollFreeNumber: '1800-103-0404',
        email: 'info@insecticidesindia.com',
        investorEmail: 'investor@insecticidesindia.com',
        corporateAddress: '401–402, Lusa Tower, Azadpur Commercial Complex, Delhi – 110033, India',
        googleMapsLink: 'https://maps.google.com/?q=Lusa+Tower+Azadpur+Delhi',
        workingHours: 'Monday – Saturday, 9:30 AM – 6:00 PM IST',
      },
      officePins: [
        { city: 'Samba & Udhampur', state: 'Jammu & Kashmir', officeType: 'plant', xPercent: 34, yPercent: 14 },
        { city: 'Delhi (Head Office)', state: 'Delhi NCR', officeType: 'corporate', xPercent: 36, yPercent: 28 },
        { city: 'Chopanki', state: 'Rajasthan', officeType: 'rd', xPercent: 28, yPercent: 34 },
        { city: 'Lucknow', state: 'Uttar Pradesh', officeType: 'regional', xPercent: 48, yPercent: 36 },
        { city: 'Ahmedabad', state: 'Gujarat', officeType: 'regional', xPercent: 20, yPercent: 45 },
        { city: 'Dahej', state: 'Gujarat', officeType: 'plant', xPercent: 23, yPercent: 52 },
        { city: 'Indore', state: 'Madhya Pradesh', officeType: 'regional', xPercent: 34, yPercent: 50 },
        { city: 'Nagpur', state: 'Maharashtra', officeType: 'regional', xPercent: 44, yPercent: 56 },
        { city: 'Kolkata', state: 'West Bengal', officeType: 'regional', xPercent: 68, yPercent: 47 },
        { city: 'Guwahati', state: 'Assam', officeType: 'regional', xPercent: 80, yPercent: 35 },
        { city: 'Hyderabad', state: 'Telangana', officeType: 'regional', xPercent: 41, yPercent: 67 },
        { city: 'Bengaluru', state: 'Karnataka', officeType: 'regional', xPercent: 34, yPercent: 78 },
        { city: 'Coimbatore', state: 'Tamil Nadu', officeType: 'regional', xPercent: 36, yPercent: 87 },
      ],
      copyrightText: '© 2026 Insecticides India. All Rights Reserved.',
      defaultSeo: {
        metaTitle: 'Insecticides (India) Limited — Protecting Crops, Empowering Farmers',
        metaDescription: 'Science-backed crop protection, herbicides, fungicides, and biological solutions from Insecticides (India) Limited.',
        ogImage: m.homeFarmerHero,
      },
    };
    if (existingGlobal) {
      await strapi.documents('api::global-setting.global-setting').update({
        documentId: existingGlobal.documentId,
        data: globalData,
      });
    } else {
      await strapi.documents('api::global-setting.global-setting').create({ data: globalData });
    }
    console.log('  ✓ Global Setting ready');

    // 3. ALL 9 Board Members (with real uploaded portrait images!)
    console.log('\n[3/7] Seeding ALL 9 Board Members...');
    const boardDocs = [];
    const boardSeed = [
      {
        name: 'Mr. H.C. Aggarwal',
        slug: 'hc-aggarwal',
        role: 'Chairman',
        category: 'Executive',
        order: 1,
        shortBio: 'Mr. Hari Chand Aggarwal is the Chairman & Whole-time Director and promoter of the Company',
        fullBio:
          'Mr. Hari Chand Aggarwal is the Chairman & Whole-time Director and promoter of the Company; he has established IIL along with his son Rajesh Kumar Aggarwal, Managing Director of the Company and started the operations of the Company in 2002. He has experience of more than 5 decades in the Agro-chemical Industry. He is actively engaged in management of the Company since inception and helped the Company to grow extensively over the period of time. He is playing vital role in formulation business strategies and effective implementation of the same. His leadership abilities have been instrumental in leading the core team of the IIL.',
        photo: m.hcAggarwal,
        committees: ['Corporate Social Responsibility Committee', 'Risk Management Committee'],
      },
      {
        name: 'Mr. Rajesh Aggarwal',
        slug: 'rajesh-aggarwal',
        role: 'Managing Director',
        category: 'Executive',
        order: 2,
        shortBio: 'Mr. Rajesh Kumar Aggarwal is a name to recon with in the crop protection & nutrition industry with over 30 years of experience.',
        fullBio:
          'Mr. Rajesh Kumar Aggarwal is a name to reckon with in the crop protection & nutrition industry with over 30 years of experience. As Managing Director of Insecticides (India) Limited, he spearheaded the transformation of IIL into one of India’s premier agrochemical companies through backward integration, technical synthesis, strategic Japanese collaborations, and expansion of the Tractor Brand portfolio.',
        photo: m.rajeshAggarwal,
        committees: ['Stakeholders Relationship Committee', 'CSR Committee'],
      },
      {
        name: 'Mr. Sanskar Aggarwal',
        slug: 'sanskar-aggarwal',
        role: 'Whole Time Director',
        category: 'Executive',
        order: 3,
        shortBio: 'Mr. Sanskar Aggarwal born into a family of passionate leader, joined his family business,',
        fullBio:
          'Mr. Sanskar Aggarwal joined the family business with a modern strategic outlook focused on brand building, digital transformation, international business expansion, and next-generation crop protection formulations.',
        photo: m.sanskarAggarwal,
        committees: ['Risk Management Committee', 'Executive Leadership Team'],
      },
      {
        name: 'Mr. Anil Kumar Goyal',
        slug: 'anil-kumar-goyal',
        role: 'Whole Time Director',
        category: 'Executive',
        order: 4,
        shortBio: 'Mr. Anil Kumar Goyal has a distinguished corporate career of 36 years.',
        fullBio:
          'Mr. Anil Kumar Goyal has a distinguished corporate career spanning over 36 years across operations, corporate governance, finance, and strategic manufacturing excellence.',
        photo: m.anilGoyal,
        committees: ['Stakeholders Relationship Committee', 'Finance Committee'],
      },
      {
        name: 'Mrs. Praveen Gupta',
        slug: 'praveen-gupta',
        role: 'Independent Women Director',
        category: 'Independent',
        order: 5,
        shortBio: 'Mrs. Praveen Gupta, holds Bachelors Degree in Commerce from University of',
        fullBio:
          'Mrs. Praveen Gupta holds a Bachelor’s Degree in Commerce from the University of Delhi and brings deep expertise in corporate governance, financial oversight, and community welfare initiatives.',
        photo: m.praveenGupta,
        committees: ['Nomination & Remuneration Committee', 'Audit Committee'],
      },
      {
        name: 'Mr. Anil Kumar Bhatia',
        slug: 'anil-kumar-bhatia',
        role: 'Lead Independent Director',
        category: 'Independent',
        order: 6,
        shortBio: 'Mr. Anil Kumar Bhatia a distinguished banker who retired from Punjab',
        fullBio:
          'Mr. Anil Kumar Bhatia is a distinguished banker who retired from Punjab National Bank with extensive experience in credit risk management, corporate finance, and board advisory.',
        photo: m.anilBhatia,
        committees: ['Audit Committee (Chairperson)', 'Nomination & Remuneration Committee'],
      },
      {
        name: 'Mr. Supratim Bandyopadhyay',
        slug: 'supratim-bandyopadhyay',
        role: 'Independent Director',
        category: 'Independent',
        order: 7,
        shortBio: 'Mr. Supratim Bandyopadhyay, a Member of the Institute of Chartered Accountant,',
        fullBio:
          'Mr. Supratim Bandyopadhyay is a Member of the Institute of Chartered Accountants of India and former Chairman of PFRDA, bringing decades of leadership in institutional finance and regulatory governance.',
        photo: m.supratim,
        committees: ['Audit Committee', 'Risk Management Committee'],
      },
      {
        name: 'Mr. Shyam Lal Bansal',
        slug: 'shyam-lal-bansal',
        role: 'Independent Director',
        category: 'Independent',
        order: 8,
        shortBio: 'Mr. Shyam Lal Bansal is a seasoned and accomplished banker with a',
        fullBio:
          'Mr. Shyam Lal Bansal is a seasoned banker and former Chairman & Managing Director of Oriental Bank of Commerce, advising the Board on governance and strategic growth.',
        photo: m.shyamBansal,
        committees: ['Nomination & Remuneration Committee (Chairperson)', 'CSR Committee'],
      },
      {
        name: 'Mr. Veerabhadram Garimella',
        slug: 'veerabhadram-garimella',
        role: 'Independent Director (Additional)',
        category: 'Independent',
        order: 9,
        shortBio: 'Mr. Veerabhadram Garimella is a veteran leader in the agrochemical and Agri-input sector.',
        fullBio:
          'Mr. Veerabhadram Garimella is a veteran leader in the agrochemical and agri-input sector with over 40 years of leadership across product commercialization and global partnerships.',
        photo: m.veerabhadram,
        committees: ['Strategy & Business Advisory'],
      },
    ];
    for (const member of boardSeed) {
      const doc = await upsertDoc(strapi, 'api::board-member.board-member', 'slug', member.slug, member, true);
      boardDocs.push(doc.documentId);
    }
    console.log(`  ✓ ${boardDocs.length} Board Members seeded with real portraits`);

    // 4. ALL 5 Product Categories (with bannerImage)
    console.log('\n[4/7] Seeding ALL 5 Product Categories...');
    const catMap = {};
    const catSeed = [
      { name: 'Insecticides', slug: 'insecticides', description: 'Targeted pest protection solutions.', displayOrder: 1, bannerImage: m.solInsecticides, icon: m.solInsecticides },
      { name: 'Herbicides', slug: 'herbicides', description: 'Pre- and post-emergence weed control.', displayOrder: 2, bannerImage: m.solHerbicides, icon: m.solHerbicides },
      { name: 'Fungicides', slug: 'fungicides', description: 'Preventive and curative disease management.', displayOrder: 3, bannerImage: m.solFungicides, icon: m.solFungicides },
      { name: 'Biologicals', slug: 'biologicals', description: 'Eco-friendly soil and plant nutrition.', displayOrder: 4, bannerImage: m.solBiologicals, icon: m.solBiologicals },
      { name: 'Plant Growth Regulators', slug: 'pgr', description: 'Balanced vigor and yield enhancers.', displayOrder: 5, bannerImage: m.togetherField, icon: m.togetherField },
    ];
    for (const c of catSeed) {
      const doc = await upsertDoc(strapi, 'api::product-category.product-category', 'slug', c.slug, { ...c, isVisible: true }, true);
      catMap[c.slug] = doc.documentId;
    }
    console.log(`  ✓ 5 Product Categories seeded`);

    // 5. ALL 8 Products (with images, packSizes, features, category relation)
    console.log('\n[5/7] Seeding ALL 8 Products...');
    const prodMap = {};
    const productSeed = [
      {
        name: 'SPARCLE', slug: 'sparcle', technicalName: 'Corteva Collaboration — Paddy BPH Specialist',
        shortDescription: 'Revolutionary broad-spectrum insecticide engineered for paddy farmers to control Brown Plant Hopper (BPH).',
        fullDescription: 'Launched in strategic collaboration with Corteva Agriscience, SPARCLE delivers rapid knockdown and extended residual protection against Brown Plant Hopper (BPH) in rice crops.',
        category: catMap.insecticides, dosage: '100–120 ml / acre', modeOfAction: 'Systemic & Contact with rapid feeding cessation',
        packSizes: [{ value: '100 ml' }, { value: '250 ml' }, { value: '500 ml' }, { value: '1 L' }],
        features: [{ value: 'Fast BPH knockdown' }, { value: 'Extended residual control' }, { value: 'Safe on beneficial insects' }],
        mainImage: m.solInsecticides, galleryImages: [m.solInsecticides, m.newsPaddy], isFeatured: true, isVisible: true,
        seo: { metaTitle: 'SPARCLE | Tractor Brand Insecticide', metaDescription: 'BPH specialist paddy insecticide in collaboration with Corteva Agriscience.' },
      },
      {
        name: 'Shinwa', slug: 'shinwa', technicalName: 'Fluxametamide 10% EC',
        shortDescription: 'Advanced Japanese-technology insecticide delivering powerful control against thrips, mites, and borers.',
        fullDescription: 'Introduced in partnership with Nissan Chemical Corporation, Japan, Shinwa offers quick translaminar action against chewing and sucking pests in vegetable and field crops.',
        category: catMap.insecticides, dosage: '160 ml / acre', modeOfAction: 'GABA-gated chloride channel blocker with translaminar action',
        packSizes: [{ value: '80 ml' }, { value: '160 ml' }, { value: '400 ml' }],
        features: [{ value: 'Japanese patented chemistry' }, { value: 'Dual pest action' }, { value: 'Rainfast performance' }],
        mainImage: m.solFungicides, galleryImages: [m.solFungicides], isFeatured: true, isVisible: true,
        seo: { metaTitle: 'Shinwa | Insecticides (India)', metaDescription: 'Fluxametamide 10% EC broad-spectrum insecticide.' },
      },
      {
        name: 'Altair', slug: 'altair', technicalName: 'Metazosulfuron 33% WG',
        shortDescription: 'Patented Japanese pre-emergent paddy herbicide providing 40–50 days of clean field protection.',
        fullDescription: 'Developed by Nissan Chemical Corporation, Japan and launched in India by IIL, Altair forms a gentle protective barrier 0–3 days post-transplanting.',
        category: catMap.herbicides, dosage: '100 g / acre', modeOfAction: 'Pre-emergence ALS-inhibitor soil barrier',
        packSizes: [{ value: '100 g' }, { value: '250 g' }],
        features: [{ value: '40–50 days weed control' }, { value: 'Low labor requirement' }, { value: 'Gentle on transplanted paddy' }],
        mainImage: m.newsPaddy, galleryImages: [m.newsPaddy], isFeatured: true, isVisible: true,
        seo: { metaTitle: 'Altair | Pre-Emergent Paddy Herbicide', metaDescription: 'Metazosulfuron 33% WG herbicide from IIL & Nissan Chemical.' },
      },
      {
        name: 'Hachiman', slug: 'hachiman', technicalName: 'Quizalofop Ethyl 7.5% + Imazethapyr 15% EC',
        shortDescription: 'Dual-action post-emergence herbicide controlling narrow-leaf and broad-leaf weeds in soybean and pulses.',
        fullDescription: 'Co-developed with Nissan Chemical, Japan, Hachiman simplifies weed management in soybean, groundnut, and pulse crops with a single spray.',
        category: catMap.herbicides, dosage: '400 ml / acre', modeOfAction: 'Dual-action systemic post-emergence weed control',
        packSizes: [{ value: '200 ml' }, { value: '400 ml' }, { value: '1 L' }],
        features: [{ value: 'One-shot weed management' }, { value: 'Broad & narrow leaf control' }],
        mainImage: m.solHerbicides, galleryImages: [m.solHerbicides], isFeatured: true, isVisible: true,
        seo: { metaTitle: 'Hachiman | Soybean Herbicide', metaDescription: 'Dual-action herbicide for soybean and pulses.' },
      },
      {
        name: 'Torry', slug: 'torry', technicalName: 'Tembotrione 34.4% SC',
        shortDescription: 'Selective systemic post-emergence herbicide crafted for rapid weed elimination in maize.',
        fullDescription: 'Torry interrupts chlorophyll synthesis in competing weeds, keeping maize fields clean during the critical yield-forming phase.',
        category: catMap.herbicides, dosage: '115 ml / acre', modeOfAction: 'HPPD inhibitor causing rapid weed bleaching',
        packSizes: [{ value: '115 ml' }, { value: '230 ml' }, { value: '460 ml' }],
        features: [{ value: 'Rapid weed bleaching' }, { value: 'Excellent maize safety' }],
        mainImage: m.cropWheat, galleryImages: [m.cropWheat], isFeatured: false, isVisible: true,
        seo: { metaTitle: 'Torry | Maize Herbicide', metaDescription: 'Tembotrione 34.4% SC post-emergence maize herbicide.' },
      },
      {
        name: 'Green Label', slug: 'green-label', technicalName: 'Bispyribac Sodium 10% SC',
        shortDescription: 'Trusted broad-spectrum systemic herbicide tailored for rice growers.',
        fullDescription: 'A flagship Tractor Brand herbicide delivering flexible application timing across direct-seeded and transplanted paddy.',
        category: catMap.herbicides, dosage: '80–100 ml / acre', modeOfAction: 'Selective systemic ALS inhibitor',
        packSizes: [{ value: '100 ml' }, { value: '200 ml' }, { value: '500 ml' }, { value: '1 L' }],
        features: [{ value: 'Controls grasses, sedges & broad-leaf weeds' }, { value: 'Flexible timing' }],
        mainImage: m.solBiologicals, galleryImages: [m.solBiologicals], isFeatured: true, isVisible: true,
        seo: { metaTitle: 'Green Label | Paddy Herbicide', metaDescription: 'Bispyribac Sodium 10% SC herbicide.' },
      },
      {
        name: 'Sofia', slug: 'sofia', technicalName: 'Hexaconazole 4% + Zineb 68% WP',
        shortDescription: 'Broad-spectrum protective and curative fungicide for paddy, fruits, and vegetables.',
        fullDescription: 'Combining systemic triazole action with multi-site contact protection, Sofia prevents resistance buildup while keeping foliage vibrant.',
        category: catMap.fungicides, dosage: '400–500 g / acre', modeOfAction: 'Dual protective & curative systemic + contact',
        packSizes: [{ value: '250 g' }, { value: '500 g' }, { value: '1 kg' }],
        features: [{ value: 'Preventive + curative action' }, { value: 'High crop safety' }],
        mainImage: m.cropCotton, galleryImages: [m.cropCotton], isFeatured: true, isVisible: true,
        seo: { metaTitle: 'Sofia | Broad-Spectrum Fungicide', metaDescription: 'Hexaconazole + Zineb protective and curative fungicide.' },
      },
      {
        name: 'Kayakalp', slug: 'kayakalp', technicalName: 'Microbial Soil Enrichment & Bio-Nutrition',
        shortDescription: 'Biological soil health enhancer promoting stronger root architecture and sustainable crop vigor.',
        fullDescription: 'Engineered by IIL Biological R&D unit, Kayakalp nurtures beneficial soil microflora to elevate nutrient efficiency and soil resilience.',
        category: catMap.biologicals, dosage: '4 kg / acre', modeOfAction: 'Beneficial microbial root-zone colonization',
        packSizes: [{ value: '1 kg' }, { value: '4 kg' }],
        features: [{ value: 'Enhances soil microflora' }, { value: 'Stronger root vigor' }, { value: 'Organic compatible' }],
        mainImage: m.togetherField, galleryImages: [m.togetherField], isFeatured: true, isVisible: true,
        seo: { metaTitle: 'Kayakalp | Biological Soil Enhancer', metaDescription: 'Bio-nutrition soil enrichment from IIL.' },
      },
    ];
    for (const p of productSeed) {
      const doc = await upsertDoc(strapi, 'api::product.product', 'slug', p.slug, p, true);
      prodMap[p.slug] = doc.documentId;
    }
    console.log(`  ✓ 8 Products seeded with real images`);

    // 6. ALL 6 Crop Solutions & ALL 4 Blog/Media entries
    console.log('\n[6/7] Seeding 6 Crop Solutions & 4 Blog/Media articles...');
    const cropDocs = [];
    const cropSeed = [
      { cropName: 'Paddy (Rice)', slug: 'paddy', season: 'Kharif', overview: 'Complete seed-to-harvest protection against weeds, BPH, stem borer, and sheath blight.', image: m.newsPaddy, bannerImage: m.newsPaddy, commonPests: [{ value: 'Brown Plant Hopper' }, { value: 'Stem Borer' }, { value: 'Sheath Blight' }], recommendedProducts: [prodMap.sparcle, prodMap.altair, prodMap['green-label'], prodMap.sofia] },
      { cropName: 'Soybean & Pulses', slug: 'soybean-pulses', season: 'Kharif', overview: 'Dual-action weed management and sucking pest defense for rain-fed belts.', image: m.farmerExpert, bannerImage: m.farmerExpert, commonPests: [{ value: 'Grassy Weeds' }, { value: 'Broad-leaf Weeds' }, { value: 'Whitefly' }], recommendedProducts: [prodMap.hachiman, prodMap.kayakalp] },
      { cropName: 'Wheat', slug: 'wheat', season: 'Rabi', overview: 'Integrated winter nutrition, weed suppression, and fungal resilience.', image: m.cropWheat, bannerImage: m.cropWheat, commonPests: [{ value: 'Phalaris minor' }, { value: 'Yellow Rust' }, { value: 'Aphids' }], recommendedProducts: [prodMap.kayakalp, prodMap.sofia] },
      { cropName: 'Vegetables (Chilli & Tomato)', slug: 'vegetables', season: 'Zaid', overview: 'Precision low-residue chemistry designed for high-value horticulture.', image: m.solBiologicals, bannerImage: m.solBiologicals, commonPests: [{ value: 'Thrips' }, { value: 'Mites' }, { value: 'Fruit Borer' }], recommendedProducts: [prodMap.shinwa, prodMap.sofia] },
      { cropName: 'Cotton', slug: 'cotton', season: 'Kharif', overview: 'Resilient boll and foliage defense protecting fiber quality.', image: m.cropCotton, bannerImage: m.cropCotton, commonPests: [{ value: 'Thrips' }, { value: 'Jassids' }, { value: 'Whitefly' }], recommendedProducts: [prodMap.shinwa] },
      { cropName: 'Maize', slug: 'maize', season: 'Kharif', overview: 'Selective herbicide technology keeping maize rows weed-free.', image: m.togetherField, bannerImage: m.togetherField, commonPests: [{ value: 'Broad-leaf Weeds' }, { value: 'Grassy Weeds' }], recommendedProducts: [prodMap.torry] },
    ];
    for (const cs of cropSeed) {
      const doc = await upsertDoc(strapi, 'api::crop-solution.crop-solution', 'slug', cs.slug, { ...cs, isVisible: true }, true);
      cropDocs.push(doc.documentId);
    }

    const blogDocs = [];
    const blogSeed = [
      {
        title: 'Insecticides (India) Limited Partners with Corteva Agriscience to Launch “SPARCLE” – A Revolutionary Insecticide for Paddy Farmers',
        slug: 'iil-corteva-sparcle-launch', type: 'Press Release', publishDate: '2025-08-18',
        thumbnail: m.newsPaddy, bannerImage: m.newsPaddy,
        summary: 'Combining Corteva’s global R&D innovation with IIL’s nationwide Tractor Brand distribution to defend Indian paddy against Brown Plant Hopper.',
        content: 'Insecticides (India) Limited (IIL) announced a landmark collaboration with Corteva Agriscience to introduce SPARCLE, a next-generation insecticide designed to combat Brown Plant Hopper (BPH) in rice crops across India.',
        faqHeading: 'Frequently Asked Questions about SPARCLE',
        faqs: [
          { question: 'Which pest does SPARCLE primarily control?', answer: 'SPARCLE is specifically engineered to control Brown Plant Hopper (BPH) and White-Backed Plant Hopper in paddy crops.', isVisible: true },
          { question: 'What is the recommended dosage per acre?', answer: 'Apply 100–120 ml per acre in sufficient water volume for uniform coverage.', isVisible: true },
          { question: 'Where can farmers buy genuine SPARCLE packs?', answer: 'SPARCLE is available across authorized Tractor Brand dealers and 70,000+ retail outlets nationwide.', isVisible: true },
        ],
        isFeatured: true, isVisible: true,
        seo: { metaTitle: 'IIL Partners with Corteva to Launch SPARCLE', metaDescription: 'Revolutionary paddy insecticide launch press release.' },
      },
      {
        title: 'Insecticides (India) Limited (IIL) Launches Altair in Collaboration with Nissan Chemical Corporation, Japan',
        slug: 'iil-nissan-altair-launch', type: 'Press Release', publishDate: '2025-05-12',
        thumbnail: m.newsConference, bannerImage: m.newsConference,
        summary: 'Altair introduces patented Japanese Metazosulfuron chemistry giving rice farmers 40–50 days of reliable early-stage weed suppression.',
        content: 'Building on over a decade of partnership with Nissan Chemical Corporation, Japan, IIL launched Altair, a patented pre-emergent herbicide engineered specifically for Indian transplanted paddy.',
        faqHeading: 'Frequently Asked Questions about Altair',
        faqs: [
          { question: 'When should Altair be applied in transplanted paddy?', answer: 'Apply Altair within 0–3 days after transplanting to form an early protective barrier against germinating weeds.', isVisible: true },
          { question: 'How long does Altair weed protection last?', answer: 'Altair offers reliable suppression of grasses, sedges, and broadleaf weeds for 40–50 days.', isVisible: true },
        ],
        isFeatured: true, isVisible: true,
        seo: { metaTitle: 'IIL Launches Altair with Nissan Chemical', metaDescription: 'Pre-emergent paddy herbicide launch.' },
      },
      {
        title: 'IIL Partners with Rural Agricultural Universities for Safe Spraying & Integrated Pest Management Drives',
        slug: 'iil-safe-spraying-community-drive', type: 'Event', publishDate: '2025-03-22',
        thumbnail: m.newsCommunity, bannerImage: m.newsCommunity,
        summary: 'Over 12,000 farmers participated in live field demonstrations highlighting responsible application and soil health practices.',
        content: 'As part of its Care for Community mission, Insecticides (India) Limited conducted hands-on training workshops across Rajasthan, Punjab, Gujarat, and Andhra Pradesh.',
        faqHeading: 'Workshop FAQs',
        faqs: [
          { question: 'Who can attend IIL farmer awareness workshops?', answer: 'All farmers, rural youth, and local agri-dealers can join IIL field training programs free of charge.', isVisible: true },
        ],
        isFeatured: false, isVisible: true,
        seo: { metaTitle: 'IIL Safe Spraying & IPM Community Drive', metaDescription: 'Farmer education and PPE training workshops.' },
      },
      {
        title: 'How Japanese Chemistry is Shaping Sustainable Crop Protection in India',
        slug: 'japanese-chemistry-sustainable-agriculture', type: 'Blog', publishDate: '2025-02-09',
        thumbnail: m.innovationLab, bannerImage: m.innovationLab,
        summary: 'Inside the Chopanki R&D Centre where Indian and Japanese scientists co-create low-residue, high-efficacy crop protection molecules.',
        content: 'Joint discovery between OAT Agrio Co. and Insecticides (India) Limited focuses on next-generation active ingredients with lower dosage requirements and targeted selectivity.',
        faqHeading: 'R&D & Collaboration FAQs',
        faqs: [
          { question: 'Where is the OAT & IIL R&D Centre located?', answer: 'It is located in Chopanki, Rajasthan, and is approved by the Department of Scientific and Industrial Research (DSIR).', isVisible: true },
          { question: 'Why collaborate with Japanese agrochemical innovators?', answer: 'Japanese chemistry emphasizes low dosage, high pest selectivity, crop safety, and minimal environmental residue.', isVisible: true },
        ],
        isFeatured: true, isVisible: true,
        seo: { metaTitle: 'Japanese Chemistry in Sustainable Indian Farming', metaDescription: 'Inside the OAT & IIL R&D Centre in Chopanki.' },
      },
    ];
    for (const b of blogSeed) {
      const doc = await upsertDoc(strapi, 'api::blog-and-media.blog-and-media', 'slug', b.slug, b, true);
      blogDocs.push(doc.documentId);
    }

    // Seed 1 sample Draft article so Draft / Published tabs both show visibly in Strapi Admin
    await upsertDoc(
      strapi,
      'api::blog-and-media.blog-and-media',
      'slug',
      'kharif-2026-crop-advisory-draft',
      {
        title: 'Kharif 2026 Crop Advisory Guide (Draft Preview)',
        slug: 'kharif-2026-crop-advisory-draft',
        type: 'Blog',
        publishDate: '2026-06-01',
        thumbnail: m.cropWheat,
        bannerImage: m.cropWheat,
        summary: 'Upcoming seasonal crop protection checklist waiting for final review before publishing.',
        content: 'This draft entry demonstrates the Draft & Publish workflow. Click Publish in Strapi Admin whenever ready to push it live to the website.',
        faqHeading: 'Advisory FAQs',
        faqs: [
          { question: 'Is this draft visible on the public website?', answer: 'No — Strapi only returns Published entries to the public frontend API.', isVisible: true },
        ],
        isFeatured: false,
        isVisible: true,
      },
      false
    );
    console.log('  ✓ 6 Crop Solutions & 4 Blog/Media articles seeded');

    // 7. ALL 9 Figma Pages with Dynamic Zones + Uploaded Images + isVisible
    console.log('\n[7/7] Seeding ALL 9 Figma Pages with Dynamic Zones...');
    const pagesSeed = [
      {
        title: 'Home', slug: 'home',
        seo: { metaTitle: 'Insecticides (India) Limited — Building a Stronger Future for Farmers', metaDescription: 'Science-backed protection for better harvests under the trusted Tractor Brand.', ogImage: m.homeFarmerHero },
        sections: [
          {
            __component: 'sections.hero-banner', sectionId: 'hero', isVisible: true,
            slides: [
              { heading: 'Building a Stronger\nFuture for Farmers', subheading: 'Science-backed protection for better harvests.', image: { desktopImage: m.homeFarmerHero, mobileImage: m.homeFarmerHero, altText: 'Golden wheat field' }, ctaButton: { label: 'EXPLORE SOLUTIONS', url: '/products', variant: 'primary', isVisible: true }, isVisible: true },
              { heading: 'Innovating Crop Protection\nThrough Global Research', subheading: 'Strategic Japanese collaborations powering Indian agriculture.', image: { desktopImage: m.visionHero, mobileImage: m.visionHero, altText: 'Crop field research' }, ctaButton: { label: 'OUR R&D CENTRES', url: '/r-and-d', variant: 'primary', isVisible: true }, isVisible: true },
              { heading: 'Sustainable Solutions\nFor Every Harvest', subheading: 'Empowering 7.5M+ farmers with trusted Tractor Brand products.', image: { desktopImage: m.productsHero, mobileImage: m.productsHero, altText: 'Sustainable harvests' }, ctaButton: { label: 'CONTACT US', url: '/contact', variant: 'primary', isVisible: true }, isVisible: true },
            ],
          },
          {
            __component: 'sections.about-intro', sectionId: 'about-intro', isVisible: true,
            tagline: 'ABOUT IIL', heading: 'Protecting Crops,\nEmpowering Farmers',
            description: 'Insecticides (India) Ltd. is committed to fortify Agriculture with a highly productive and progressive vision and mission to make Farmers prosperous. Having made a modest foray into agriculture space in 2001, today Insecticides (India) is one of the premier names in Crop Protection Industry.',
            sideImage: { desktopImage: m.togetherField, altText: 'Together We Rise' },
            ctaButton: { label: 'EXPLORE MORE', url: '/about', variant: 'primary', isVisible: true },
            highlights: [{ value: '130+ Formulation Products' }, { value: '20+ Technical Products' }, { value: '7.5M+ Farmers Reached' }],
          },
          {
            __component: 'sections.cta-banner', sectionId: 'innovation-lab', isVisible: true, variant: 'frosted-lab',
            heading: 'Innovating Agriculture\nfor Tomorrow',
            subheading: 'Empowering farmers with advanced crop protection, sustainable agricultural solutions, and innovation-driven technologies.',
            backgroundImage: { desktopImage: m.innovationLab, altText: 'IIL R&D Laboratory' },
            ctaButton: { label: 'EXPLORE SOLUTIONS', url: '/crop-solutions', variant: 'secondary', isVisible: true },
          },
          {
            __component: 'sections.product-showcase', sectionId: 'our-solutions', isVisible: true, layout: 'categories',
            heading: 'Our Solutions', subheading: 'Trusted Tractor Brand portfolio across crop protection categories.',
            categories: Object.values(catMap).slice(0, 4), products: Object.values(prodMap).slice(0, 4),
            ctaButton: { label: 'VIEW ALL PRODUCTS', url: '/products', variant: 'primary', isVisible: true },
          },
          {
            __component: 'sections.stats-counter', sectionId: 'impact-numbers', isVisible: true, heading: 'Impact in Numbers', theme: 'light',
            stats: [
              { number: '130', suffix: '+', label: 'Formulation', isVisible: true },
              { number: '20', suffix: '+', label: 'Technical', isVisible: true },
              { number: '27', suffix: '', label: 'Patents', isVisible: true },
              { number: '22', suffix: '+', label: 'Country Reached', isVisible: true },
              { number: '70', suffix: 'K+', label: 'Retailers', isVisible: true },
              { number: '2', suffix: '', label: 'Technical Plants', isVisible: true },
              { number: '6', suffix: '', label: 'Formulation Plants', isVisible: true },
              { number: '8.5', suffix: 'K+', label: 'Distributors', isVisible: true },
              { number: '4', suffix: '', label: 'R&D Centres', isVisible: true },
              { number: '7.5', suffix: 'M+', label: 'Farmers Reach', isVisible: true },
            ],
          },
          {
            __component: 'sections.iil-at-glance', sectionId: 'iil-at-glance', isVisible: true,
            heading: 'IIL at Glance',
            cards: [
              { title: 'Technical Synthesis', linkUrl: '/r-and-d#manufacturing', iconOrImage: m.glanceSynthesis, isVisible: true },
              { title: 'Research', linkUrl: '/r-and-d', iconOrImage: m.glanceResearch, isVisible: true },
              { title: 'Formulation', linkUrl: '/products', iconOrImage: m.glanceFormulation, isVisible: true },
              { title: 'Farmer Education', linkUrl: '/sustainability', iconOrImage: m.farmerExpert, isVisible: true },
              { title: 'Global Exports', linkUrl: '/about#journey', iconOrImage: m.newsConference, isVisible: true },
            ],
          },
          {
            __component: 'sections.cta-banner', sectionId: 'career-banner', isVisible: true, variant: 'green-field',
            heading: 'Science-Driven\nSolutions for Agriculture',
            backgroundImage: { desktopImage: m.ctaGreenField, altText: 'Green agricultural field' },
            ctaButton: { label: 'EXPLORE CAREER', url: '/contact?inquiry=Careers', variant: 'secondary', isVisible: true },
          },
          {
            __component: 'sections.news-media-section', sectionId: 'headlines', isVisible: true,
            eyebrow: 'IIL IN THE NEWS', heading: 'Headlines &\nHighlights',
            subheading: 'Latest media coverage, announcements, and milestones from Insecticides (India) Limited.',
            layout: 'carousel', limit: 4, articles: blogDocs,
            ctaButton: { label: 'VIEW ALL MEDIA', url: '/media', variant: 'outline', isVisible: true },
          },
          {
            __component: 'sections.partner-logos', sectionId: 'collaborations', isVisible: true,
            heading: 'Our Collaborations',
            partners: [
              { title: 'Nissan Chemical', subtitle: 'Japan', isVisible: true },
              { title: 'OAT Agrio Co., Ltd.', subtitle: 'Japan', isVisible: true },
              { title: 'CORTEVA agriscience', subtitle: 'USA', isVisible: true },
              { title: 'MOMENTIVE', subtitle: 'Global', isVisible: true },
            ],
          },
        ],
      },
      {
        title: 'About Us — Vision & Mission', slug: 'about',
        seo: { metaTitle: 'Vision & Mission | About Insecticides (India) Limited', metaDescription: 'Growing together, building a sustainable tomorrow.', ogImage: m.visionHero },
        sections: [
          {
            __component: 'sections.inner-hero-banner', sectionId: 'about-hero', isVisible: true,
            badgeLabel: 'VISION AND MISSION', title: 'Growing Together.\nBuilding a Sustainable Tomorrow.',
            overlayStyle: 'agri-dark', backgroundImage: { desktopImage: m.visionHero, altText: 'Sustainable agriculture' },
            breadcrumbs: [{ label: 'Home', url: '/', isVisible: true }, { label: 'About Us', url: '/about', isVisible: true }, { label: 'Vision and Mission', url: '/about', isVisible: true }],
          },
          {
            __component: 'sections.purpose-split-cards', sectionId: 'vision', isVisible: true,
            heading: 'Our Purpose. Our Promise.',
            subtitle: 'Our commitment goes beyond crop protection. We strive to empower farmers, strengthen agriculture and create a sustainable future.',
            cards: [
              { title: 'A Future of Sustainable Agriculture', subtitle: 'OUR VISION', description: 'To be one of the farmer’s first choices for sustainable agriculture.', iconOrImage: m.farmerExpert, isVisible: true },
              { title: 'Empowering Farmers, Enabling Growth', subtitle: 'OUR MISSION', description: 'Empower farmers with effective and reliable products and ensure they are affordable and accessible.', iconOrImage: m.togetherField, isVisible: true },
            ],
          },
          {
            __component: 'sections.values-grid', sectionId: 'values', isVisible: true,
            eyebrow: 'WHAT WE BELIEVE IN', heading: 'The Values That Move Us Forward',
            subtitle: 'Our principles guide every decision, innovation and relationship as we work towards better agriculture.',
            items: [
              { title: 'Innovation', description: 'Driving agricultural progress through research and modern solutions.', isVisible: true },
              { title: 'Sustainability', description: 'Encouraging responsible practices for a greener tomorrow.', isVisible: true },
              { title: 'Farmer First', description: 'Keeping farmers at the heart of everything we do.', isVisible: true },
              { title: 'Quality & Trust', description: 'Building lasting relationships through dependable solutions.', isVisible: true },
            ],
          },
          {
            __component: 'sections.journey-timeline', sectionId: 'journey', isVisible: true,
            eyebrow: 'OUR HERITAGE', heading: '25 Years of Agricultural Excellence',
            subtitle: 'A journey of trust, backward integration, global R&D alliances, and farmer prosperity.',
            milestones: [
              { title: 'Inception & Tractor Brand', subtitle: '2001–2002', description: 'Established operations in Delhi with the trusted Tractor Brand.', isVisible: true },
              { title: 'Public Listing & Expansion', subtitle: '2007', description: 'Listed on BSE & NSE, scaling formulation capacity across India.', isVisible: true },
              { title: 'Japanese Alliances Begin', subtitle: '2013', description: 'Partnered with Nissan Chemical and established OAT & IIL R&D Centre.', isVisible: true },
              { title: 'Next-Gen Launches & 25th Year', subtitle: '2025–2026', description: 'Launched SPARCLE with Corteva and Altair with Nissan Chemical.', isVisible: true },
            ],
          },
        ],
      },
      {
        title: 'Board of Directors', slug: 'board-of-directors',
        seo: { metaTitle: 'Board of Directors | Insecticides (India) Limited', metaDescription: 'Meet our Board of Directors driving corporate governance.', ogImage: m.boardroomHero },
        sections: [
          {
            __component: 'sections.inner-hero-banner', sectionId: 'board-hero', isVisible: true,
            badgeLabel: 'BOARD OF DIRECTORS', title: 'Leadership That Drives Progress',
            overlayStyle: 'boardroom', backgroundImage: { desktopImage: m.boardroomHero, altText: 'Executive glass boardroom' },
            breadcrumbs: [{ label: 'Home', url: '/', isVisible: true }, { label: 'About Us', url: '/about', isVisible: true }, { label: 'Board of Directors', url: '/about/board-of-directors', isVisible: true }],
          },
          {
            __component: 'sections.board-directors-grid', sectionId: 'directors-grid', isVisible: true,
            heading: 'Meet Our Board of Directors',
            subtitle: 'A team of experienced leaders bringing together industry expertise, strategic vision and a commitment to responsible corporate governance.',
            ctaLabel: 'READ MORE', members: boardDocs,
          },
          {
            __component: 'sections.governance-cta-strip', sectionId: 'governance', isVisible: true,
            buttons: [
              { label: 'Composition of Committee of Board of Directors of the Company', href: '#committee-composition', variant: 'solid-orange' },
              { label: 'Model appointment letter of the Independent director.', href: '#appointment-letter', variant: 'outline-orange' },
            ],
          },
        ],
      },
      {
        title: 'Products', slug: 'products',
        seo: { metaTitle: 'Products — Tractor Brand Portfolio | Insecticides (India) Limited', metaDescription: 'Browse 130+ formulations across Insecticides, Herbicides, Fungicides, and Biologicals.', ogImage: m.productsHero },
        sections: [
          {
            __component: 'sections.inner-hero-banner', sectionId: 'products-hero', isVisible: true,
            badgeLabel: 'TRACTOR BRAND PORTFOLIO', title: 'Comprehensive Crop Protection Solutions',
            overlayStyle: 'agri-dark', backgroundImage: { desktopImage: m.productsHero, altText: 'Products field banner' },
            breadcrumbs: [{ label: 'Home', url: '/', isVisible: true }, { label: 'Products', url: '/products', isVisible: true }],
          },
          {
            __component: 'sections.product-showcase', sectionId: 'product-catalog', isVisible: true, layout: 'grid',
            heading: 'Explore Our Products', subheading: 'Filter across insecticides, herbicides, fungicides, and biological solutions.',
            products: Object.values(prodMap), categories: Object.values(catMap),
          },
        ],
      },
      {
        title: 'Crop Solutions', slug: 'crop-solutions',
        seo: { metaTitle: 'Crop Solutions | Insecticides (India) Limited', metaDescription: 'Tailored protection programs for Paddy, Wheat, Soybean, Cotton, Maize, and Vegetables.', ogImage: m.visionHero },
        sections: [
          {
            __component: 'sections.inner-hero-banner', sectionId: 'crop-hero', isVisible: true,
            badgeLabel: 'CROP SOLUTIONS', title: 'Tailored Protection for Every Crop Stage',
            overlayStyle: 'agri-dark', backgroundImage: { desktopImage: m.visionHero, altText: 'Crop solutions' },
            breadcrumbs: [{ label: 'Home', url: '/', isVisible: true }, { label: 'Crop Solutions', url: '/crop-solutions', isVisible: true }],
          },
          {
            __component: 'sections.crop-solutions-grid', sectionId: 'solutions-grid', isVisible: true,
            heading: 'Solutions by Crop', subheading: 'Structured recommendations engineered for India’s Kharif, Rabi, and Zaid seasons.',
            cropSolutions: cropDocs,
          },
          {
            __component: 'sections.testimonials-slider', sectionId: 'farmer-voices', isVisible: true,
            eyebrow: 'FARMER VOICES', heading: 'Trusted Across Indian Fields',
            testimonials: [
              { quote: 'Using Altair right after transplanting kept my paddy field weed-free for over six weeks.', name: 'Harpreet Singh', designationOrLocation: 'Paddy Farmer • Ludhiana, Punjab', rating: 5, isVisible: true },
              { quote: 'SPARCLE controlled Brown Plant Hopper quickly during peak grain filling.', name: 'Suresh Reddy', designationOrLocation: 'Rice Grower • Warangal, Telangana', rating: 5, isVisible: true },
              { quote: 'Hachiman handled both narrow and broadleaf weeds in a single spray.', name: 'Mahesh Patidar', designationOrLocation: 'Soybean Farmer • Indore, MP', rating: 5, isVisible: true },
            ],
          },
        ],
      },
      {
        title: 'R&D & Manufacturing', slug: 'r-and-d',
        seo: { metaTitle: 'R&D & Manufacturing | Insecticides (India) Limited', metaDescription: '4 state-of-the-art R&D centres and integrated technical synthesis plants.', ogImage: m.rdHero },
        sections: [
          {
            __component: 'sections.inner-hero-banner', sectionId: 'rd-hero', isVisible: true,
            badgeLabel: 'RESEARCH & INNOVATION', title: 'Science-Backed Chemistry for Sustainable Farming',
            overlayStyle: 'boardroom', backgroundImage: { desktopImage: m.rdHero, altText: 'R&D Lab' },
            breadcrumbs: [{ label: 'Home', url: '/', isVisible: true }, { label: 'R&D & Manufacturing', url: '/r-and-d', isVisible: true }],
          },
          {
            __component: 'sections.r-and-d-section', sectionId: 'oat-centre', isVisible: true,
            eyebrow: 'INNOVATION ECOSYSTEM', heading: '4 State-of-the-Art R&D Centres',
            description: 'Home to the OAT & IIL R&D Centre in Chopanki alongside dedicated biological discovery units.',
            backgroundImage: { desktopImage: m.innovationLab, altText: 'Lab interior' },
            featureCards: [
              { title: 'OAT & IIL R&D Centre', description: 'DSIR-approved joint venture with Japanese and Indian scientists.', iconOrImage: m.glanceResearch, isVisible: true },
              { title: 'Biological Discovery Unit', description: 'Dedicated microbial labs developing bio-pesticides and soil enhancers.', iconOrImage: m.solBiologicals, isVisible: true },
              { title: 'Technical Synthesis Plants', description: 'Integrated manufacturing at Chopanki and Dahej.', iconOrImage: m.glanceSynthesis, isVisible: true },
              { title: 'Formulation Facilities', description: '6 automated formulation units across India.', iconOrImage: m.glanceFormulation, isVisible: true },
            ],
          },
        ],
      },
      {
        title: 'Sustainability', slug: 'sustainability',
        seo: { metaTitle: 'Sustainability | Insecticides (India) Limited', metaDescription: 'Our ESG commitments across green chemistry and farmer safety.', ogImage: m.sustainabilityHero },
        sections: [
          {
            __component: 'sections.inner-hero-banner', sectionId: 'sustainability-hero', isVisible: true,
            badgeLabel: 'SUSTAINABILITY & CSR', title: 'Care for Community. Respect for Earth.',
            overlayStyle: 'forest-green', backgroundImage: { desktopImage: m.sustainabilityHero, altText: 'Sustainability' },
            breadcrumbs: [{ label: 'Home', url: '/', isVisible: true }, { label: 'Sustainability', url: '/sustainability', isVisible: true }],
          },
          {
            __component: 'sections.sustainability-section', sectionId: 'pillars', isVisible: true,
            eyebrow: 'ESG PILLARS', heading: 'Responsible Growth for Future Generations',
            description: 'Environmental stewardship, farmer safety education, and circular manufacturing practices.',
            bannerImage: { desktopImage: m.sustainabilityHero, altText: 'Green farming' },
            impactCards: [
              { title: 'Green Chemistry', description: 'Lower-dosage, targeted molecules and biological solutions.', isVisible: true },
              { title: 'Water & Waste Stewardship', description: 'Zero-liquid-discharge treatment protocols at major plants.', isVisible: true },
              { title: 'Farmer Safety Drives', description: 'Nationwide PPE and responsible spraying workshops.', isVisible: true },
              { title: 'Community Upliftment', description: 'Supporting rural schools, healthcare camps, and agronomy training.', isVisible: true },
            ],
            reportButton: { label: 'Download Sustainability Report FY 2025 (PDF)', url: '#sustainability-report-fy25', variant: 'secondary', isVisible: true },
          },
        ],
      },
      {
        title: 'Media & News', slug: 'media',
        seo: { metaTitle: 'Media, Press Releases & Blogs | Insecticides (India) Limited', metaDescription: 'Latest announcements, launches, events, and blogs.', ogImage: m.newsConference },
        sections: [
          {
            __component: 'sections.inner-hero-banner', sectionId: 'media-hero', isVisible: true,
            badgeLabel: 'MEDIA & INSIGHTS', title: 'Headlines, Press Releases & Stories',
            overlayStyle: 'agri-dark', backgroundImage: { desktopImage: m.newsConference, altText: 'Press conference' },
            breadcrumbs: [{ label: 'Home', url: '/', isVisible: true }, { label: 'Media', url: '/media', isVisible: true }],
          },
          {
            __component: 'sections.news-media-section', sectionId: 'newsroom', isVisible: true,
            eyebrow: 'NEWSROOM', heading: 'Latest Updates',
            subheading: 'Filter announcements, press releases, events, and expert agronomy blogs.',
            layout: 'grid', limit: 12, articles: blogDocs,
          },
          {
            __component: 'sections.faq-section', sectionId: 'media-faq', isVisible: true,
            eyebrow: 'HELP CENTER', heading: 'Media & Product FAQs',
            subtitle: 'Quick answers about our press releases, crop protection solutions, and farmer support.',
            faqs: [
              { question: 'How can journalists request official press kits or quotes?', answer: 'Submit an enquiry via the Contact page selecting Media, or write directly to info@insecticidesindia.com.', isVisible: true },
              { question: 'Can I edit or hide FAQs from the CMS without code changes?', answer: 'Yes — every FAQ item has an isVisible toggle and can be added, edited, reordered, or deleted inside Strapi Admin.', isVisible: true },
              { question: 'How do Draft & Published statuses work?', answer: 'Save edits in Draft first to review internally. Only Published entries appear on the live Next.js website.', isVisible: true },
            ],
          },
        ],
      },
      {
        title: 'Contact Us', slug: 'contact',
        seo: { metaTitle: 'Contact Us | Insecticides (India) Limited', metaDescription: 'Reach our corporate headquarters in Delhi NCR or submit an enquiry.', ogImage: m.farmerExpert },
        sections: [
          {
            __component: 'sections.inner-hero-banner', sectionId: 'contact-hero', isVisible: true,
            badgeLabel: 'GET IN TOUCH', title: 'We Are Here to Support Every Grower',
            overlayStyle: 'forest-green', backgroundImage: { desktopImage: m.farmerExpert, altText: 'Contact Insecticides India' },
            breadcrumbs: [{ label: 'Home', url: '/', isVisible: true }, { label: 'Contact Us', url: '/contact', isVisible: true }],
          },
          {
            __component: 'sections.contact-form-section', sectionId: 'contact-form', isVisible: true,
            eyebrow: 'CORPORATE HEADQUARTERS', heading: 'Connect With Insecticides (India)',
            subtitle: 'Have a product inquiry, partnership proposal, or career question? Send us a message directly.',
          },
        ],
      },
    ];

    for (const page of pagesSeed) {
      await upsertDoc(strapi, 'api::page.page', 'slug', page.slug, page, true);
      console.log(`  ✓ Page seeded & published: ${page.title} (slug: ${page.slug})`);
    }

    console.log('\n🎉 ALL Media, Categories, Products, Crop Solutions, Blogs, Board Members, and 9 Figma Pages seeded!');
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
