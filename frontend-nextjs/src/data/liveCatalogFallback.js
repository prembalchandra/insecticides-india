/**
 * Synced local-asset fallback catalog & inner pages so standalone Vercel
 * deployments (when NEXT_PUBLIC_STRAPI_URL is offline/unset) render identically
 * to the local Strapi 5 backend using bundled WebP images in `/public/images/`.
 */

export const syncedNavOverrides = {
  ABOUT_US: [
    { label: 'Vision and mission', href: '/vision-and-mission' },
    { label: 'Board Of Directors', href: '/about/board-of-directors' },
    { label: 'Leadership', href: '/leadership' },
    { label: 'Key Management', href: '/about/key-management' },
    { label: 'Our Journey', href: '/our-journey' },
    { label: 'Collaboration & Tie ups', href: '/collaboration-tieups' },
    { label: 'Tractor Brand', href: '/tractor-brand' },
  ],
  SOLUTIONS: [
    { label: 'Insecticides', href: '/insecticide' },
    { label: 'Herbicides', href: '/herbicides' },
    { label: 'Fungicides', href: '/fungicides' },
    { label: 'Biologicals/PGR', href: '/biologicals-pgr' },
    { label: 'Maharatna Products', href: '/maharatna-products' },
    { label: 'Focus Maharatna', href: '/focus-maharatna' },
  ],
};

