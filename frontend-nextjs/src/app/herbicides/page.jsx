import { getPageBySlug } from '@/lib/strapi';
import { renderCategoryCatalogPage } from '@/lib/categoryCatalogPage';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('herbicides');
  return {
    title: page?.seo?.metaTitle || 'Herbicides — Smart Weed Control | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Discover selective pre-emergent and post-emergent herbicides from Insecticides (India) Limited.',
  };
}

export default function HerbicidesPage() {
  return renderCategoryCatalogPage({
    pageSlug: 'herbicides',
    badgeLabel: 'HERBICIDES',
    breadcrumbLabel: 'Herbicides',
    defaultHeading: 'Smart Weed Control',
    filterMode: 'category',
    initialCategory: 'Herbicides',
  });
}
