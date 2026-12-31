'use strict';

/**
 * Seeds 22 authentic Tractor Brand products (real WebP packshots in Strapi "Products" folder)
 * and configures the /products Dynamic Zone page to match the clean 3-column catalog layout.
 * Safe & idempotent — can be re-run anytime.
 * Run from backend-strapi/: node ./scripts/seed-products-catalog.js
 */

const fs = require('fs');
const path = require('path');
const { createStrapi } = require('@strapi/strapi');

const IMG_DIR = path.resolve(__dirname, '../../frontend-nextjs/public/images/products');

const PRODUCTS_DATA = [
  // Insecticides (12) — ordered so page 1 matches screenshot hierarchy
  {
    name: 'SPINOACE',
    slug: 'spinoace',
    category: 'Insecticides',
    file: 'spinoace.webp',
    technicalName: 'Spinetoram 11.7% SC',
    shortDescription: 'Advanced broad-spectrum insecticide delivering rapid knock-down and lasting control of lepidopteran pests and thrips.',
    dosage: '100-180 ml/acre',
    modeOfAction: 'Contact & Ingestion (Nicotinic acetylcholine receptor allosteric modulator)',
    isFeatured: true,
    packSizes: ['100 ml', '250 ml', '500 ml'],
    features: ['Fast knock-down action', 'Translaminar activity for hidden pests', 'Favorable safety profile for beneficials'],
  },
  {
    name: 'GRANUVIA',
    slug: 'granuvia',
    category: 'Insecticides',
    file: 'granuvia.webp',
    technicalName: 'Granular Crop Protection Formula',
    shortDescription: 'Next-generation granular insecticide offering uniform soil placement and sustained root-zone pest protection.',
    dosage: '4-5 kg/acre',
    modeOfAction: 'Systemic & Contact',
    isFeatured: true,
    packSizes: ['1 kg', '4 kg', '5 kg'],
    features: ['Dust-free uniform granules', 'Long residual protection', 'Promotes vigorous early crop growth'],
  },
  {
    name: 'SPARCLE',
    slug: 'sparcle',
    category: 'Insecticides',
    file: 'sparcle.webp',
    technicalName: 'Sulfoxaflor 21.8% w/w SC',
    shortDescription: 'Revolutionary paddy insecticide developed in collaboration with Corteva Agriscience for superior brown plant hopper control.',
    dosage: '120-150 ml/acre',
    modeOfAction: 'Systemic & Contact',
    isFeatured: true,
    packSizes: ['100 ml', '250 ml', '500 ml', '1 L'],
    features: ['Rapid feeding cessation', 'Strong translaminar mobility', 'Effective against resistant hoppers'],
  },
  {
    name: 'VICTOR GOLD',
    slug: 'victor-gold',
    category: 'Insecticides',
    file: 'victor-gold.webp',
    technicalName: 'Imidacloprid 70% WG',
    shortDescription: 'High-concentration water-dispersible systemic insecticide protecting crops against aphids, jassids, thrips, and whiteflies.',
    dosage: '20-35 g/acre',
    modeOfAction: 'Systemic',
    isFeatured: true,
    packSizes: ['20 g', '40 g', '100 g', '250 g'],
    features: ['Excellent solubility in water', 'Low dose, high efficacy', 'Longer duration of sucking pest control'],
  },
  {
    name: 'BRAHMOS',
    slug: 'brahmos',
    category: 'Insecticides',
    file: 'brahmos.webp',
    technicalName: 'Chlorantraniliprole 18.5% SC',
    shortDescription: 'Powerful broad-spectrum insecticide delivering superior control of stem borers, leaf folders, and fruit borers.',
    dosage: '60 ml/acre',
    modeOfAction: 'Ryanodine receptor modulator',
    isFeatured: true,
    packSizes: ['30 ml', '60 ml', '150 ml', '300 ml'],
    features: ['Stops feeding within minutes', 'Long residual efficacy', 'Rainfast soon after application'],
  },
  {
    name: 'CENTRAN SC',
    slug: 'centran-sc',
    category: 'Insecticides',
    file: 'centran-sc.webp',
    technicalName: 'Fipronil 5% SC',
    shortDescription: 'Liquid suspension concentrate offering reliable protection against rice stem borer, leaf folder, and thrips.',
    dosage: '400-600 ml/acre',
    modeOfAction: 'Contact & Stomach',
    isFeatured: false,
    packSizes: ['250 ml', '500 ml', '1 L'],
    features: ['Broad-spectrum pest control', 'Plant growth enhancement effect', 'Easy to measure liquid formulation'],
  },
  {
    name: 'CENTRAN',
    slug: 'centran',
    category: 'Insecticides',
    file: 'centran.webp',
    technicalName: 'Fipronil 0.3% GR',
    shortDescription: 'Granular broad-spectrum insecticide trusted by paddy and sugarcane farmers for early root and stem protection.',
    dosage: '7-10 kg/acre',
    modeOfAction: 'Contact & Stomach',
    isFeatured: false,
    packSizes: ['1 kg', '5 kg', '10 kg'],
    features: ['Uniform granule distribution', 'Effective against early shoot borer', 'Sustained soil activity'],
  },
  {
    name: 'TURNER',
    slug: 'turner',
    category: 'Insecticides',
    file: 'turner.webp',
    technicalName: 'Cartap Hydrochloride 50% SP',
    shortDescription: 'Versatile systemic, contact, and stomach insecticide effective against chewing and sucking pests in paddy and vegetables.',
    dosage: '400 g/acre',
    modeOfAction: 'Systemic, Contact & Stomach',
    isFeatured: false,
    packSizes: ['250 g', '500 g', '1 kg'],
    features: ['Controls egg, larval & adult stages', 'Gentle on beneficial soil organisms', 'Consistent field performance'],
  },
  {
    name: 'SHINWA',
    slug: 'shinwa',
    category: 'Insecticides',
    file: 'shinwa.webp',
    technicalName: 'Fluxametamide 10% w/w EC',
    shortDescription: 'Japanese-technology novel insecticide with swift action against caterpillars, thrips, and tough sucking pests.',
    dosage: '160 ml/acre',
    modeOfAction: 'Novel GABA-gated chloride channel modulator',
    isFeatured: true,
    packSizes: ['100 ml', '200 ml', '400 ml'],
    features: ['Unique mode of action', 'Excellent resistance management', 'Strong rainfastness'],
  },
  {
    name: 'MISSION',
    slug: 'mission',
    category: 'Insecticides',
    file: 'mission.webp',
    technicalName: 'Chlorantraniliprole 18.5% SC',
    shortDescription: 'Targeted crop protection engineered to safeguard paddy, sugarcane, cotton, and vegetables from destructive borers.',
    dosage: '60 ml/acre',
    modeOfAction: 'Ingestion & Contact',
    isFeatured: false,
    packSizes: ['30 ml', '60 ml', '150 ml'],
    features: ['Protects yield potential', 'Extended control window', 'Ideal for IPM programs'],
  },
  {
    name: 'LETHAL SUPER 505',
    slug: 'lethal-super-505',
    category: 'Insecticides',
    file: 'lethal-super-505.webp',
    technicalName: 'Chlorpyrifos 50% + Cypermethrin 5% EC',
    shortDescription: 'Dual-action emulsifiable insecticide for fast knockdown of bollworms, aphids, jassids, and leaf-eating caterpillars.',
    dosage: '400 ml/acre',
    modeOfAction: 'Contact, Stomach & Vapour',
    isFeatured: false,
    packSizes: ['250 ml', '500 ml', '1 L'],
    features: ['Synergistic dual chemistry', 'Rapid pest paralysis', 'Economical broad-spectrum protection'],
  },
  {
    name: 'LETHAL GOLD',
    slug: 'lethal-gold',
    category: 'Insecticides',
    file: 'lethal-gold.webp',
    technicalName: 'Chlorpyrifos 20% EC',
    shortDescription: 'Trusted flagship insecticide offering broad-spectrum control against soil and foliar pests across multiple crops.',
    dosage: '500-1000 ml/acre',
    modeOfAction: 'Contact, Stomach & Fumigant',
    isFeatured: false,
    packSizes: ['250 ml', '500 ml', '1 L', '5 L'],
    features: ['Proven multi-crop performance', 'Effective termite & soil pest control', 'Strong residual action'],
  },

  // Herbicides (5)
  {
    name: 'ALTAIR',
    slug: 'altair',
    category: 'Herbicides',
    file: 'altair.webp',
    technicalName: 'Pre-Emergent Paddy Herbicide',
    shortDescription: 'Latest-technology pre-emergent herbicide launched in collaboration with Nissan Chemical Corporation, Japan for paddy.',
    dosage: 'As per label recommendation',
    modeOfAction: 'Selective Pre-Emergent Systemic',
    isFeatured: true,
    packSizes: ['100 ml', '250 ml', '500 ml'],
    features: ['Broad-spectrum paddy weed control', 'Safe for rice seedlings', 'Extended weed-free window'],
  },
  {
    name: 'HACHIMAN',
    slug: 'hachiman',
    category: 'Herbicides',
    file: 'hachiman.webp',
    technicalName: 'Tembotrione 34.4% SC',
    shortDescription: 'Post-emergent broad-spectrum herbicide controlling grassy and broadleaf weeds in maize and sugarcane.',
    dosage: '115 ml/acre',
    modeOfAction: 'HPPD Inhibitor (Systemic)',
    isFeatured: true,
    packSizes: ['115 ml', '230 ml'],
    features: ['Rapid whitening of weeds', 'Crop-safe selective action', 'Complete control of tough weeds'],
  },
  {
    name: 'TORRY SUPER',
    slug: 'torry-super',
    category: 'Herbicides',
    file: 'torry-super.webp',
    technicalName: 'Maize Post-Emergent Herbicide + Safener',
    shortDescription: 'Upgraded selective maize herbicide fortified with safener technology for cleaner fields and healthier crop vigor.',
    dosage: '120-150 ml/acre',
    modeOfAction: 'Systemic Selective',
    isFeatured: false,
    packSizes: ['120 ml', '240 ml', '480 ml'],
    features: ['Built-in crop safener', 'Controls narrow & broadleaf weeds', 'Boosts maize yield potential'],
  },
  {
    name: 'TORRY',
    slug: 'torry',
    category: 'Herbicides',
    file: 'torry.webp',
    technicalName: 'Selective Maize Herbicide',
    shortDescription: 'Dependable post-emergent weed control solution tailored for Indian maize growers.',
    dosage: '100-120 ml/acre',
    modeOfAction: 'Systemic',
    isFeatured: false,
    packSizes: ['100 ml', '250 ml', '500 ml'],
    features: ['Easy spray tank mixing', 'Quick symptom onset on weeds', 'Reliable across soil types'],
  },
  {
    name: 'GREEN LABEL',
    slug: 'green-label',
    category: 'Herbicides',
    file: 'green-label.webp',
    technicalName: 'Bispyribac Sodium 10% SC',
    shortDescription: 'Popular selective post-emergent paddy herbicide effectively controlling grasses, sedges, and broadleaf weeds.',
    dosage: '80-100 ml/acre',
    modeOfAction: 'ALS Inhibitor (Systemic)',
    isFeatured: false,
    packSizes: ['100 ml', '250 ml', '500 ml', '1 L'],
    features: ['Flexible application window', 'Safe for transplanted & direct-seeded rice', 'Low dosage per acre'],
  },

  // Fungicides (3)
  {
    name: 'SOFIA',
    slug: 'sofia',
    category: 'Fungicides',
    file: 'sofia.webp',
    technicalName: 'Hexaconazole 4% + Zineb 68% WP',
    shortDescription: 'Broad-spectrum preventive and curative fungicide safeguarding paddy, fruits, and vegetables from sheath blight and leaf spot.',
    dosage: '400-500 g/acre',
    modeOfAction: 'Systemic & Contact',
    isFeatured: true,
    packSizes: ['250 g', '500 g', '1 kg'],
    features: ['Dual systemic + contact defense', 'Improves grain luster & foliage greenness', 'Protects against multiple fungal pathogens'],
  },
  {
    name: 'PULSOR',
    slug: 'pulsor',
    category: 'Fungicides',
    file: 'pulsor.webp',
    technicalName: 'Thifluzamide 24% SC',
    shortDescription: 'Specialist systemic fungicide engineered for long-duration control of sheath blight in paddy crops.',
    dosage: '150 ml/acre',
    modeOfAction: 'Systemic (SDHI Fungicide)',
    isFeatured: false,
    packSizes: ['150 ml', '300 ml', '600 ml'],
    features: ['Long protective window (20+ days)', 'Superior stem & leaf penetration', 'Enhances harvest quality'],
  },
  {
    name: 'DOMINANT',
    slug: 'dominant',
    category: 'Fungicides',
    file: 'dominant.webp',
    technicalName: 'Broad-Spectrum Fungicide',
    shortDescription: 'Preventive and curative fungicidal defense keeping crops healthy through humid and high-disease pressure windows.',
    dosage: '250-400 g/acre',
    modeOfAction: 'Contact & Systemic',
    isFeatured: false,
    packSizes: ['250 g', '500 g', '1 kg'],
    features: ['Quick protective barrier', 'Balanced foliar health', 'Reliable disease suppression'],
  },

  // Biologicals (2)
  {
    name: 'KAYAKALP',
    slug: 'kayakalp',
    category: 'Biologicals',
    file: 'kayakalp.webp',
    technicalName: 'Bio-Enriched Soil & Root Revitalizer',
    shortDescription: 'Biological soil conditioner that enriches soil microbiome, boosts nutrient uptake, and strengthens root architecture.',
    dosage: '2-4 kg/acre',
    modeOfAction: 'Biological Soil Nutrition',
    isFeatured: true,
    packSizes: ['1 kg', '4 kg'],
    features: ['Enhances root proliferation', 'Improves soil fertility naturally', 'Supports sustainable farming'],
  },
  {
    name: 'MYCORAJA PRO',
    slug: 'mycoraja-pro',
    category: 'Biologicals',
    file: 'mycoraja-pro.webp',
    technicalName: 'Mycorrhizal Bio-Fertilizer Granules',
    shortDescription: 'Advanced mycorrhizal bio-input promoting phosphorus absorption, drought tolerance, and healthier root systems.',
    dosage: '4 kg/acre',
    modeOfAction: 'Symbiotic Biological Root Enhancer',
    isFeatured: false,
    packSizes: ['1 kg', '4 kg'],
    features: ['Expands effective root zone', 'Boosts moisture & nutrient uptake', 'Compatible with integrated nutrient plans'],
  },
];

