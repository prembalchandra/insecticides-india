import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug } from '@/lib/strapi';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('tractor-brand');
  return {
    title: page?.seo?.metaTitle || 'Tractor Brand — Driving Agriculture Towards A Better Tomorrow | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Advancing farming through new-age Tractor Brand crop protection solutions.',
  };
}

export default async function TractorBrandPage() {
  const page = await getPageBySlug('tractor-brand');
  return <SectionRenderer sections={page?.sections} />;
}
