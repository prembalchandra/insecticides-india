/**
 * Curated Seed Data for Insecticides (India) Limited
 * Mirrors the Strapi 5 Headless CMS Dynamic Zone & Collection schemas 1:1.
 * Used as fallback when the local Strapi 5 MySQL server is offline,
 * and imported by backend-strapi/scripts/seed.js to populate Strapi.
 */

export const fallbackGlobalSettings = {
  siteName: 'Insecticides (India) Limited',
  anniversaryText: '25',
  socialLinks: [
    { platform: 'facebook', url: 'https://www.facebook.com/insecticidesindia', label: 'Facebook' },
    { platform: 'twitter', url: 'https://twitter.com/IIL_Tractor', label: 'X (Twitter)' },
    { platform: 'linkedin', url: 'https://www.linkedin.com/company/insecticides-india-limited', label: 'LinkedIn' },
    { platform: 'youtube', url: 'https://www.youtube.com/user/insecticidesindia', label: 'YouTube' },
    { platform: 'instagram', url: 'https://www.instagram.com/insecticidesindialtd', label: 'Instagram' },
  ],
  utilityLinks: [
    { label: 'ANNUAL REPORT FY25', href: '/about#reports', isExternal: false },
    { label: 'DOWNLOAD APP', href: '/contact#app', isExternal: false },
    { label: 'SUSTAINABILITY REPORT FY 2025', href: '/sustainability#report', isExternal: false },
  ],
  contactTabLabel: 'CONTACT',
  contactTabHref: '/contact',
  navItems: [
    {
      label: 'ABOUT US',
      href: '/about',
      isDropdown: true,
      children: [
        { label: 'Vision & Mission', href: '/about' },
        { label: 'Board of Directors', href: '/about/board-of-directors' },
        { label: 'Our Journey', href: '/about#journey' },
        { label: 'Tractor Brand', href: '/products' },
        { label: 'Collaborations & Tie-ups', href: '/#collaborations' },
      ],
    },
    {
      label: 'OUR BUSINESS',
      href: '/products',
      isDropdown: true,
      children: [
        { label: 'Domestic Business', href: '/products' },
        { label: 'International Business', href: '/about#global' },
        { label: 'Institutional & B2B', href: '/contact?inquiry=Dealer+%2F+Distributor' },
      ],
    },
    {
      label: 'SOLUTIONS',
      href: '/crop-solutions',
      isDropdown: true,
      children: [
        { label: 'All Products', href: '/products' },
        { label: 'Crop Solutions', href: '/crop-solutions' },
        { label: 'Insecticides', href: '/products?category=Insecticides' },
        { label: 'Herbicides', href: '/products?category=Herbicides' },
        { label: 'Fungicides', href: '/products?category=Fungicides' },
        { label: 'Biologicals / PGR', href: '/products?category=Biologicals' },
      ],
    },
    {
      label: 'R&D',
      href: '/r-and-d',
      isDropdown: true,
      children: [
        { label: 'Innovation Overview', href: '/r-and-d' },
        { label: 'OAT & IIL R&D Centre', href: '/r-and-d#oat-centre' },
        { label: 'Biological Research', href: '/r-and-d#biologicals' },
      ],
    },
    {
      label: 'MANUFACTURING',
      href: '/r-and-d#manufacturing',
      isDropdown: true,
      children: [
        { label: 'Technical Synthesis Plants', href: '/r-and-d#manufacturing' },
        { label: 'Formulation Facilities', href: '/r-and-d#manufacturing' },
      ],
    },
    {
      label: 'CARE FOR COMMUNITY',
      href: '/sustainability',
      isDropdown: true,
      children: [
        { label: 'Sustainability Overview', href: '/sustainability' },
        { label: 'Farmer Awareness', href: '/sustainability#pillars' },
        { label: 'Green Chemistry', href: '/sustainability#report' },
      ],
    },
    {
      label: "INVESTOR'S DESK",
      href: '/about/board-of-directors',
      isDropdown: true,
      children: [
        { label: 'Board of Directors', href: '/about/board-of-directors' },
        { label: 'Governance Committees', href: '/about/board-of-directors#governance' },
        { label: 'Press Releases & Media', href: '/media' },
      ],
    },
  ],
  headerCtaLabel: 'CAREER',
  headerCtaHref: '/contact?inquiry=Careers',
  footerDescription:
    'Innovating crop protection with science-driven agricultural solutions for healthier crops and sustainable farming.',
  footerOfficeHeading: 'OUR OFFICE',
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
  footerColumns: [
    {
      heading: 'ABOUT US',
      links: [
        { label: 'Brand IIL', href: '/about' },
        { label: 'Vision and Mission', href: '/about#vision' },
        { label: 'Our Journey', href: '/about#journey' },
        { label: 'Tractor Brand', href: '/products' },
        { label: 'Board of Directors', href: '/about/board-of-directors' },
      ],
    },
    {
      heading: 'OUR BUSINESS',
      links: [
        { label: 'Domestic', href: '/products' },
        { label: 'International', href: '/about#global' },
        { label: 'R&D', href: '/r-and-d' },
        { label: 'Manufacturing', href: '/r-and-d#manufacturing' },
      ],
    },
    {
      heading: 'QUICK LINKS',
      links: [
        { label: 'Careers', href: '/contact?inquiry=Careers' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Media', href: '/media' },
        { label: 'Press Release', href: '/media?category=Press+Release' },
        { label: 'Blogs', href: '/media?category=Blog' },
      ],
    },
  ],
  copyrightText: '© 2026 Insecticides India. All Rights Reserved.',
  defaultSeo: {
    metaTitle: 'Insecticides (India) Limited — Protecting Crops, Empowering Farmers',
    metaDescription:
      'Science-backed crop protection, herbicides, fungicides, and biological solutions from Insecticides (India) Limited under the trusted Tractor Brand.',
  },
};

export const fallbackBoardMembers = [
  {
    id: 1,
    name: 'Mr. H.C. Aggarwal',
    slug: 'hc-aggarwal',
    role: 'Chairman',
    category: 'Executive',
    order: 1,
    shortBio:
      'Mr. Hari Chand Aggarwal is the Chairman & Whole-time Director and promoter of the Company',
    fullBio:
      'Mr. Hari Chand Aggarwal is the Chairman & Whole-time Director and promoter of the Company; he has established IIL along with his son Rajesh Kumar Aggarwal, Managing Director of the Company and started the operations of the Company in 2002. He has experience of more than 5 decades in the Agro-chemical Industry. He is actively engaged in management of the Company since inception and helped the Company to grow extensively over the period of time. He is playing vital role in formulation business strategies and effective implementation of the same. His leadership abilities have been instrumental in leading the core team of the IIL.',
    photo: { url: '/images/directors/hc-aggarwal.webp' },
    committees: ['Corporate Social Responsibility Committee', 'Risk Management Committee'],
  },
  {
    id: 2,
    name: 'Mr. Rajesh Aggarwal',
    slug: 'rajesh-aggarwal',
    role: 'Managing Director',
    category: 'Executive',
    order: 2,
    shortBio:
      'Mr. Rajesh Kumar Aggarwal is a name to recon with in the crop protection & nutrition industry with over 30 years of experience.',
    fullBio:
      'Mr. Rajesh Kumar Aggarwal is a name to reckon with in the crop protection & nutrition industry with over 30 years of experience. As Managing Director of Insecticides (India) Limited, he spearheaded the transformation of IIL into one of India’s premier agrochemical companies through backward integration, technical synthesis, strategic Japanese collaborations with Nissan Chemical and OAT Agrio, and the expansion of the iconic Tractor Brand portfolio reaching over 7.5 million farmers.',
    photo: { url: '/images/directors/rajesh-aggarwal.webp' },
    committees: ['Audit Committee (Invitee)', 'Stakeholders Relationship Committee', 'CSR Committee'],
  },
  {
    id: 3,
    name: 'Mr. Sanskar Aggarwal',
    slug: 'sanskar-aggarwal',
    role: 'Whole Time Director',
    category: 'Executive',
    order: 3,
    shortBio:
      'Mr. Sanskar Aggarwal born into a family of passionate leader, joined his family business,',
    fullBio:
      'Mr. Sanskar Aggarwal, born into a family of passionate leaders, joined the family business with a modern strategic outlook focused on brand building, digital transformation, international business expansion, and next-generation crop protection formulations. He actively drives sustainability initiatives, farmer connect campaigns, and young leadership development across the organization.',
    photo: { url: '/images/directors/sanskar-aggarwal.webp' },
    committees: ['Risk Management Committee', 'Executive Leadership Team'],
  },
  {
    id: 4,
    name: 'Mr. Anil Kumar Goyal',
    slug: 'anil-kumar-goyal',
    role: 'Whole Time Director',
    category: 'Executive',
    order: 4,
    shortBio:
      'Mr. Anil Kumar Goyal has a distinguished corporate career of 36 years.',
    fullBio:
      'Mr. Anil Kumar Goyal has a distinguished corporate career spanning over 36 years across operations, corporate governance, finance, and strategic manufacturing excellence. He plays a key role in strengthening operational controls, plant productivity, regulatory compliance, and supply chain efficiency across IIL’s manufacturing units.',
    photo: { url: '/images/directors/anil-kumar-goyal.webp' },
    committees: ['Stakeholders Relationship Committee', 'Finance Committee'],
  },
  {
    id: 5,
    name: 'Mrs. Praveen Gupta',
    slug: 'praveen-gupta',
    role: 'Independent Women Director',
    category: 'Independent',
    order: 5,
    shortBio:
      'Mrs. Praveen Gupta, holds Bachelors Degree in Commerce from University of',
    fullBio:
      'Mrs. Praveen Gupta holds a Bachelor’s Degree in Commerce from the University of Delhi and brings deep expertise in corporate governance, financial oversight, and community welfare initiatives. As Independent Women Director, she champions inclusive governance, ethical business conduct, and stakeholder accountability across the Board.',
    photo: { url: '/images/directors/praveen-gupta.webp' },
    committees: ['Nomination & Remuneration Committee', 'Audit Committee'],
  },
  {
    id: 6,
    name: 'Mr. Anil Kumar Bhatia',
    slug: 'anil-kumar-bhatia',
    role: 'Lead Independent Director',
    category: 'Independent',
    order: 6,
    shortBio:
      'Mr. Anil Kumar Bhatia a distinguished banker who retired from Punjab',
    fullBio:
      'Mr. Anil Kumar Bhatia is a distinguished banker who retired from Punjab National Bank with extensive experience in credit risk management, corporate finance, banking compliance, and board advisory. As Lead Independent Director, he strengthens independent oversight and guides long-term financial prudence.',
    photo: { url: '/images/directors/anil-kumar-bhatia.webp' },
    committees: ['Audit Committee (Chairperson)', 'Nomination & Remuneration Committee'],
  },
  {
    id: 7,
    name: 'Mr. Supratim Bandyopadhyay',
    slug: 'supratim-bandyopadhyay',
    role: 'Independent Director',
    category: 'Independent',
    order: 7,
    shortBio:
      'Mr. Supratim Bandyopadhyay, a Member of the Institute of Chartered Accountant,',
    fullBio:
      'Mr. Supratim Bandyopadhyay is a Member of the Institute of Chartered Accountants of India and former Chairman of the Pension Fund Regulatory and Development Authority (PFRDA). He brings decades of leadership in institutional finance, regulatory governance, insurance, and risk frameworks.',
    photo: { url: '/images/directors/supratim-bandyopadhyay.webp' },
    committees: ['Audit Committee', 'Risk Management Committee'],
  },
  {
    id: 8,
    name: 'Mr. Shyam Lal Bansal',
    slug: 'shyam-lal-bansal',
    role: 'Independent Director',
    category: 'Independent',
    order: 8,
    shortBio:
      'Mr. Shyam Lal Bansal is a seasoned and accomplished banker with a',
    fullBio:
      'Mr. Shyam Lal Bansal is a seasoned and accomplished banker and former Chairman & Managing Director of Oriental Bank of Commerce. With decades of leadership in Indian banking and capital markets, he advises the Board on governance, strategic growth, and risk management.',
    photo: { url: '/images/directors/shyam-lal-bansal.webp' },
    committees: ['Nomination & Remuneration Committee (Chairperson)', 'CSR Committee'],
  },
  {
    id: 9,
    name: 'Mr. Veerabhadram Garimella',
    slug: 'veerabhadram-garimella',
    role: 'Independent Director (Additional)',
    category: 'Independent',
    order: 9,
    shortBio:
      'Mr. Veerabhadram Garimella is a veteran leader in the agrochemical and Agri-input sector.',
    fullBio:
      'Mr. Veerabhadram Garimella is a veteran leader in the agrochemical and agri-input sector with over 40 years of hands-on leadership across product commercialization, farmer advisory ecosystems, global partnerships, and strategic business transformation.',
    photo: { url: '/images/directors/veerabhadram-garimella.webp' },
    committees: ['Strategy & Business Advisory'],
  },
];

export const fallbackProducts = [
  {
    id: 1,
    name: 'SPARCLE',
    slug: 'sparcle',
    category: 'Insecticides',
    brandTag: 'Tractor Brand',
    technicalName: 'Corteva Collaboration — Paddy BPH Specialist',
    shortDescription:
      'Revolutionary broad-spectrum insecticide engineered for paddy farmers to control Brown Plant Hopper (BPH) and safeguard yields.',
    description:
      'Launched in strategic collaboration with Corteva Agriscience, SPARCLE delivers rapid knockdown and extended residual protection against Brown Plant Hopper (BPH) in rice crops while maintaining strong crop safety.',
    image: { url: '/images/sections/sol-insecticides.webp' },
    dosage: '100–120 ml / acre',
    modeOfAction: 'Systemic & Contact with rapid feeding cessation',
    targetCrops: ['Paddy (Rice)'],
    targetPests: ['Brown Plant Hopper (BPH)', 'White-Backed Plant Hopper'],
    packSizes: ['100 ml', '250 ml', '500 ml', '1 L'],
    partnerName: 'Corteva Agriscience',
    isFeatured: true,
    safetyNote: 'Always wear protective gear and follow label instructions before spraying.',
  },
  {
    id: 2,
    name: 'Shinwa',
    slug: 'shinwa',
    category: 'Insecticides',
    brandTag: 'Tractor Brand',
    technicalName: 'Fluxametamide 10% EC',
    shortDescription:
      'Advanced Japanese-technology insecticide delivering powerful control against thrips, mites, and borers in vegetable and field crops.',
    description:
      'Introduced in partnership with Nissan Chemical Corporation, Japan, Shinwa offers quick translaminar action against chewing and sucking pests including thrips, fruit borers, aphids, and mites.',
    image: { url: '/images/sections/sol-fungicides.webp' },
    dosage: '160 ml / acre',
    modeOfAction: 'Unique GABA-gated chloride channel blocker with translaminar action',
    targetCrops: ['Chilli', 'Tomato', 'Okra', 'Brinjal', 'Cotton'],
    targetPests: ['Thrips', 'Shoot & Fruit Borer', 'Mites', 'Whitefly'],
    packSizes: ['80 ml', '160 ml', '400 ml', '800 ml'],
    partnerName: 'Nissan Chemical Corporation, Japan',
    isFeatured: true,
    safetyNote: 'Avoid spraying during peak bee foraging hours.',
  },
  {
    id: 3,
    name: 'Altair',
    slug: 'altair',
    category: 'Herbicides',
    brandTag: 'Tractor Brand',
    technicalName: 'Metazosulfuron 33% WG',
    shortDescription:
      'Patented Japanese pre-emergent paddy herbicide providing 40–50 days of clean field protection from early weed competition.',
    description:
      'Developed by Nissan Chemical Corporation, Japan and launched in India by IIL, Altair forms a gentle protective barrier 0–3 days post-transplanting to suppress grasses, sedges, and broadleaf weeds.',
    image: { url: '/images/sections/news-paddy.webp' },
    dosage: '100 g / acre',
    modeOfAction: 'Pre-emergence ALS-inhibitor soil barrier',
    targetCrops: ['Transplanted Paddy'],
    targetPests: ['Grasses', 'Sedges', 'Broad-leaf Weeds'],
    packSizes: ['100 g', '250 g'],
    partnerName: 'Nissan Chemical Corporation, Japan',
    isFeatured: true,
    safetyNote: 'Maintain standing water of 2–3 cm for 4–5 days after application.',
  },
  {
    id: 4,
    name: 'Hachiman',
    slug: 'hachiman',
    category: 'Herbicides',
    brandTag: 'Tractor Brand',
    technicalName: 'Quizalofop Ethyl 7.5% + Imazethapyr 15% EC',
    shortDescription:
      'Dual-action post-emergence herbicide controlling both narrow-leaf and broad-leaf weeds simultaneously in soybean and pulses.',
    description:
      'Co-developed with Nissan Chemical, Japan, Hachiman simplifies weed management in soybean, groundnut, and pulse crops with a single well-timed spray.',
    image: { url: '/images/sections/sol-herbicides.webp' },
    dosage: '400 ml / acre',
    modeOfAction: 'Dual-action systemic post-emergence weed control',
    targetCrops: ['Soybean', 'Groundnut', 'Moong', 'Urad'],
    targetPests: ['Narrow-leaf Weeds', 'Broad-leaf Weeds'],
    packSizes: ['200 ml', '400 ml', '800 ml', '1 L'],
    partnerName: 'Nissan Chemical Corporation, Japan',
    isFeatured: true,
    safetyNote: 'Apply at the 2–4 leaf stage of weeds with adequate soil moisture.',
  },
  {
    id: 5,
    name: 'Torry',
    slug: 'torry',
    category: 'Herbicides',
    brandTag: 'Tractor Brand',
    technicalName: 'Tembotrione 34.4% SC',
    shortDescription:
      'Selective systemic post-emergence herbicide crafted for rapid bleaching and elimination of stubborn weeds in maize.',
    description:
      'Torry interrupts chlorophyll synthesis in competing weeds, keeping maize fields clean during the most critical vegetative yield-forming phase.',
    image: { url: '/images/sections/crop-wheat.webp' },
    dosage: '115 ml / acre',
    modeOfAction: 'HPPD inhibitor causing rapid weed bleaching',
    targetCrops: ['Maize'],
    targetPests: ['Broad-leaf Weeds', 'Grassy Weeds'],
    packSizes: ['115 ml', '230 ml', '460 ml'],
    partnerName: 'IIL R&D',
    isFeatured: false,
    safetyNote: 'Use recommended surfactant for optimal weed uptake.',
  },
  {
    id: 6,
    name: 'Green Label',
    slug: 'green-label',
    category: 'Herbicides',
    brandTag: 'Tractor Brand',
    technicalName: 'Bispyribac Sodium 10% SC',
    shortDescription:
      'Trusted broad-spectrum systemic herbicide tailored for rice growers to control grasses, sedges, and broadleaf weeds.',
    description:
      'A flagship Tractor Brand herbicide delivering flexible application timing across direct-seeded and transplanted paddy ecosystems.',
    image: { url: '/images/sections/sol-biologicals.webp' },
    dosage: '80–100 ml / acre',
    modeOfAction: 'Selective systemic ALS inhibitor',
    targetCrops: ['Paddy (Rice)'],
    targetPests: ['Echinochloa spp.', 'Sedges', 'Broad-leaf Weeds'],
    packSizes: ['100 ml', '200 ml', '500 ml', '1 L'],
    partnerName: 'IIL Flagship',
    isFeatured: true,
    safetyNote: 'Drain excess water before foliar application and re-flood after 2–3 days.',
  },
  {
    id: 7,
    name: 'Sofia',
    slug: 'sofia',
    category: 'Fungicides',
    brandTag: 'Tractor Brand',
    technicalName: 'Hexaconazole 4% + Zineb 68% WP',
    shortDescription:
      'Broad-spectrum protective and curative fungicide safeguarding paddy, fruits, and vegetables from sheath blight and leaf spots.',
    description:
      'Combining systemic triazole action with multi-site contact protection, Sofia actively prevents resistance buildup while keeping foliage vibrant.',
    image: { url: '/images/sections/crop-cotton.webp' },
    dosage: '400–500 g / acre',
    modeOfAction: 'Dual protective and curative systemic + contact fungicide',
    targetCrops: ['Paddy', 'Apple', 'Potato', 'Tomato', 'Chilli'],
    targetPests: ['Sheath Blight', 'Leaf Spot', 'Powdery Mildew'],
    packSizes: ['250 g', '500 g', '1 kg'],
    partnerName: 'IIL Flagship',
    isFeatured: true,
    safetyNote: 'Store in a cool, dry place away from food and feed.',
  },
  {
    id: 8,
    name: 'Kayakalp',
    slug: 'kayakalp',
    category: 'Biologicals',
    brandTag: 'Tractor Brand Bio',
    technicalName: 'Microbial Soil Enrichment & Bio-Nutrition',
    shortDescription:
      'Biological soil health enhancer promoting stronger root architecture, nutrient mobilization, and sustainable crop vigor.',
    description:
      'Engineered by IIL’s Biological R&D unit, Kayakalp nurtures beneficial soil microflora to elevate nutrient efficiency and long-term soil resilience.',
    image: { url: '/images/sections/together-field.webp' },
    dosage: '4 kg / acre (Soil application)',
    modeOfAction: 'Beneficial microbial root-zone colonization',
    targetCrops: ['Wheat', 'Paddy', 'Sugarcane', 'Vegetables', 'Orchards'],
    targetPests: ['Soil fatigue', 'Poor root vigor'],
    packSizes: ['1 kg', '4 kg'],
    partnerName: 'IIL Biological R&D',
    isFeatured: true,
    safetyNote: 'Compatible with organic farming practices; avoid mixing directly with bactericides.',
  },
];

export const fallbackCropSolutions = [
  {
    id: 1,
    cropName: 'Paddy (Rice)',
    slug: 'paddy',
    season: 'Kharif',
    summary:
      'Complete seed-to-harvest protection against weeds, BPH, stem borer, and sheath blight for higher grain yield.',
    image: { url: '/images/sections/news-paddy.webp' },
    commonPests: ['Brown Plant Hopper (BPH)', 'Stem Borer', 'Leaf Folder', 'Sheath Blight', 'Echinochloa'],
    applicationStages: [
      { stage: '0–3 DAT', recommendation: 'Apply Altair for clean pre-emergent weed control.' },
      { stage: '20–25 DAT', recommendation: 'Use Green Label for broad-spectrum post-emergence weed protection.' },
      { stage: '45–60 DAT', recommendation: 'Spray SPARCLE to halt Brown Plant Hopper and safeguard panicles.' },
      { stage: 'Booting', recommendation: 'Protect grain quality with Sofia against sheath blight.' },
    ],
  },
  {
    id: 2,
    cropName: 'Soybean & Pulses',
    slug: 'soybean-pulses',
    season: 'Kharif',
    summary:
      'Dual-action weed management and sucking pest defense built for India’s central rain-fed farming belts.',
    image: { url: '/images/sections/farmer-expert.webp' },
    commonPests: ['Grassy Weeds', 'Broad-leaf Weeds', 'Girdle Beetle', 'Whitefly'],
    applicationStages: [
      { stage: '15–20 DAS', recommendation: 'Spray Hachiman for simultaneous narrow and broad-leaf weed control.' },
      { stage: '35–45 DAS', recommendation: 'Enrich plant health with Kayakalp soil conditioning.' },
    ],
  },
  {
    id: 3,
    cropName: 'Wheat',
    slug: 'wheat',
    season: 'Rabi',
    summary:
      'Integrated winter nutrition, weed suppression, and fungal resilience for plump, high-weight golden harvests.',
    image: { url: '/images/sections/crop-wheat.webp' },
    commonPests: ['Phalaris minor', 'Yellow Rust', 'Aphids', 'Broad-leaf Weeds'],
    applicationStages: [
      { stage: 'Sowing', recommendation: 'Apply Kayakalp for active rhizosphere establishment.' },
      { stage: '30–35 DAS', recommendation: 'Targeted herbicide spray to keep crop weed-free.' },
      { stage: 'Earhead', recommendation: 'Preventive fungicide protection against rust and blight.' },
    ],
  },
  {
    id: 4,
    cropName: 'Vegetables (Chilli & Tomato)',
    slug: 'vegetables',
    season: 'Zaid',
    summary:
      'Precision low-residue chemistry designed for high-value horticulture facing thrips, mites, and fruit borers.',
    image: { url: '/images/sections/sol-biologicals.webp' },
    commonPests: ['Thrips', 'Mites', 'Fruit Borer', 'Whitefly', 'Leaf Spot'],
    applicationStages: [
      { stage: 'Vegetative', recommendation: 'Spray Shinwa for swift translaminar control of thrips and mites.' },
      { stage: 'Flowering', recommendation: 'Protect foliage with Sofia against fungal leaf spot.' },
    ],
  },
  {
    id: 5,
    cropName: 'Cotton',
    slug: 'cotton',
    season: 'Kharif',
    summary:
      'Resilient boll and foliage defense protecting fiber quality against sucking pest complexes.',
    image: { url: '/images/sections/crop-cotton.webp' },
    commonPests: ['Thrips', 'Jassids', 'Whitefly', 'Pink Bollworm'],
    applicationStages: [
      { stage: '30–40 DAS', recommendation: 'Monitor and protect early flush with targeted insecticides.' },
      { stage: 'Square Formation', recommendation: 'Rotate mode of action with Shinwa to preserve efficacy.' },
    ],
  },
  {
    id: 6,
    cropName: 'Maize',
    slug: 'maize',
    season: 'Kharif',
    summary:
      'Selective herbicide technology keeping maize rows clean during peak sunlight and nitrogen absorption.',
    image: { url: '/images/sections/together-field.webp' },
    commonPests: ['Broad-leaf Weeds', 'Grassy Weeds', 'Fall Armyworm'],
    applicationStages: [
      { stage: '15–20 DAS', recommendation: 'Apply Torry post-emergence for rapid weed elimination.' },
    ],
  },
];

export const fallbackBlogs = [
  {
    id: 1,
    title:
      'Insecticides (India) Limited Partners with Corteva Agriscience to Launch “SPARCLE” – A Revolutionary Insecticide for Paddy Farmers',
    slug: 'iil-corteva-sparcle-launch',
    category: 'Press Release',
    publishedDate: '2025-08-18',
    author: 'IIL Corporate Communications',
    readTime: '4 min read',
    excerpt:
      'Combining Corteva’s global R&D innovation with IIL’s nationwide Tractor Brand distribution to defend Indian paddy against Brown Plant Hopper.',
    content:
      'Insecticides (India) Limited (IIL) has announced a landmark collaboration with Corteva Agriscience to introduce SPARCLE, a next-generation insecticide designed to combat Brown Plant Hopper (BPH) in rice crops across India. The launch reflects IIL’s ongoing commitment to delivering world-class crop protection solutions tailored to Indian agronomic conditions.',
    coverImage: { url: '/images/sections/news-paddy.webp' },
  },
  {
    id: 2,
    title:
      'Insecticides (India) Limited (IIL) Launches Altair in Collaboration with Nissan Chemical Corporation, Japan: Latest Technology Pre-Emergent Herbicide for Paddy',
    slug: 'iil-nissan-altair-launch',
    category: 'Press Release',
    publishedDate: '2025-05-12',
    author: 'IIL Corporate Communications',
    readTime: '5 min read',
    excerpt:
      'Altair introduces patented Japanese Metazosulfuron chemistry giving rice farmers 40–50 days of reliable early-stage weed suppression.',
    content:
      'Building on over a decade of partnership with Nissan Chemical Corporation, Japan, IIL launched Altair, a patented pre-emergent herbicide engineered specifically for Indian transplanted paddy. Applied 0–3 days after transplanting, Altair helps reduce manual weeding labor while preserving crop safety.',
    coverImage: { url: '/images/sections/news-conference.webp' },
  },
  {
    id: 3,
    title:
      'IIL Partners with Rural Agricultural Universities for Safe Spraying & Integrated Pest Management Drives',
    slug: 'iil-safe-spraying-community-drive',
    category: 'Event',
    publishedDate: '2025-03-22',
    author: 'CSR & Agronomy Team',
    readTime: '3 min read',
    excerpt:
      'Over 12,000 farmers participated in live field demonstrations highlighting responsible application and soil health practices.',
    content:
      'As part of its Care for Community mission, Insecticides (India) Limited conducted hands-on training workshops across Rajasthan, Punjab, Gujarat, and Andhra Pradesh to educate growers on personal protective equipment, dosage precision, and IPM practices.',
    coverImage: { url: '/images/sections/news-community.webp' },
  },
  {
    id: 4,
    title: 'How Japanese Chemistry is Shaping Sustainable Crop Protection in India',
    slug: 'japanese-chemistry-sustainable-agriculture',
    category: 'Blog',
    publishedDate: '2025-02-09',
    author: 'OAT & IIL R&D Desk',
    readTime: '6 min read',
    excerpt:
      'Inside the Chopanki R&D Centre where Indian and Japanese scientists co-create low-residue, high-efficacy crop protection molecules.',
    content:
      'Joint discovery between OAT Agrio Co. and Insecticides (India) Limited focuses on next-generation active ingredients characterized by lower dosage requirements, improved environmental profiles, and targeted pest selectivity.',
    coverImage: { url: '/images/sections/innovation-lab.webp' },
  },
];

export const fallbackPages = {
  home: {
    title: 'Home',
    slug: 'home',
    seo: {
      metaTitle: 'Insecticides (India) Limited — Building a Stronger Future for Farmers',
      metaDescription:
        'Explore Tractor Brand crop protection, insecticides, herbicides, fungicides, and biological solutions backed by Indian & Japanese R&D.',
    },
    sections: [
      {
        __component: 'sections.hero-slider',
        slides: [
          {
            title: 'Building a Stronger\nFuture for Farmers',
            subtitle: 'Science-backed protection for better harvests.',
            image: { url: '/images/hero/home-farmer-hero.webp' },
            ctaLabel: 'EXPLORE SOLUTIONS',
            ctaHref: '/products',
          },
          {
            title: 'Innovating Crop Protection\nThrough Global Research',
            subtitle: 'Strategic Japanese collaborations powering Indian agriculture.',
            image: { url: '/images/hero/vision-hero.webp' },
            ctaLabel: 'OUR R&D CENTRES',
            ctaHref: '/r-and-d',
          },
          {
            title: 'Sustainable Solutions\nFor Every Harvest',
            subtitle: 'Empowering 7.5M+ farmers with trusted Tractor Brand products.',
            image: { url: '/images/hero/products-hero.webp' },
            ctaLabel: 'CONTACT US',
            ctaHref: '/contact',
          },
        ],
      },
      {
        __component: 'sections.feature-split',
        variant: 'together-we-rise',
        heading: 'Protecting Crops,\nEmpowering Farmers',
        description:
          'Insecticides (India) Ltd. is committed to fortify Agriculture with a highly productive and progressive vision and mission to make Farmers prosperous. Having made a modest foray into agriculture space in 2001, today Insecticides (India) is one of the premier names in Crop Protection Industry. Today with more than 100 formulation products and 15 technical products, Insecticides (India) manufactures all types of insecticides, weedicides, fungicides.',
        ctaLabel: 'EXPLORE MORE',
        ctaHref: '/about',
        image: { url: '/images/sections/together-field.webp' },
        imagePosition: 'right',
        overlayTitle: 'Together We Rise',
      },
      {
        __component: 'sections.cta-banner',
        variant: 'frosted-lab',
        heading: 'Innovating Agriculture\nfor Tomorrow',
        description:
          'Empowering farmers with advanced crop protection, sustainable agricultural solutions, and innovation-driven technologies for healthier crops, higher productivity, and a stronger farming future.',
        primaryLabel: 'EXPLORE SOLUTIONS',
        primaryHref: '/crop-solutions',
        backgroundImage: { url: '/images/sections/innovation-lab.webp' },
      },
      {
        __component: 'sections.product-showcase',
        variant: 'solutions-categories',
        heading: 'Our Solutions',
        showTractorBadge: true,
        categories: [
          { label: 'Insecticides', href: '/products?category=Insecticides', image: '/images/sections/sol-insecticides.webp' },
          { label: 'Herbicides', href: '/products?category=Herbicides', image: '/images/sections/sol-herbicides.webp' },
          { label: 'Fungicides', href: '/products?category=Fungicides', image: '/images/sections/sol-fungicides.webp' },
          { label: 'Biologicals/PGR', href: '/products?category=Biologicals', image: '/images/sections/sol-biologicals.webp' },
        ],
      },
      {
        __component: 'sections.stats-counter',
        heading: 'Impact in Numbers',
        theme: 'light',
        showAnniversaryBadge: true,
        stats: [
          { value: '130+', numericValue: 130, suffix: '+', label: 'Formulation', icon: 'flask' },
          { value: '20+', numericValue: 20, suffix: '+', label: 'Technical', icon: 'cog' },
          { value: '27', numericValue: 27, suffix: '', label: 'Patents', icon: 'award' },
          { value: '22+', numericValue: 22, suffix: '+', label: 'Country Reached', icon: 'globe' },
          { value: '70K+', numericValue: 70, suffix: 'K+', label: 'Retailers', icon: 'store' },
          { value: '2', numericValue: 2, suffix: '', label: 'Technical Plants', icon: 'factory' },
          { value: '6', numericValue: 6, suffix: '', label: 'Formulation Plants', icon: 'building' },
          { value: '8.5K+', numericValue: 8.5, suffix: 'K+', decimals: 1, label: 'Distributors', icon: 'network' },
          { value: '4', numericValue: 4, suffix: '', label: 'State of the Art\nR&D Centres', icon: 'microscope' },
          { value: '7.5M+', numericValue: 7.5, suffix: 'M+', decimals: 1, label: 'Farmers Reach', icon: 'farmer' },
        ],
      },
      {
        __component: 'sections.crop-solutions-strip',
        variant: 'iil-at-glance',
        heading: 'IIL at Glance',
        cards: [
          { title: 'Technical Synthesis', image: '/images/sections/glance-synthesis.webp', href: '/r-and-d#manufacturing' },
          { title: 'Research', image: '/images/sections/glance-research.webp', href: '/r-and-d' },
          { title: 'Formulation', image: '/images/sections/glance-formulation.webp', href: '/products' },
          { title: 'Farmer Education', image: '/images/sections/farmer-expert.webp', href: '/sustainability' },
        ],
      },
      {
        __component: 'sections.cta-banner',
        variant: 'green-field',
        heading: 'Science-Driven\nSolutions for Agriculture',
        primaryLabel: 'EXPLORE CAREER',
        primaryHref: '/contact?inquiry=Careers',
        backgroundImage: { url: '/images/sections/cta-green-field.webp' },
      },
      {
        __component: 'sections.media-news-carousel',
        eyebrow: 'IIL IN THE NEWS',
        heading: 'Headlines &\nHighlights',
        subtitle:
          'Latest media coverage, announcements, and milestones from Insecticides (India) Limited.',
        layout: 'carousel',
        articles: fallbackBlogs,
      },
      {
        __component: 'sections.partner-logos',
        heading: 'Our Collaborations',
        partners: [
          { name: 'Nissan Chemical', country: 'Japan', key: 'nissan' },
          { name: 'OAT Agrio Co., Ltd.', country: 'Japan', key: 'oat' },
          { name: 'CORTEVA agriscience', country: 'USA', key: 'corteva' },
          { name: 'MOMENTIVE', country: 'Global', key: 'momentive' },
        ],
      },
    ],
  },

  'board-of-directors': {
    title: 'Board of Directors',
    slug: 'board-of-directors',
    seo: {
      metaTitle: 'Board of Directors | Insecticides (India) Limited',
      metaDescription:
        'Meet our Board of Directors driving corporate governance, strategic vision, and sustainable progress at Insecticides (India) Limited.',
    },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'BOARD OF DIRECTORS',
        title: 'Leadership That Drives Progress',
        overlayStyle: 'boardroom',
        backgroundImage: { url: '/images/hero/boardroom-hero.webp' },
        breadcrumbs: [
          { label: 'Home', href: '/' },
          { label: 'About Us', href: '/about' },
          { label: 'Board of Directors', href: '/about/board-of-directors' },
        ],
      },
      {
        __component: 'sections.board-directors-grid',
        heading: 'Meet Our Board of Directors',
        subtitle:
          'A team of experienced leaders bringing together industry expertise, strategic vision and a commitment to responsible corporate governance.',
        ctaLabel: 'READ MORE',
        members: fallbackBoardMembers,
      },
      {
        __component: 'sections.governance-cta-strip',
        buttons: [
          {
            label: 'Composition of Committee of Board of Directors of the Company',
            href: '#committee-composition',
            variant: 'solid-orange',
          },
          {
            label: 'Model appointment letter of the Independent director.',
            href: '#appointment-letter',
            variant: 'outline-orange',
          },
        ],
      },
    ],
  },

  about: {
    title: 'About Us — Vision & Mission',
    slug: 'about',
    seo: {
      metaTitle: 'Vision & Mission | About Insecticides (India) Limited',
      metaDescription:
        'Growing together, building a sustainable tomorrow through innovation, farmer-first commitment, and responsible agriculture.',
    },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'VISION AND MISSION',
        title: 'Growing Together.\nBuilding a Sustainable Tomorrow.',
        overlayStyle: 'agri-dark',
        backgroundImage: { url: '/images/hero/vision-hero.webp' },
        breadcrumbs: [
          { label: 'Home', href: '/' },
          { label: 'About Us', href: '/about' },
          { label: 'Vision and Mission', href: '/about' },
        ],
      },
      {
        __component: 'sections.purpose-split-cards',
        heading: 'Our Purpose. Our Promise.',
        subtitle:
          'Our commitment goes beyond crop protection. We strive to empower farmers, strengthen agriculture and create a sustainable future.',
        cards: [
          {
            badge: 'OUR VISION',
            title: 'A Future of Sustainable Agriculture',
            description: 'To be one of the farmer’s first choices for sustainable agriculture.',
            image: { url: '/images/sections/farmer-expert.webp' },
          },
          {
            badge: 'OUR MISSION',
            title: 'Empowering Farmers, Enabling Growth',
            description:
              'Empower farmers with effective and reliable products and ensure they are affordable and accessible.',
            image: { url: '/images/sections/together-field.webp' },
          },
        ],
      },
      {
        __component: 'sections.values-grid',
        eyebrow: 'WHAT WE BELIEVE IN',
        heading: 'The Values That Move Us Forward',
        subtitle:
          'Our principles guide every decision, innovation and relationship as we work towards better agriculture.',
        items: [
          {
            icon: 'lightbulb',
            title: 'Innovation',
            description: 'Driving agricultural progress through research and modern solutions.',
          },
          {
            icon: 'sprout',
            title: 'Sustainability',
            description: 'Encouraging responsible practices for a greener tomorrow.',
          },
          {
            icon: 'farmer',
            title: 'Farmer First',
            description: 'Keeping farmers at the heart of everything we do.',
          },
          {
            icon: 'award',
            title: 'Quality & Trust',
            description: 'Building lasting relationships through dependable solutions.',
          },
        ],
      },
      {
        __component: 'sections.feature-split',
        eyebrow: 'BEYOND CROP PROTECTION',
        heading: 'Committed to Every Farmer.\nDedicated to Every Harvest.',
        description:
          'We believe stronger agriculture begins with empowered farmers. Through accessible solutions, agricultural innovation and responsible practices, we aim to support farming communities and contribute to a more sustainable agricultural ecosystem.',
        ctaLabel: 'EXPLORE OUR SOLUTIONS',
        ctaHref: '/crop-solutions',
        image: { url: '/images/sections/farmer-expert.webp' },
        imagePosition: 'right',
      },
      {
        __component: 'sections.journey-timeline',
        eyebrow: 'OUR HERITAGE',
        heading: '25 Years of Agricultural Excellence',
        subtitle: 'A journey of trust, backward integration, global R&D alliances, and farmer prosperity.',
        milestones: [
          {
            year: '2001–2002',
            title: 'Inception & Tractor Brand',
            description: 'Established operations in Delhi with the vision of empowering Indian farmers under the trusted Tractor Brand.',
          },
          {
            year: '2007',
            title: 'Public Listing & Expansion',
            description: 'Listed on BSE & NSE, scaling formulation capacity across northern and western India.',
          },
          {
            year: '2013',
            title: 'Japanese Alliances Begin',
            description: 'Partnered with Nissan Chemical Corporation and established the OAT & IIL R&D Centre in Chopanki.',
          },
          {
            year: '2020–2024',
            title: 'Backward Integration & Bio-R&D',
            description: 'Expanded technical synthesis plants in Dahej & Chopanki with dedicated biological R&D units.',
          },
          {
            year: '2025–2026',
            title: 'Next-Gen Launches & 25th Year',
            description: 'Launched SPARCLE with Corteva Agriscience and Altair with Nissan Chemical, serving 7.5M+ farmers.',
          },
        ],
      },
    ],
  },

  products: {
    title: 'Products',
    slug: 'products',
    seo: {
      metaTitle: 'Products — Tractor Brand Portfolio | Insecticides (India) Limited',
      metaDescription: 'Browse 130+ formulations across Insecticides, Herbicides, Fungicides, and Biologicals.',
    },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'TRACTOR BRAND PORTFOLIO',
        title: 'Comprehensive Crop Protection Solutions',
        overlayStyle: 'agri-dark',
        backgroundImage: { url: '/images/hero/products-hero.webp' },
        breadcrumbs: [
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
        ],
      },
      {
        __component: 'sections.product-showcase',
        variant: 'catalog-grid',
        heading: 'Explore Our Products',
        subtitle: 'Filter across insecticides, herbicides, fungicides, and sustainable biological solutions.',
        layout: 'grid',
        showFilters: true,
        products: fallbackProducts,
      },
    ],
  },

  'crop-solutions': {
    title: 'Crop Solutions',
    slug: 'crop-solutions',
    seo: {
      metaTitle: 'Crop Solutions | Insecticides (India) Limited',
      metaDescription: 'Stage-wise crop protection programs for Paddy, Wheat, Soybean, Cotton, Maize, and Vegetables.',
    },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'CROP SOLUTIONS',
        title: 'Tailored Protection for Every Crop Stage',
        overlayStyle: 'agri-dark',
        backgroundImage: { url: '/images/hero/vision-hero.webp' },
        breadcrumbs: [
          { label: 'Home', href: '/' },
          { label: 'Crop Solutions', href: '/crop-solutions' },
        ],
      },
      {
        __component: 'sections.crop-solutions-strip',
        variant: 'solutions-grid',
        eyebrow: 'AGRONOMY ADVISORY',
        heading: 'Solutions by Crop',
        subtitle: 'Structured recommendations engineered for India’s Kharif, Rabi, and Zaid seasons.',
        solutions: fallbackCropSolutions,
      },
      {
        __component: 'sections.testimonials-carousel',
        eyebrow: 'FARMER VOICES',
        heading: 'Trusted Across Indian Fields',
        subtitle: 'Stories of healthier crops and stronger harvests from our Tractor Brand farming community.',
        items: [
          {
            quote: 'Using Altair right after transplanting kept my paddy field weed-free for over six weeks and cut manual labor cost sharply.',
            authorName: 'Harpreet Singh',
            location: 'Ludhiana, Punjab',
            crop: 'Paddy Farmer',
            rating: 5,
          },
          {
            quote: 'SPARCLE controlled Brown Plant Hopper quickly during peak grain filling. My rice harvest quality improved noticeably.',
            authorName: 'Suresh Reddy',
            location: 'Warangal, Telangana',
            crop: 'Rice Grower',
            rating: 5,
          },
          {
            quote: 'Hachiman handled both narrow and broadleaf weeds in a single spray across my soybean acreage this Kharif season.',
            authorName: 'Mahesh Patidar',
            location: 'Indore, Madhya Pradesh',
            crop: 'Soybean Farmer',
            rating: 5,
          },
        ],
      },
    ],
  },

  'r-and-d': {
    title: 'R&D and Manufacturing',
    slug: 'r-and-d',
    seo: {
      metaTitle: 'R&D & Manufacturing | Insecticides (India) Limited',
      metaDescription: '4 state-of-the-art R&D centres, DSIR-approved discovery labs, and integrated technical synthesis plants.',
    },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'RESEARCH & INNOVATION',
        title: 'Science-Backed Chemistry for Sustainable Farming',
        overlayStyle: 'boardroom',
        backgroundImage: { url: '/images/hero/rd-hero.webp' },
        breadcrumbs: [
          { label: 'Home', href: '/' },
          { label: 'R&D & Manufacturing', href: '/r-and-d' },
        ],
      },
      {
        __component: 'sections.rd-highlights',
        eyebrow: 'INNOVATION ECOSYSTEM',
        heading: '4 State-of-the-Art R&D Centres',
        subtitle:
          'Home to the OAT & IIL R&D Centre in Chopanki alongside dedicated biological discovery units focused on low-residue, high-safety molecules.',
        image: { url: '/images/sections/innovation-lab.webp' },
        cards: [
          {
            icon: 'microscope',
            title: 'OAT & IIL R&D Centre',
            description: 'DSIR-approved joint venture facility with Japanese and Indian scientists discovering novel molecules.',
          },
          {
            icon: 'sprout',
            title: 'Biological Discovery Unit',
            description: 'Dedicated bio-assay and microbial labs developing soil enhancers and bio-pesticides.',
          },
          {
            icon: 'shield',
            title: 'Quality & Formulations Lab',
            description: 'Advanced analytical testing ensuring consistent efficacy, shelf stability, and farmer safety.',
          },
          {
            icon: 'award',
            title: '27+ Granted Patents',
            description: 'Strong intellectual property pipeline across technical synthesis and novel mixtures.',
          },
        ],
      },
      {
        __component: 'sections.stats-counter',
        heading: 'Manufacturing Scale',
        theme: 'green',
        stats: [
          { value: '2', numericValue: 2, label: 'Technical Synthesis Plants', icon: 'factory' },
          { value: '6', numericValue: 6, label: 'Formulation Plants', icon: 'building' },
          { value: '20+', numericValue: 20, suffix: '+', label: 'Technical Products', icon: 'cog' },
          { value: '130+', numericValue: 130, suffix: '+', label: 'Formulation Products', icon: 'flask' },
        ],
      },
      {
        __component: 'sections.feature-split',
        eyebrow: 'MANUFACTURING EXCELLENCE',
        heading: 'Integrated Facilities Across India',
        description:
          'Our automated technical synthesis and formulation plants located at Chopanki (Rajasthan), Dahej (Gujarat), and Samba & Udhampur (Jammu & Kashmir) operate with stringent EHS safeguards and backward-integrated capacity to serve domestic and global markets reliably.',
        ctaLabel: 'VIEW OUR PRODUCTS',
        ctaHref: '/products',
        image: { url: '/images/sections/glance-synthesis.webp' },
        imagePosition: 'left',
      },
    ],
  },

  sustainability: {
    title: 'Sustainability',
    slug: 'sustainability',
    seo: {
      metaTitle: 'Sustainability & Care for Community | Insecticides (India) Limited',
      metaDescription: 'Our ESG commitments across green chemistry, farmer safety, water stewardship, and rural education.',
    },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'SUSTAINABILITY & CSR',
        title: 'Care for Community. Respect for Earth.',
        overlayStyle: 'forest-green',
        backgroundImage: { url: '/images/hero/sustainability-hero.webp' },
        breadcrumbs: [
          { label: 'Home', href: '/' },
          { label: 'Sustainability', href: '/sustainability' },
        ],
      },
      {
        __component: 'sections.sustainability-section',
        eyebrow: 'ESG PILLARS',
        heading: 'Responsible Growth for Future Generations',
        subtitle:
          'We integrate environmental stewardship, farmer safety education, and circular plant practices across every stage of our value chain.',
        pillars: [
          {
            icon: 'sprout',
            title: 'Green Chemistry',
            description: 'Shifting toward lower-dosage, targeted molecules and biological crop solutions with minimal residue.',
          },
          {
            icon: 'droplets',
            title: 'Water & Waste Stewardship',
            description: 'Zero-liquid-discharge treatment protocols and closed-loop recycling at major manufacturing sites.',
          },
          {
            icon: 'farmer',
            title: 'Farmer Safety Drives',
            description: 'Nationwide workshops educating growers on PPE, calibration, and responsible spraying habits.',
          },
          {
            icon: 'heart',
            title: 'Community Upliftment',
            description: 'Supporting rural schools, healthcare camps, and women-led agronomy initiatives.',
          },
        ],
        reportButton: {
          label: 'Download Sustainability Report FY 2025 (PDF)',
          href: '#sustainability-report-fy25',
          variant: 'solid-orange',
        },
      },
    ],
  },

  media: {
    title: 'Media & News',
    slug: 'media',
    seo: {
      metaTitle: 'Media, Press Releases & Blogs | Insecticides (India) Limited',
      metaDescription: 'Latest announcements, product launches, partnerships, and agronomy insights from IIL.',
    },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'MEDIA & INSIGHTS',
        title: 'Headlines, Press Releases & Stories',
        overlayStyle: 'agri-dark',
        backgroundImage: { url: '/images/sections/news-conference.webp' },
        breadcrumbs: [
          { label: 'Home', href: '/' },
          { label: 'Media', href: '/media' },
        ],
      },
      {
        __component: 'sections.media-news-carousel',
        eyebrow: 'NEWSROOM',
        heading: 'Latest Updates',
        subtitle: 'Filter announcements, press releases, events, and expert agronomy blogs.',
        layout: 'grid',
        articles: fallbackBlogs,
      },
    ],
  },

  contact: {
    title: 'Contact Us',
    slug: 'contact',
    seo: {
      metaTitle: 'Contact Us | Insecticides (India) Limited',
      metaDescription: 'Reach our corporate headquarters in Delhi NCR, regional offices, or submit dealer and career inquiries.',
    },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'GET IN TOUCH',
        title: 'We Are Here to Support Every Grower',
        overlayStyle: 'forest-green',
        backgroundImage: { url: '/images/sections/farmer-expert.webp' },
        breadcrumbs: [
          { label: 'Home', href: '/' },
          { label: 'Contact Us', href: '/contact' },
        ],
      },
      {
        __component: 'sections.contact-form-section',
        eyebrow: 'CORPORATE HEADQUARTERS',
        heading: 'Connect With Insecticides (India)',
        subtitle: 'Have a product inquiry, partnership proposal, or career question? Send us a message directly.',
        address: '401–402, Lusa Tower, Azadpur Commercial Complex, Delhi – 110033, India',
        phone: '+91-11-27679700 to 04',
        email: 'info@insecticidesindia.com',
        workingHours: 'Monday – Saturday, 9:30 AM – 6:00 PM IST',
      },
    ],
  },
};