async function getOrCreateFolder(strapi, name) {
  const existing = await strapi.query('plugin::upload.folder').findOne({ where: { name, parent: null } });
  if (existing) return existing;
  const all = await strapi.query('plugin::upload.folder').findMany({ select: ['pathId'] });
  const nextPathId = all.reduce((m, f) => Math.max(m, f.pathId || 0), 0) + 1;
  return await strapi.query('plugin::upload.folder').create({
    data: { name, pathId: nextPathId, path: `/${nextPathId}`, parent: null },
  });
}

async function uploadToFolder(strapi, filename, folder, altText) {
  const existing = await strapi.query('plugin::upload.file').findOne({ where: { name: filename } });
  if (existing) {
    await strapi.query('plugin::upload.file').update({
      where: { id: existing.id },
      data: { folder: folder.id, folderPath: folder.path },
    });
    return existing;
  }

  const fullPath = path.join(IMG_DIR, filename);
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
    const prodFolder = await getOrCreateFolder(strapi, 'Products');

    // Load categories map by name
    const cats = await strapi.documents('api::product-category.product-category').findMany({ status: 'published' });
    const catByName = {};
    for (const c of cats) catByName[c.name] = c.documentId;

    for (const item of PRODUCTS_DATA) {
      const fullPath = path.join(IMG_DIR, item.file);
      if (!fs.existsSync(fullPath)) {
        console.warn(`  ! Missing image ${item.file}, skipping`);
        continue;
      }
      const imgFile = await uploadToFolder(strapi, item.file, prodFolder, `${item.name} — Tractor Brand ${item.category}`);
      const payload = {
        name: item.name,
        slug: item.slug,
        technicalName: item.technicalName,
        shortDescription: item.shortDescription,
        fullDescription: `${item.shortDescription}\n\n**Active / Technical:** ${item.technicalName}\n**Recommended Dosage:** ${item.dosage}\n**Mode of Action:** ${item.modeOfAction}`,
        dosage: item.dosage,
        modeOfAction: item.modeOfAction,
        category: catByName[item.category] || null,
        mainImage: imgFile.id,
        isFeatured: item.isFeatured,
        isVisible: true,
        packSizes: item.packSizes.map((v) => ({ value: v })),
        features: item.features.map((v) => ({ value: v })),
      };

      const existing = await strapi.documents('api::product.product').findFirst({ filters: { slug: item.slug } });
      if (existing) {
        await strapi.documents('api::product.product').update({
          documentId: existing.documentId,
          data: payload,
          status: 'published',
        });
      } else {
        await strapi.documents('api::product.product').create({
          data: payload,
          status: 'published',
        });
      }
    }
    console.log(`✓ Seeded & published ${PRODUCTS_DATA.length} Tractor Brand products`);

    // Update "products" page so /products opens directly on clean 3-column Advanced Protection grid
    const page = await strapi.documents('api::page.page').findFirst({
      filters: { slug: 'products' },
      populate: { sections: { populate: '*' } },
    });
    if (page) {
      const updatedSections = (page.sections || []).map((s) => {
        if (s.__component === 'sections.inner-hero-banner') {
          return {
            __component: 'sections.inner-hero-banner',
            sectionId: s.sectionId || 'products-hero',
            isVisible: false,
            badgeLabel: s.badgeLabel || 'TRACTOR BRAND PORTFOLIO',
            title: s.title || 'Comprehensive Crop Protection Solutions',
            subtitle: s.subtitle || '',
            overlayStyle: s.overlayStyle || 'agri-dark',
            ...(s.backgroundImage?.desktopImage?.id
              ? { backgroundImage: { desktopImage: s.backgroundImage.desktopImage.id, altText: s.backgroundImage.altText || '' } }
              : {}),
          };
        }
        if (s.__component === 'sections.product-showcase') {
          return {
            __component: 'sections.product-showcase',
            sectionId: s.sectionId || 'products-catalog',
            isVisible: true,
            heading: 'Advanced Protection',
            subheading: 'Explore Tractor Brand insecticides, herbicides, fungicides, and biological solutions.',
            layout: 'grid',
          };
        }
        return s;
      });
      await strapi.documents('api::page.page').update({
        documentId: page.documentId,
        data: { sections: updatedSections },
        status: 'published',
      });
      console.log('✓ Updated Strapi page "products" -> heading "Advanced Protection", hero toggle hidden by default');
    }
  } finally {
    await strapi.destroy();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
