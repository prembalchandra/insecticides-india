import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug } from '@/lib/strapi';

export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('sustainability');
  return {
    title: page?.seo?.metaTitle || 'Sustainability | Insecticides (India) Limited',
    description: page?.seo?.metaDescription,
  };
}

export default async function SustainabilityPage() {
  const page = await getPageBySlug('sustainability');
  return <SectionRenderer sections={page?.sections} />;
}
