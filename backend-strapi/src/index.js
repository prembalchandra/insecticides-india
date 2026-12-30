'use strict';

/**
 * Strapi 5 Bootstrap:
 * 1. Automatically configures Public Role Permissions:
 *    - `find` & `findOne` on all public content types
 *    - `create` ONLY on `contact-submission`
 * 2. Seeds initial editable data into DB if empty (100% editable/deletable in Strapi Admin).
 */

const PUBLIC_READ_APIS = [
  'api::global-setting.global-setting',
  'api::page.page',
  'api::product.product',
  'api::product-category.product-category',
  'api::crop-solution.crop-solution',
  'api::blog-and-media.blog-and-media',
  'api::board-member.board-member',
];

async function configurePublicPermissions(strapi) {
  try {
    const publicRole = await strapi
      .query('plugin::users-permissions.role')
      .findOne({ where: { type: 'public' } });

    if (!publicRole) return;

    const actions = [];
    for (const apiUid of PUBLIC_READ_APIS) {
      actions.push(`${apiUid}.find`);
      if (apiUid !== 'api::global-setting.global-setting') {
        actions.push(`${apiUid}.findOne`);
      }
    }
    // Create-only for frontend enquiry form submissions
    actions.push('api::contact-submission.contact-submission.create');

    for (const action of actions) {
      const existing = await strapi
        .query('plugin::users-permissions.permission')
        .findOne({ where: { role: publicRole.id, action } });

      if (!existing) {
        await strapi.query('plugin::users-permissions.permission').create({
          data: { role: publicRole.id, action, enabled: true },
        });
      } else if (!existing.enabled) {
        await strapi.query('plugin::users-permissions.permission').update({
          where: { id: existing.id },
          data: { enabled: true },
        });
      }
    }
    strapi.log.info('✓ Public Role permissions configured (find/findOne read, create-only contact-submission).');
  } catch (err) {
    strapi.log.warn(`Public permissions bootstrap skipped: ${err.message}`);
  }
}