export const syncedProducts = [
  { id: 1, name: 'SPINOACE', slug: 'spinoace', category: 'Insecticides', technicalName: 'Spinetoram 11.7% SC', dosage: '100-180 ml/acre', modeOfAction: 'Contact & Ingestion (Nicotinic acetylcholine receptor allosteric modulator)', shortDescription: 'Advanced broad-spectrum insecticide delivering rapid knock-down and lasting control of lepidopteran pests and thrips.', image: '/images/products/spinoace.webp', isFeatured: true, isMaharatna: true, isFocusMaharatna: true, packSizes: ['100 ml', '250 ml', '500 ml'], features: ['Fast knock-down action', 'Translaminar activity for hidden pests', 'Favorable safety profile for beneficials'] },
  { id: 2, name: 'GRANUVIA', slug: 'granuvia', category: 'Insecticides', technicalName: 'Granular Crop Protection Formula', dosage: '4-5 kg/acre', modeOfAction: 'Systemic & Contact', shortDescription: 'Next-generation granular insecticide offering uniform soil placement and sustained root-zone pest protection.', image: '/images/products/granuvia.webp', isFeatured: true, isMaharatna: true, isFocusMaharatna: true, packSizes: ['1 kg', '4 kg', '5 kg'], features: ['Dust-free uniform granules', 'Long residual protection', 'Promotes vigorous early crop growth'] },
  { id: 3, name: 'SPARCLE', slug: 'sparcle', category: 'Insecticides', technicalName: 'Sulfoxaflor 21.8% w/w SC', dosage: '120-150 ml/acre', modeOfAction: 'Systemic & Contact', shortDescription: 'Revolutionary paddy insecticide developed in collaboration with Corteva Agriscience for superior brown plant hopper control.', image: '/images/products/sparcle.webp', isFeatured: true, isMaharatna: true, isFocusMaharatna: true, packSizes: ['100 ml', '250 ml', '500 ml', '1 L'], features: ['Rapid feeding cessation', 'Strong translaminar mobility', 'Effective against resistant hoppers'] },
  { id: 4, name: 'VICTOR GOLD', slug: 'victor-gold', category: 'Insecticides', technicalName: 'Imidacloprid 70% WG', dosage: '20-35 g/acre', modeOfAction: 'Systemic', shortDescription: 'High-concentration water-dispersible systemic insecticide protecting crops against aphids, jassids, thrips, and whiteflies.', image: '/images/products/victor-gold.webp', isFeatured: true, isMaharatna: true, isFocusMaharatna: false, packSizes: ['20 g', '40 g', '100 g', '250 g'], features: ['Excellent solubility in water', 'Low dose, high efficacy', 'Longer duration of sucking pest control'] },
  { id: 5, name: 'BRAHMOS', slug: 'brahmos', category: 'Insecticides', technicalName: 'Chlorantraniliprole 18.5% SC', dosage: '60 ml/acre', modeOfAction: 'Ryanodine receptor modulator', shortDescription: 'Powerful broad-spectrum insecticide delivering superior control of stem borers, leaf folders, and fruit borers.', image: '/images/products/brahmos.webp', isFeatured: true, isMaharatna: true, isFocusMaharatna: false, packSizes: ['30 ml', '60 ml', '150 ml', '300 ml'], features: ['Stops feeding within minutes', 'Long residual efficacy', 'Rainfast soon after application'] },
  { id: 6, name: 'CENTRAN SC', slug: 'centran-sc', category: 'Insecticides', technicalName: 'Fipronil 5% SC', dosage: '400-600 ml/acre', modeOfAction: 'Contact & Stomach', shortDescription: 'Liquid suspension concentrate offering reliable protection against rice stem borer, leaf folder, and thrips.', image: '/images/products/centran-sc.webp', isFeatured: false, isMaharatna: false, isFocusMaharatna: false, packSizes: ['250 ml', '500 ml', '1 L'], features: ['Broad-spectrum pest control', 'Plant growth enhancement effect', 'Easy to measure liquid formulation'] },
  { id: 7, name: 'CENTRAN', slug: 'centran', category: 'Insecticides', technicalName: 'Fipronil 0.3% GR', dosage: '7-10 kg/acre', modeOfAction: 'Contact & Stomach', shortDescription: 'Granular broad-spectrum insecticide trusted by paddy and sugarcane farmers for early root and stem protection.', image: '/images/products/centran.webp', isFeatured: false, isMaharatna: false, isFocusMaharatna: true, packSizes: ['1 kg', '5 kg', '10 kg'], features: ['Uniform granule distribution', 'Effective against early shoot borer', 'Sustained soil activity'] },
  { id: 8, name: 'TURNER', slug: 'turner', category: 'Insecticides', technicalName: 'Cartap Hydrochloride 50% SP', dosage: '400 g/acre', modeOfAction: 'Systemic, Contact & Stomach', shortDescription: 'Versatile systemic, contact, and stomach insecticide effective against chewing and sucking pests in paddy and vegetables.', image: '/images/products/turner.webp', isFeatured: false, isMaharatna: false, isFocusMaharatna: false, packSizes: ['250 g', '500 g', '1 kg'], features: ['Controls egg, larval & adult stages', 'Gentle on beneficial soil organisms', 'Consistent field performance'] },
  { id: 9, name: 'SHINWA', slug: 'shinwa', category: 'Insecticides', technicalName: 'Fluxametamide 10% w/w EC', dosage: '160 ml/acre', modeOfAction: 'Novel GABA-gated chloride channel modulator', shortDescription: 'Japanese-technology novel insecticide with swift action against caterpillars, thrips, and tough sucking pests.', image: '/images/products/shinwa.webp', isFeatured: true, isMaharatna: true, isFocusMaharatna: true, packSizes: ['100 ml', '200 ml', '400 ml'], features: ['Unique mode of action', 'Excellent resistance management', 'Strong rainfastness'] },
  { id: 10, name: 'MISSION', slug: 'mission', category: 'Insecticides', technicalName: 'Chlorantraniliprole 18.5% SC', dosage: '60 ml/acre', modeOfAction: 'Ingestion & Contact', shortDescription: 'Targeted crop protection engineered to safeguard paddy, sugarcane, cotton, and vegetables from destructive borers.', image: '/images/products/mission.webp', isFeatured: false, isMaharatna: false, isFocusMaharatna: false, packSizes: ['30 ml', '60 ml', '150 ml'], features: ['Protects yield potential', 'Extended control window', 'Ideal for IPM programs'] },
  { id: 11, name: 'LETHAL SUPER 505', slug: 'lethal-super-505', category: 'Insecticides', technicalName: 'Chlorpyrifos 50% + Cypermethrin 5% EC', dosage: '400 ml/acre', modeOfAction: 'Contact, Stomach & Vapour', shortDescription: 'Dual-action emulsifiable insecticide for fast knockdown of bollworms, aphids, jassids, and leaf-eating caterpillars.', image: '/images/products/lethal-super-505.webp', isFeatured: false, isMaharatna: false, isFocusMaharatna: false, packSizes: ['250 ml', '500 ml', '1 L'], features: ['Synergistic dual chemistry', 'Rapid pest paralysis', 'Economical broad-spectrum protection'] },
  { id: 12, name: 'LETHAL GOLD', slug: 'lethal-gold', category: 'Insecticides', technicalName: 'Chlorpyrifos 20% EC', dosage: '500-1000 ml/acre', modeOfAction: 'Contact, Stomach & Fumigant', shortDescription: 'Trusted flagship insecticide offering broad-spectrum control against soil and foliar pests across multiple crops.', image: '/images/products/lethal-gold.webp', isFeatured: false, isMaharatna: true, isFocusMaharatna: false, packSizes: ['250 ml', '500 ml', '1 L', '5 L'], features: ['Proven multi-crop performance', 'Effective termite & soil pest control', 'Strong residual action'] },
  { id: 13, name: 'ALTAIR', slug: 'altair', category: 'Herbicides', technicalName: 'Pre-Emergent Paddy Herbicide', dosage: 'As per label recommendation', modeOfAction: 'Selective Pre-Emergent Systemic', shortDescription: 'Latest-technology pre-emergent herbicide launched in collaboration with Nissan Chemical Corporation, Japan for paddy.', image: '/images/products/altair.webp', isFeatured: true, isMaharatna: true, isFocusMaharatna: true, packSizes: ['100 ml', '250 ml', '500 ml'], features: ['Broad-spectrum paddy weed control', 'Safe for rice seedlings', 'Extended weed-free window'] },
  { id: 14, name: 'HACHIMAN', slug: 'hachiman', category: 'Herbicides', technicalName: 'Tembotrione 34.4% SC', dosage: '115 ml/acre', modeOfAction: 'HPPD Inhibitor (Systemic)', shortDescription: 'Post-emergent broad-spectrum herbicide controlling grassy and broadleaf weeds in maize and sugarcane.', image: '/images/products/hachiman.webp', isFeatured: true, isMaharatna: true, isFocusMaharatna: true, packSizes: ['115 ml', '230 ml'], features: ['Rapid whitening of weeds', 'Crop-safe selective action', 'Complete control of tough weeds'] },
  { id: 15, name: 'TORRY SUPER', slug: 'torry-super', category: 'Herbicides', technicalName: 'Maize Post-Emergent Herbicide + Safener', dosage: '120-150 ml/acre', modeOfAction: 'Systemic Selective', shortDescription: 'Upgraded selective maize herbicide fortified with safener technology for cleaner fields and healthier crop vigor.', image: '/images/products/torry-super.webp', isFeatured: false, isMaharatna: false, isFocusMaharatna: true, packSizes: ['120 ml', '240 ml', '480 ml'], features: ['Built-in crop safener', 'Controls narrow & broadleaf weeds', 'Boosts maize yield potential'] },
  { id: 16, name: 'TORRY', slug: 'torry', category: 'Herbicides', technicalName: 'Selective Maize Herbicide', dosage: '100-120 ml/acre', modeOfAction: 'Systemic', shortDescription: 'Dependable post-emergent weed control solution tailored for Indian maize growers.', image: '/images/products/torry.webp', isFeatured: false, isMaharatna: false, isFocusMaharatna: false, packSizes: ['100 ml', '250 ml', '500 ml'], features: ['Easy spray tank mixing', 'Quick symptom onset on weeds', 'Reliable across soil types'] },
  { id: 17, name: 'GREEN LABEL', slug: 'green-label', category: 'Herbicides', technicalName: 'Bispyribac Sodium 10% SC', dosage: '80-100 ml/acre', modeOfAction: 'ALS Inhibitor (Systemic)', shortDescription: 'Popular selective post-emergent paddy herbicide effectively controlling grasses, sedges, and broadleaf weeds.', image: '/images/products/green-label.webp', isFeatured: false, isMaharatna: true, isFocusMaharatna: false, packSizes: ['100 ml', '250 ml', '500 ml', '1 L'], features: ['Flexible application window', 'Safe for transplanted & direct-seeded rice', 'Low dosage per acre'] },
  { id: 18, name: 'SOFIA', slug: 'sofia', category: 'Fungicides', technicalName: 'Hexaconazole 4% + Zineb 68% WP', dosage: '400-500 g/acre', modeOfAction: 'Systemic & Contact', shortDescription: 'Broad-spectrum preventive and curative fungicide safeguarding paddy, fruits, and vegetables from sheath blight and leaf spot.', image: '/images/products/sofia.webp', isFeatured: true, isMaharatna: true, isFocusMaharatna: false, packSizes: ['250 g', '500 g', '1 kg'], features: ['Dual systemic + contact defense', 'Improves grain luster & foliage greenness', 'Protects against multiple fungal pathogens'] },
  { id: 19, name: 'PULSOR', slug: 'pulsor', category: 'Fungicides', technicalName: 'Thifluzamide 24% SC', dosage: '150 ml/acre', modeOfAction: 'Systemic (SDHI Fungicide)', shortDescription: 'Specialist systemic fungicide engineered for long-duration control of sheath blight in paddy crops.', image: '/images/products/pulsor.webp', isFeatured: false, isMaharatna: false, isFocusMaharatna: false, packSizes: ['150 ml', '300 ml', '600 ml'], features: ['Long protective window (20+ days)', 'Superior stem & leaf penetration', 'Enhances harvest quality'] },
  { id: 20, name: 'DOMINANT', slug: 'dominant', category: 'Fungicides', technicalName: 'Broad-Spectrum Fungicide', dosage: '250-400 g/acre', modeOfAction: 'Contact & Systemic', shortDescription: 'Preventive and curative fungicidal defense keeping crops healthy through humid and high-disease pressure windows.', image: '/images/products/dominant.webp', isFeatured: false, isMaharatna: false, isFocusMaharatna: false, packSizes: ['250 g', '500 g', '1 kg'], features: ['Quick protective barrier', 'Balanced foliar health', 'Reliable disease suppression'] },
  { id: 21, name: 'KAYAKALP', slug: 'kayakalp', category: 'Biologicals', technicalName: 'Bio-Enriched Soil & Root Revitalizer', dosage: '2-4 kg/acre', modeOfAction: 'Biological Soil Nutrition', shortDescription: 'Biological soil conditioner that enriches soil microbiome, boosts nutrient uptake, and strengthens root architecture.', image: '/images/products/kayakalp.webp', isFeatured: true, isMaharatna: true, isFocusMaharatna: false, packSizes: ['1 kg', '4 kg'], features: ['Enhances root proliferation', 'Improves soil fertility naturally', 'Supports sustainable farming'] },
  { id: 22, name: 'MYCORAJA PRO', slug: 'mycoraja-pro', category: 'Biologicals', technicalName: 'Mycorrhizal Bio-Fertilizer Granules', dosage: '4 kg/acre', modeOfAction: 'Symbiotic Biological Root Enhancer', shortDescription: 'Advanced mycorrhizal bio-input promoting phosphorus absorption, drought tolerance, and healthier root systems.', image: '/images/products/mycoraja-pro.webp', isFeatured: false, isMaharatna: false, isFocusMaharatna: true, packSizes: ['1 kg', '4 kg'], features: ['Expands effective root zone', 'Boosts moisture & nutrient uptake', 'Compatible with integrated nutrient plans'] },
];

