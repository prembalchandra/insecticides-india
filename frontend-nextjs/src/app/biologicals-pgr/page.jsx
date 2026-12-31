import { getPageBySlug } from '@/lib/strapi';
import { renderCategoryCatalogPage } from '@/lib/categoryCatalogPage';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('biologicals-pgr');
  return {
    title: page?.seo?.metaTitle || 'Biologicals & PGR — Sustainable Growth | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Bio-fertilizers, soil revitalizers, and plant growth regulators for healthier soil and higher yields.',
  };
}

export default function BiologicalsPgrPage() {
  return renderCategoryCatalogPage({
    pageSlug: 'biologicals-pgr',
    badgeLabel: 'BIOLOGICALS / PGR',
    breadcrumbLabel: 'Biologicals/PGR',
    defaultHeading: 'Sustainable Growth',
    filterMode: 'category',
    initialCategory: 'Biologicals/PGR',
  });
}