async function seedInitialContent(strapi) {
  try {
    // 1. Seed Global Setting (if empty)
    const existingGlobal = await strapi.documents('api::global-setting.global-setting').findFirst();
    if (!existingGlobal) {
      await strapi.documents('api::global-setting.global-setting').create({
        data: {
          siteName: 'Insecticides (India) Limited',
          footerDescription:
            'Innovating crop protection with science-driven agricultural solutions for healthier crops and sustainable farming.',
          copyrightText: '© 2026 Insecticides India. All Rights Reserved.',
          headerMenu: [
            {
              label: 'ABOUT US',
              url: '/about',
              isVisible: true,
              subLinks: [
                { label: 'Vision & Mission', url: '/about', isVisible: true },
                { label: 'Board of Directors', url: '/about/board-of-directors', isVisible: true },
                { label: 'Our Journey', url: '/about#journey', isVisible: true },
              ],
            },
            {
              label: 'SOLUTIONS',
              url: '/crop-solutions',
              isVisible: true,
              subLinks: [
                { label: 'All Products', url: '/products', isVisible: true },
                { label: 'Crop Solutions', url: '/crop-solutions', isVisible: true },
              ],
            },
            { label: 'R&D', url: '/r-and-d', isVisible: true, subLinks: [] },
            { label: 'SUSTAINABILITY', url: '/sustainability', isVisible: true, subLinks: [] },
            { label: 'MEDIA', url: '/media', isVisible: true, subLinks: [] },
          ],
          utilityLinks: [
            { label: 'ANNUAL REPORT FY25', url: '/about#reports', isVisible: true },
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
          footerColumns: [
            {
              heading: 'ABOUT US',
              isVisible: true,
              links: [
                { label: 'Brand IIL', url: '/about', isVisible: true },
                { label: 'Vision and Mission', url: '/about#vision', isVisible: true },
                { label: 'Board of Directors', url: '/about/board-of-directors', isVisible: true },
              ],
            },
            {
              heading: 'OUR BUSINESS',
              isVisible: true,
              links: [
                { label: 'Products', url: '/products', isVisible: true },
                { label: 'Crop Solutions', url: '/crop-solutions', isVisible: true },
                { label: 'R&D', url: '/r-and-d', isVisible: true },
              ],
            },
            {
              heading: 'QUICK LINKS',
              isVisible: true,
              links: [
                { label: 'Careers', url: '/contact?inquiry=Careers', isVisible: true },
                { label: 'Contact Us', url: '/contact', isVisible: true },
                { label: 'Media', url: '/media', isVisible: true },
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
          defaultSeo: {
            metaTitle: 'Insecticides (India) Limited — Protecting Crops, Empowering Farmers',
            metaDescription: 'Science-backed crop protection, herbicides, fungicides, and biological solutions from Insecticides (India) Limited.',
          },
        },
      });
      strapi.log.info('✓ Seeded Global Setting.');
    }

    // 2. Seed Product Categories
    const existingCats = await strapi.documents('api::product-category.product-category').findMany({ limit: 1 });
    if (existingCats.length === 0) {
      for (const cat of [
        { name: 'Insecticides', slug: 'insecticides', description: 'Targeted pest protection solutions.', displayOrder: 1 },
        { name: 'Herbicides', slug: 'herbicides', description: 'Pre- and post-emergence weed control.', displayOrder: 2 },
        { name: 'Fungicides', slug: 'fungicides', description: 'Preventive and curative disease management.', displayOrder: 3 },
        { name: 'Biologicals', slug: 'biologicals', description: 'Eco-friendly soil and plant nutrition.', displayOrder: 4 },
        { name: 'Plant Growth Regulators', slug: 'pgr', description: 'Balanced vigor and yield enhancers.', displayOrder: 5 },
      ]) {
        await strapi.documents('api::product-category.product-category').create({
          data: { ...cat, isVisible: true },
          status: 'published',
        });
      }
      strapi.log.info('✓ Seeded 5 Product Categories.');
    }

    // 3. Seed Sample Home Page with Dynamic Zone & isVisible toggles
    const existingHome = await strapi.documents('api::page.page').findFirst({ filters: { slug: 'home' } });
    if (!existingHome) {
      await strapi.documents('api::page.page').create({
        data: {
          title: 'Home',
          slug: 'home',
          seo: {
            metaTitle: 'Insecticides (India) Limited — Building a Stronger Future for Farmers',
            metaDescription: 'Science-backed protection for better harvests under the trusted Tractor Brand.',
          },
          sections: [
            {
              __component: 'sections.hero-banner',
              sectionId: 'hero',
              isVisible: true,
              slides: [
                {
                  heading: 'Building a Stronger Future for Farmers',
                  subheading: 'Science-backed protection for better harvests.',
                  ctaButton: { label: 'EXPLORE SOLUTIONS', url: '/products', variant: 'primary', isVisible: true },
                  isVisible: true,
                },
              ],
            },
            {
              __component: 'sections.about-intro',
              sectionId: 'about-intro',
              isVisible: true,
              tagline: 'ABOUT IIL',
              heading: 'Protecting Crops, Empowering Farmers',
              description:
                'Insecticides (India) Ltd. is committed to fortify Agriculture with a highly productive and progressive vision to make Farmers prosperous. Founded in 2001, IIL manufactures over 130 formulation products and 20+ technical products.',
              ctaButton: { label: 'EXPLORE MORE', url: '/about', variant: 'primary', isVisible: true },
              highlights: [
                { value: '130+ Formulation Products' },
                { value: '20+ Technical Products' },
                { value: '7.5M+ Farmers Reached' },
              ],
            },
            {
              __component: 'sections.stats-counter',
              sectionId: 'impact',
              isVisible: true,
              heading: 'Impact in Numbers',
              theme: 'light',
              stats: [
                { number: '130', suffix: '+', label: 'Formulation', isVisible: true },
                { number: '20', suffix: '+', label: 'Technical', isVisible: true },
                { number: '27', suffix: '', label: 'Patents', isVisible: true },
                { number: '22', suffix: '+', label: 'Country Reached', isVisible: true },
                { number: '70', suffix: 'K+', label: 'Retailers', isVisible: true },
                { number: '7.5', suffix: 'M+', label: 'Farmers Reach', isVisible: true },
              ],
            },
            {
              __component: 'sections.cta-banner',
              sectionId: 'career-cta',
              isVisible: true,
              variant: 'green-field',
              heading: 'Science-Driven Solutions for Agriculture',
              subheading: 'Join our mission to empower millions of Indian growers.',
              ctaButton: { label: 'EXPLORE CAREER', url: '/contact?inquiry=Careers', variant: 'secondary', isVisible: true },
            },
          ],
        },
        status: 'published',
      });
      strapi.log.info('✓ Seeded Home Page (Dynamic Zone).');
    }

    // 4. Seed Sample Board of Directors Page
    const existingBoardPage = await strapi.documents('api::page.page').findFirst({ filters: { slug: 'board-of-directors' } });
    if (!existingBoardPage) {
      await strapi.documents('api::page.page').create({
        data: {
          title: 'Board of Directors',
          slug: 'board-of-directors',
          seo: {
            metaTitle: 'Board of Directors | Insecticides (India) Limited',
            metaDescription: 'Leadership driving corporate governance and strategic progress.',
          },
          sections: [
            {
              __component: 'sections.inner-hero-banner',
              sectionId: 'board-hero',
              isVisible: true,
              badgeLabel: 'BOARD OF DIRECTORS',
              title: 'Leadership That Drives Progress',
              overlayStyle: 'boardroom',
              breadcrumbs: [
                { label: 'Home', url: '/', isVisible: true },
                { label: 'About Us', url: '/about', isVisible: true },
                { label: 'Board of Directors', url: '/about/board-of-directors', isVisible: true },
              ],
            },
            {
              __component: 'sections.board-directors-grid',
              sectionId: 'directors-grid',
              isVisible: true,
              heading: 'Meet Our Board of Directors',
              subtitle:
                'A team of experienced leaders bringing together industry expertise, strategic vision and a commitment to responsible corporate governance.',
              ctaLabel: 'READ MORE',
            },
          ],
        },
        status: 'published',
      });
      strapi.log.info('✓ Seeded Board of Directors Page.');
    }

    // 5. Seed Board Members (sample 3 core promoters if empty)
    const existingMembers = await strapi.documents('api::board-member.board-member').findMany({ limit: 1 });
    if (existingMembers.length === 0) {
      for (const m of [
        {
          name: 'Mr. H.C. Aggarwal',
          slug: 'hc-aggarwal',
          role: 'Chairman',
          category: 'Executive',
          order: 1,
          shortBio: 'Mr. Hari Chand Aggarwal is the Chairman & Whole-time Director and promoter of the Company',
          fullBio:
            'Mr. Hari Chand Aggarwal is the Chairman & Whole-time Director and promoter of the Company; he has established IIL along with his son Rajesh Kumar Aggarwal, Managing Director of the Company and started the operations of the Company in 2002. He has experience of more than 5 decades in the Agro-chemical Industry.',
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
            'Mr. Rajesh Kumar Aggarwal leads Insecticides (India) Limited with over 30 years of experience, pioneering backward integration, Japanese collaborations, and the Tractor Brand portfolio reaching 7.5M+ farmers.',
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
            'Mr. Sanskar Aggarwal drives brand building, digital transformation, international business expansion, and sustainability initiatives across Insecticides (India) Limited.',
          committees: ['Risk Management Committee'],
        },
      ]) {
        await strapi.documents('api::board-member.board-member').create({ data: m, status: 'published' });
      }
      strapi.log.info('✓ Seeded Board Members.');
    }
  } catch (err) {
    strapi.log.warn(`Seed bootstrap note: ${err.message}`);
  }
}

module.exports = {
  register() {},
  async bootstrap({ strapi }) {
    await configurePublicPermissions(strapi);
    await seedInitialContent(strapi);
    strapi.log.info('Insecticides (India) Strapi 5 CMS initialized.');
  },
};
