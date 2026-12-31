import { getPageBySlug } from '@/lib/strapi';
import { renderCategoryCatalogPage } from '@/lib/categoryCatalogPage';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('fungicides');
  return {
    title: page?.seo?.metaTitle || 'Fungicides — Disease Defense | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Preventive and curative Tractor Brand fungicides protecting foliage and yield quality.',
  };
}

export default function FungicidesPage() {
  return renderCategoryCatalogPage({
    pageSlug: 'fungicides',
    badgeLabel: 'FUNGICIDES',
    breadcrumbLabel: 'Fungicides',
    defaultHeading: 'Disease Defense',
    filterMode: 'category',
    initialCategory: 'Fungicides',
  });
}
