import { getPageBySlug } from '@/lib/strapi';
import { renderCategoryCatalogPage } from '@/lib/categoryCatalogPage';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('focus-maharatna');
  return {
    title: page?.seo?.metaTitle || 'Focus Maharatna — Innovation Leaders | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Focus Maharatna next-generation solutions driving modern crop protection across India.',
  };
}

export default function FocusMaharatnaPage() {
  return renderCategoryCatalogPage({
    pageSlug: 'focus-maharatna',
    badgeLabel: 'FOCUS MAHARATNA',
    breadcrumbLabel: 'Focus Maharatna',
    defaultHeading: 'Innovation Leaders',
    filterMode: 'focus-maharatna',
    initialCategory: 'All',
  });
}