export const syncedKeyManagement = [
  { id: 101, name: 'Sandeep Aggarwal', slug: 'sandeep-aggarwal', role: 'CFO', order: 1, photo: '/images/key-management/sandeep-aggarwal.webp', shortBio: 'Sandeep Aggarwal serves as CFO at Insecticides (India) Limited.', fullBio: 'Sandeep Aggarwal serves as CFO at Insecticides (India) Limited, contributing strategic leadership and operational excellence across finance and corporate governance.' },
  { id: 102, name: 'Sandeep Kumar', slug: 'sandeep-kumar', role: 'CCO & Company Secretary', order: 2, photo: '/images/key-management/sandeep-kumar.webp', shortBio: 'Sandeep Kumar serves as CCO & Company Secretary at Insecticides (India) Limited.', fullBio: 'Sandeep Kumar serves as CCO & Company Secretary at Insecticides (India) Limited, leading compliance, corporate affairs, and secretarial excellence.' },
  { id: 103, name: 'Dushyant Sood', slug: 'dushyant-sood', role: 'CMO', order: 3, photo: '/images/key-management/dushyant-sood.webp', shortBio: 'Dushyant Sood serves as CMO at Insecticides (India) Limited.', fullBio: 'Dushyant Sood serves as CMO at Insecticides (India) Limited, steering brand growth, marketing strategy, and Tractor Brand engagement across India.' },
  { id: 104, name: 'D K Ray', slug: 'd-k-ray', role: 'COO', order: 4, photo: '/images/key-management/d-k-ray.webp', shortBio: 'D K Ray serves as COO at Insecticides (India) Limited.', fullBio: 'D K Ray serves as COO at Insecticides (India) Limited, overseeing manufacturing, supply chain, and nationwide operational execution.' },
  { id: 105, name: 'V K Garg', slug: 'v-k-garg', role: 'Vice President', order: 5, photo: '/images/key-management/v-k-garg.webp', shortBio: 'V K Garg serves as Vice President at Insecticides (India) Limited.', fullBio: 'V K Garg serves as Vice President at Insecticides (India) Limited, driving commercial performance and operational leadership.' },
  { id: 106, name: 'M. K. Singhal', slug: 'm-k-singhal', role: 'Vice President', order: 6, photo: '/images/key-management/m-k-singhal.webp', shortBio: 'M. K. Singhal serves as Vice President at Insecticides (India) Limited.', fullBio: 'M. K. Singhal serves as Vice President at Insecticides (India) Limited, contributing decades of industry insight and execution excellence.' },
  { id: 107, name: 'Shrikant Satwe', slug: 'shrikant-satwe', role: 'Head - International Business', order: 7, photo: '/images/key-management/shrikant-satwe.webp', shortBio: 'Shrikant Satwe serves as Head - International Business at Insecticides (India) Limited.', fullBio: 'Shrikant Satwe leads international business expansion, exports, and global market partnerships across 22+ countries.' },
  { id: 108, name: 'Dr. Arun Kohli', slug: 'dr-arun-kohli', role: 'Vice President – Institutional Sales', order: 8, photo: '/images/key-management/dr-arun-kohli.webp', shortBio: 'Dr. Arun Kohli serves as Vice President – Institutional Sales at Insecticides (India) Limited.', fullBio: 'Dr. Arun Kohli spearheads institutional sales, strategic B2B alliances, and technical customer relationships.' },
  { id: 109, name: 'Sanjeev Aggarwal', slug: 'sanjeev-aggarwal', role: 'Vice President – Operations & IT', order: 9, photo: '/images/key-management/sanjeev-aggarwal.webp', shortBio: 'Sanjeev Aggarwal serves as Vice President – Operations & IT at Insecticides (India) Limited.', fullBio: 'Sanjeev Aggarwal drives operational efficiency, digital transformation, and enterprise IT systems.' },
  { id: 110, name: 'Sunil Wason', slug: 'sunil-wason', role: 'Vice President – Procurement', order: 10, photo: '/images/key-management/sunil-wason.webp', shortBio: 'Sunil Wason serves as Vice President – Procurement at Insecticides (India) Limited.', fullBio: 'Sunil Wason leads strategic sourcing, vendor management, and global procurement operations.' },
  { id: 111, name: 'Dr. Mukesh Kumar', slug: 'dr-mukesh-kumar', role: 'AVP - R&D', order: 11, photo: '/images/key-management/dr-mukesh-kumar.webp', shortBio: 'Dr. Mukesh Kumar serves as AVP - R&D at Insecticides (India) Limited.', fullBio: 'Dr. Mukesh Kumar leads research, formulation innovation, and new-generation product development.' },
];

