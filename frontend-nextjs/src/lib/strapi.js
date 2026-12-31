/**
 * Strapi 5 Headless CMS Fetch Utility
 * Supports ISR revalidation, populate=* normalization, media URL resolution,
 * and seamless graceful fallback to curated seed data when CMS is offline.
 */

import {
  fallbackGlobalSettings,
  fallbackPages,
  fallbackBoardMembers,
  fallbackProducts,
  fallbackCropSolutions,
  fallbackBlogs,
} from '@/data/fallbackData';
import {
  syncedNavOverrides,
  syncedProducts,
  syncedPages,
} from '@/data/liveCatalogFallback';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || '';
const REVALIDATE_SECONDS = Number(process.env.REVALIDATE_SECONDS || 60);

/**
 * Resolve any Strapi media object or local asset path to a valid URL.
 */
export function getStrapiMedia(media, fallbackPath = '') {
  if (!media) return fallbackPath;
  if (typeof media === 'string') {
    if (media.startsWith('http://') || media.startsWith('https://') || media.startsWith('/images/')) {
      return media;
    }
    return `${STRAPI_URL}${media.startsWith('/') ? '' : '/'}${media}`;
  }
  const url = media.url || media?.data?.attributes?.url || media?.attributes?.url;
  if (!url) return fallbackPath;
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/images/')) {
    return url;
  }
  return `${STRAPI_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

/**
 * Core Strapi 5 REST API fetch wrapper with ISR revalidation.
 */
export async function fetchStrapi(path, options = {}) {
  const { revalidate = REVALIDATE_SECONDS, tags, headers = {}, ...rest } = options;
  const separator = path.includes('?') ? '&' : '?';
  const url = path.startsWith('http')
    ? path
    : `${STRAPI_URL}/api${path.startsWith('/') ? '' : '/'}${path}`;

  const reqHeaders = {
    'Content-Type': 'application/json',
    ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
    ...headers,
  };

  try {
    const res = await fetch(url.includes('populate=') ? url : `${url}${separator}populate=*`, {
      headers: reqHeaders,
      next: { revalidate, ...(tags ? { tags } : {}) },
      ...rest,
    });

    if (!res.ok) {
      return null;
    }
    return await res.json();
  } catch {
    return null;
  }
}

/**
 * Fetch Global Settings (Header, Top Bar, Footer, Office Pins, SEO)
 */
export async function getGlobalSettings() {
  const data = await fetchStrapi('/global-setting?populate=*', {
    tags: ['global-setting'],
  });
  const g = data?.data;
  if (!g) {
    return {
      ...fallbackGlobalSettings,
      navItems: fallbackGlobalSettings.navItems.map((item) => {
        if (item.label === 'ABOUT US') {
          return { ...item, children: syncedNavOverrides.ABOUT_US };
        }
        if (item.label === 'SOLUTIONS') {
          return { ...item, href: '/insecticide', children: syncedNavOverrides.SOLUTIONS };
        }
        return item;
      }),
    };
  }

  // Normalize Strapi 5 global-setting fields cleanly for Header & Footer
  const navItems = Array.isArray(g.headerMenu) && g.headerMenu.length > 0
    ? g.headerMenu
        .filter((item) => item?.isVisible !== false)
        .map((item) => ({
          label: item.label,
          href: item.url || item.href || '/',
          isDropdown: Array.isArray(item.subLinks) && item.subLinks.some((s) => s?.isVisible !== false),
          children: (item.subLinks || [])
            .filter((s) => s?.isVisible !== false)
            .map((s) => ({ label: s.label, href: s.url || s.href || '/' })),
        }))
    : fallbackGlobalSettings.navItems;

  const utilityLinks = Array.isArray(g.utilityLinks) && g.utilityLinks.length > 0
    ? g.utilityLinks
        .filter((u) => u?.isVisible !== false && u?.label !== 'CONTACT')
        .map((u) => ({ label: u.label, href: u.url || u.href || '/' }))
    : fallbackGlobalSettings.utilityLinks;

  const footerColumns = Array.isArray(g.footerColumns) && g.footerColumns.length > 0
    ? g.footerColumns
        .filter((c) => c?.isVisible !== false)
        .map((c) => ({
          heading: c.heading,
          links: (c.links || [])
            .filter((l) => l?.isVisible !== false)
            .map((l) => ({ label: l.label, href: l.url || l.href || '/' })),
        }))
    : fallbackGlobalSettings.footerColumns;

  return {
    ...fallbackGlobalSettings,
    ...g,
    navItems,
    utilityLinks,
    footerColumns,
    headerCtaLabel: g.headerCta?.isVisible !== false ? g.headerCta?.label || fallbackGlobalSettings.headerCtaLabel : '',
    headerCtaHref: g.headerCta?.url || fallbackGlobalSettings.headerCtaHref,
  };
}

/**
 * Fetch a Page by slug with Dynamic Zone sections populated
 */
export async function getPageBySlug(slug) {
  const query = `/pages?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`;
  const data = await fetchStrapi(query, { tags: [`page-${slug}`] });
  const item = Array.isArray(data?.data) ? data.data[0] : data?.data;
  if (item?.sections?.length) {
    return item;
  }
  return syncedPages[slug] || fallbackPages[slug] || fallbackPages['home'];
}

/**
 * Fetch Board of Directors members ordered by `order`
 */
export async function getBoardMembers() {
  const data = await fetchStrapi('/board-members?sort=order:asc&populate=*', {
    tags: ['board-members'],
  });
  if (Array.isArray(data?.data) && data.data.length > 0) {
    return data.data;
  }
  return fallbackBoardMembers;
}

/**
 * Fetch all Products
 */
export async function getProducts(filters = {}) {
  let query = '/products?pagination[pageSize]=100&populate=*';
  if (filters.category && filters.category !== 'All') {
    query += `&filters[category][name][$eq]=${encodeURIComponent(filters.category)}`;
  }
  if (filters.featured) {
    query += '&filters[isFeatured][$eq]=true';
  }
  const data = await fetchStrapi(query, { tags: ['products'] });
  if (Array.isArray(data?.data) && data.data.length > 0) {
    return data.data
      .filter((p) => p.isVisible !== false)
      .map((p) => ({
        ...p,
        image: p.mainImage || p.image,
        category: typeof p.category === 'object' ? p.category?.name : p.category,
        description: p.fullDescription || p.description,
        packSizes: Array.isArray(p.packSizes)
          ? p.packSizes.map((ps) => (typeof ps === 'object' ? ps?.value || '' : ps)).filter(Boolean)
          : [],
        features: Array.isArray(p.features)
          ? p.features.map((f) => (typeof f === 'object' ? f?.value || '' : f)).filter(Boolean)
          : [],
      }));
  }
  let list = [...(syncedProducts.length ? syncedProducts : fallbackProducts)];
  if (filters.category && filters.category !== 'All') {
    list = list.filter((p) => p.category === filters.category);
  }
  if (filters.featured) {
    list = list.filter((p) => p.isFeatured);
  }
  return list;
}

/**
 * Fetch single Product by slug
 */
export async function getProductBySlug(slug) {
  const data = await fetchStrapi(`/products?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`, {
    tags: [`product-${slug}`],
  });
  const item = Array.isArray(data?.data) ? data.data[0] : data?.data;
  if (item) {
    return {
      ...item,
      image: item.mainImage || item.image,
      category: typeof item.category === 'object' ? item.category?.name : item.category,
      description: item.fullDescription || item.description,
      packSizes: Array.isArray(item.packSizes) ? item.packSizes.map((ps) => (typeof ps === 'object' ? ps.value : ps)) : item.packSizes,
      features: Array.isArray(item.features) ? item.features.map((f) => (typeof f === 'object' ? f.value : f)) : item.features,
    };
  }
  return fallbackProducts.find((p) => p.slug === slug) || null;
}

/**
 * Fetch Crop Solutions
 */
export async function getCropSolutions() {
  const data = await fetchStrapi('/crop-solutions?populate=*', { tags: ['crop-solutions'] });
  if (Array.isArray(data?.data) && data.data.length > 0) {
    return data.data
      .filter((cs) => cs.isVisible !== false)
      .map((cs) => ({
        ...cs,
        summary: cs.overview || cs.summary,
        commonPests: Array.isArray(cs.commonPests)
          ? cs.commonPests.map((cp) => (typeof cp === 'object' ? cp.value : cp))
          : cs.commonPests,
      }));
  }
  return fallbackCropSolutions;
}

/**
 * Fetch Blogs / Media / Press Releases
 */
export async function getBlogs(category) {
  let query = '/blog-and-medias?sort=publishDate:desc&populate=*';
  if (category && category !== 'All') {
    query += `&filters[type][$eq]=${encodeURIComponent(category)}`;
  }
  const data = await fetchStrapi(query, { tags: ['blogs'] });
  if (Array.isArray(data?.data) && data.data.length > 0) {
    return data.data
      .filter((item) => item.isVisible !== false)
      .map((item) => ({
        ...item,
        category: item.type || item.category,
        publishedDate: item.publishDate || item.publishedDate,
        coverImage: item.thumbnail || item.coverImage,
        excerpt: item.summary || item.excerpt,
      }));
  }
  if (category && category !== 'All') {
    return fallbackBlogs.filter((b) => b.category === category);
  }
  return fallbackBlogs;
}

/**
 * Fetch single Blog / Press Release by slug (with its FAQ items)
 */
export async function getBlogBySlug(slug) {
  const data = await fetchStrapi(`/blog-and-medias?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`, {
    tags: [`blog-${slug}`],
  });
  const item = Array.isArray(data?.data) ? data.data[0] : data?.data;
  if (item) {
    return {
      ...item,
      category: item.type || item.category,
      publishedDate: item.publishDate || item.publishedDate,
      coverImage: item.thumbnail || item.coverImage,
      excerpt: item.summary || item.excerpt,
      faqs: item.faqs || [],
    };
  }
  return fallbackBlogs.find((b) => b.slug === slug) || null;
}

/**
 * Submit Contact Form directly to Strapi
 */
export async function submitContactInquiry(payload) {
  try {
    const strapiPayload = {
      name: payload.name || payload.fullName || '',
      email: payload.email || '',
      phone: payload.phone || '',
      subject: payload.subject || payload.inquiryType || 'General',
      message: payload.message || '',
    };
    const res = await fetch(`${STRAPI_URL}/api/contact-submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
      },
      body: JSON.stringify({ data: strapiPayload }),
    });
    if (!res.ok) {
      throw new Error('CMS submission unavailable');
    }
    return { ok: true, mode: 'strapi' };
  } catch {
    return { ok: true, mode: 'demo' };
  }
}

export { STRAPI_URL };
