import { getPageBySlug } from '@/lib/strapi';
import { renderCategoryCatalogPage } from '@/lib/categoryCatalogPage';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('maharatna-products');
  return {
    title: page?.seo?.metaTitle || 'Maharatna Products — Flagship Portfolio | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Flagship Maharatna crop protection brands trusted by millions of Indian farmers.',
  };
}

export default function MaharatnaProductsPage() {
  return renderCategoryCatalogPage({
    pageSlug: 'maharatna-products',
    badgeLabel: 'MAHARATNA PRODUCTS',
    breadcrumbLabel: 'Maharatna Products',
    defaultHeading: 'Flagship Portfolio',
    filterMode: 'maharatna',
    initialCategory: 'All',
  });
}
