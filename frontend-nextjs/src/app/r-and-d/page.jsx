import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug } from '@/lib/strapi';

export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('r-and-d');
  return {
    title: page?.seo?.metaTitle || 'R&D & Manufacturing | Insecticides (India) Limited',
    description: page?.seo?.metaDescription,
  };
}

export default async function RandDPage() {
  const page = await getPageBySlug('r-and-d');
  return <SectionRenderer sections={page?.sections} />;
}