export const syncedExecutiveLeaders = [
  {
    id: 201,
    name: 'Mr. H.C. Aggarwal',
    slug: 'hc-aggarwal',
    role: 'Chairman',
    photo: '/images/directors/hc-aggarwal.webp',
    shortBio: 'Mr. Hari Chand Aggarwal is the Chairman & Whole-time Director and promoter of the Company.',
    fullBio: 'Mr. Hari Chand Aggarwal is the Chairman & Whole-time Director and promoter of Insecticides (India) Limited. With decades of leadership in Indian agriculture, he has guided IIL’s growth into one of India’s premier crop protection companies.',
  },
  {
    id: 202,
    name: 'Mr. Rajesh Aggarwal',
    slug: 'rajesh-aggarwal',
    role: 'Managing Director',
    photo: '/images/directors/rajesh-aggarwal.webp',
    shortBio: 'Mr. Rajesh Kumar Aggarwal is a name to reckon with in the crop protection & nutrition industry with over 30 years of experience.',
    fullBio: 'Mr. Rajesh Kumar Aggarwal, Managing Director of Insecticides (India) Limited, has over 30 years of experience in crop protection and nutrition. He has led global R&D collaborations with Nissan Chemical, OAT Agrio, Corteva, and Momentive.',
  },
];

export const syncedPages = {
  'vision-and-mission': {
    title: 'Vision and Mission',
    slug: 'vision-and-mission',
    seo: { metaTitle: 'Vision and Mission | Insecticides (India) Limited', metaDescription: 'Growing Together. Building a Sustainable Tomorrow.' },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'VISION AND MISSION',
        title: 'Growing Together.\nBuilding a Sustainable Tomorrow.',
        overlayStyle: 'agri-dark',
        backgroundImage: { url: '/images/hero/vision-hero.webp' },
        breadcrumbs: [
          { label: 'Home', url: '/' },
          { label: 'About Us', url: '/about' },
          { label: 'Vision and Mission', url: '/vision-and-mission' },
        ],
      },
      {
        __component: 'sections.purpose-split-cards',
        heading: 'Our Purpose. Our Promise.',
        subtitle: 'Our commitment goes beyond crop protection. We strive to empower farmers, strengthen agriculture and create a sustainable future.',
        cards: [
          { title: 'A Future of Sustainable Agriculture', subtitle: 'OUR VISION', description: "To be every farmer's first choice for sustainable agriculture.", iconOrImage: '/images/sections/together-field.webp' },
          { title: 'Empowering Farmers. Enabling Growth.', subtitle: 'OUR MISSION', description: 'Empower farmers with effective world-class products and services that are affordable and accessible.', iconOrImage: '/images/sections/farmer-expert.webp' },
        ],
      },
      {
        __component: 'sections.values-grid',
        eyebrow: 'WHAT WE BELIEVE IN',
        heading: 'The Values That Move Us Forward',
        subtitle: 'Our principles guide every decision, innovation and relationship as we work towards better agriculture.',
        items: [
          { title: 'Innovation', description: 'Driving agricultural progress through research and modern solutions.' },
          { title: 'Sustainability', description: 'Encouraging responsible practices for a greener tomorrow.' },
          { title: 'Farmer First', description: 'Keeping farmers at the heart of everything we do.' },
          { title: 'Quality & Trust', description: 'Building lasting relationships through dependable solutions.' },
        ],
      },
      {
        __component: 'sections.about-intro',
        tagline: 'BEYOND CROP PROTECTION',
        heading: 'Committed to Every Farmer.\nDedicated to Every Harvest.',
        description: 'We believe stronger agriculture begins with empowered farmers. Through accessible solutions, agricultural innovation and sustainable practices, we aim to support farming communities and contribute to a more sustainable agricultural ecosystem.',
        sideImage: { desktopImage: '/images/sections/farmer-expert.webp' },
        ctaButton: { label: 'EXPLORE OUR SOLUTIONS', url: '/insecticide', isVisible: true },
      },
    ],
  },
  leadership: {
    title: 'Our Leadership',
    slug: 'leadership',
    seo: { metaTitle: 'Our Leadership | Insecticides (India) Limited', metaDescription: 'The People Behind Our Purpose.' },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'OUR LEADERSHIP',
        title: 'The People Behind Our Purpose',
        overlayStyle: 'boardroom',
        backgroundImage: { url: '/images/hero/leadership-hero.webp' },
        breadcrumbs: [
          { label: 'Home', url: '/' },
          { label: 'About Us', url: '/about' },
          { label: 'Our Leadership', url: '/leadership' },
        ],
      },
      {
        __component: 'sections.board-directors-grid',
        heading: 'A Vision That Inspires.\nA Future We Build Together.',
        subtitle: 'A team of experienced leaders bringing together industry expertise, strategic vision, and a commitment to responsible corporate governance.',
        members: syncedExecutiveLeaders,
      },
    ],
  },
  'key-management': {
    title: 'Key Management',
    slug: 'key-management',
    seo: { metaTitle: 'Key Management | Insecticides (India) Limited', metaDescription: 'Behind Our Growth — Strong Leadership.' },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'KEY MANAGEMENT',
        title: 'Behind Our Growth',
        overlayStyle: 'boardroom',
        backgroundImage: { url: '/images/hero/key-management-hero.webp' },
        breadcrumbs: [
          { label: 'Home', url: '/' },
          { label: 'About Us', url: '/about' },
          { label: 'Key Management', url: '/about/key-management' },
        ],
      },
      {
        __component: 'sections.key-management-grid',
        heading: 'Strong Leadership',
        members: syncedKeyManagement,
      },
    ],
  },
  'collaboration-tieups': {
    title: 'Collaboration and Tie-ups',
    slug: 'collaboration-tieups',
    seo: { metaTitle: 'Collaboration and Tie-ups | Insecticides (India) Limited', metaDescription: 'Together, We Cultivate Innovation.' },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'COLLABORATION AND TIE-UPS',
        title: 'Together, We Cultivate Innovation',
        overlayStyle: 'boardroom',
        backgroundImage: { url: '/images/hero/collaboration-hero.webp' },
        breadcrumbs: [
          { label: 'Home', url: '/' },
          { label: 'About Us', url: '/about' },
          { label: 'Collaboration and Tie-ups', url: '/collaboration-tieups' },
        ],
      },
      {
        __component: 'sections.collaborations-grid',
        heading: 'Our Current Collaborations',
        subtitle: 'Without the support of the ever-expanding green technology, it’s impossible to pursue a greener future where a sustainable development of agriculture is the lone direction to meet the rising needs of healthy, vital and safe food. For IIL, collaborations and tie ups with globally renowned agrochemical brands are the means to provide highly-efficient and cost-effective products to farmers.',
        items: [
          { title: '01. Nissan Chemical Corporation, Japan', subtitle: 'nissan', description: 'Marketing tie-up for speciality products, bringing advanced agrochemical solutions to the Indian market.', isVisible: true },
          { title: '02. OAT & IIL India Laboratories', subtitle: 'oat', description: 'JV for OAT & IIL INDIA Laboratories Pvt. Ltd., a product invention R&D centre in India. Marketing Tie-up for speciality products.', isVisible: true },
          { title: '03. Corteva Agriscience', subtitle: 'corteva', description: 'Marketing Tie-up with Corteva Agriscience for speciality products.', isVisible: true },
          { title: '04. Momentive Performance Materials', subtitle: 'momentive', description: 'Marketing tie-up with Momentive Performance Materials for speciality products.', isVisible: true },
        ],
      },
    ],
  },
  'tractor-brand': {
    title: 'Tractor Brand',
    slug: 'tractor-brand',
    seo: { metaTitle: 'Tractor Brand | Insecticides (India) Limited', metaDescription: 'Driving Agriculture Towards A Better Tomorrow.' },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'TRACTOR BRAND',
        title: 'Driving Agriculture\nTowards A Better Tomorrow',
        overlayStyle: 'agri-dark',
        backgroundImage: { url: '/images/hero/tractor-brand-hero.webp' },
        breadcrumbs: [
          { label: 'Home', url: '/' },
          { label: 'About Us', url: '/about' },
          { label: 'Tractor Brand', url: '/tractor-brand' },
        ],
      },
      {
        __component: 'sections.brand-showcase-card',
        heading: 'Advancing Farming Through\nNew-Age Solutions',
        subtitle: 'We believe the future of agriculture depends on adopting modern practices, embracing innovation and making smarter use of available resources.',
        emblemImage: '/images/tractor-brand-emblem.webp',
        bodyText: [
          'Hence, IIL is devoted to fortifying agriculture with highly productive and modern approach such as ‘Tractor Brand’ products.',
          'Our umbrella brand just like an agriculture tool, the tractor is the mark of dynamism and reliance in the agriculture sector. This brand is continuously adopting innovative measures to deliver excellent products and newer technologies.',
          'For us, bringing next-generation agricultural practices to increase yield and optimize usage of available resources, has been the mantra for the Tractor Brand. Hence, to make these transitions more comprehensive and user-friendly, Tractor Brand – the finest and favorite brand of farmers has refreshed its identity and product line. We hope to sustain the same affection and admiration from our farmer friends in the coming future for this umbrella brand.',
        ].join('\n\n'),
      },
    ],
  },
  'our-journey': {
    title: 'Our Journey',
    slug: 'our-journey',
    seo: { metaTitle: 'Our Journey | Insecticides (India) Limited', metaDescription: 'Growing Through Innovation. Leading Through Trust.' },
    sections: [
      {
        __component: 'sections.inner-hero-banner',
        badgeLabel: 'OUR JOURNEY',
        title: 'Growing Through Innovation.\nLeading Through Trust.',
        overlayStyle: 'boardroom',
        backgroundImage: { url: '/images/hero/journey-hero.webp' },
        breadcrumbs: [
          { label: 'Home', url: '/' },
          { label: 'About Us', url: '/about' },
          { label: 'Our Journey', url: '/our-journey' },
        ],
      },
      {
        __component: 'sections.journey-showcase',
        heading: 'A Journey Of Growth,\nInnovation And Excellence',
        subtitle: 'Since commencing operations in 2001, Insecticides India Limited has continuously evolved to strengthen India’s agricultural ecosystem. From establishing manufacturing facilities and expanding our product portfolio to building international partnerships and advancing research, every milestone reflects our commitment to farmers and sustainable agricultural progress.',
        highlights: [
          { title: '2001', subtitle: 'Journey Began', description: 'Journey Began | Commencement of operations', isVisible: true },
          { title: '6', subtitle: 'Manufacturing Facilities', description: 'Manufacturing Facilities | Established manufacturing network', isVisible: true },
          { title: 'Global', subtitle: 'Collaborations', description: 'Collaborations | International technology partnerships', isVisible: true },
          { title: 'R&D', subtitle: 'Research & Innovation', description: 'Research & Innovation | Continuous product development', isVisible: true },
        ],
        timelineEyebrow: 'OUR GROWTH TIMELINE',
        timelineHeading: 'Every Milestone. A Step Forward.',
        timelineSubtitle: 'Explore the defining moments that shaped IIL’s journey from a growing agricultural enterprise into an established crop protection company.',
        milestones: [
          { title: '2001 – 2006', subtitle: '2001', description: 'Commenced operations with the first manufacturing facility at Chopanki, Rajasthan.', isVisible: true },
          { title: '2001 – 2006', subtitle: '2002', description: 'Started commercial production at the Chopanki formulation plant.', isVisible: true },
          { title: '2001 – 2006', subtitle: '2003', description: 'Acquired 21 distinguished brands from Montari Industries.', isVisible: true },
          { title: '2001 – 2006', subtitle: '2004', description: 'Established the second manufacturing facility at Samba, Jammu & Kashmir.', isVisible: true },
          { title: '2001 – 2006', subtitle: '2005', description: 'Achieved ISO 9001 certification at Chopanki and established the first R&D unit.', isVisible: true },
          { title: '2001 – 2006', subtitle: '2006', description: 'Entered a technical partnership with AMVAC, USA, for Thimet.', isVisible: true },
          { title: '2007 – 2011', subtitle: '2007', description: 'Listed on BSE & NSE, scaling formulation capacity and national reach.', isVisible: true },
          { title: '2007 – 2011', subtitle: '2008', description: 'Expanded Tractor Brand portfolio across key agricultural states in India.', isVisible: true },
          { title: '2007 – 2011', subtitle: '2009', description: 'Launched backward integration projects for technical synthesis.', isVisible: true },
          { title: '2007 – 2011', subtitle: '2010', description: 'Established advanced quality assurance and testing laboratories.', isVisible: true },
          { title: '2007 – 2011', subtitle: '2011', description: 'Commissioned state-of-the-art technical synthesis plant at Dahej, Gujarat.', isVisible: true },
          { title: '2012 – 2016', subtitle: '2012', description: 'Formed strategic marketing collaboration with Nissan Chemical Corporation, Japan.', isVisible: true },
          { title: '2012 – 2016', subtitle: '2013', description: 'Set up OAT & IIL India Laboratories Pvt. Ltd. — dedicated R&D joint venture.', isVisible: true },
          { title: '2012 – 2016', subtitle: '2014', description: 'Partnered with Momentive Performance Materials for specialty agro solutions.', isVisible: true },
          { title: '2012 – 2016', subtitle: '2015', description: 'Expanded automated formulation lines across manufacturing plants.', isVisible: true },
          { title: '2012 – 2016', subtitle: '2016', description: 'Introduced new-generation Japanese technology crop protection solutions.', isVisible: true },
          { title: '2017 – 2026', subtitle: '2018', description: 'Received key patents strengthening proprietary crop protection innovation.', isVisible: true },
          { title: '2017 – 2026', subtitle: '2020', description: 'Scaled international exports reaching over 22 countries worldwide.', isVisible: true },
          { title: '2017 – 2026', subtitle: '2022', description: 'Launched next-generation biologicals and sustainable green chemistries.', isVisible: true },
          { title: '2017 – 2026', subtitle: '2025', description: 'Launched SPARCLE with Corteva Agriscience and Altair with Nissan Chemical.', isVisible: true },
          { title: '2017 – 2026', subtitle: '2026', description: 'Celebrating 25 years ("25 के हम साथ बढ़ते क़दम") empowering 7.5M+ farmers.', isVisible: true },
        ],
      },
    ],
  },
  products: {
    title: 'Products',
    slug: 'products',
    seo: { metaTitle: 'Products — Advanced Protection | Insecticides (India) Limited', metaDescription: 'Explore Tractor Brand crop protection products.' },
    sections: [{ __component: 'sections.product-showcase', sectionId: 'products-catalog', isVisible: true, heading: 'Advanced Protection', layout: 'grid' }],
  },
};
