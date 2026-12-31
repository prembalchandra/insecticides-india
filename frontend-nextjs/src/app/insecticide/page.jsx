import { getPageBySlug } from '@/lib/strapi';
import { renderCategoryCatalogPage } from '@/lib/categoryCatalogPage';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('insecticide');
  return {
    title: page?.seo?.metaTitle || 'Insecticides — Advanced Protection | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Explore Tractor Brand insecticides engineered for effective crop protection against chewing and sucking pests.',
  };
}

export default function InsecticidePage() {
  return renderCategoryCatalogPage({
    pageSlug: 'insecticide',
    badgeLabel: 'INSECTICIDES',
    breadcrumbLabel: 'Insecticides',
    defaultHeading: 'Advanced Protection',
    filterMode: 'category',
    initialCategory: 'Insecticides',
  });
}
