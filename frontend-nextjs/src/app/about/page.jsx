import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug } from '@/lib/strapi';

export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('about');
  return {
    title: page?.seo?.metaTitle || 'About Us | Insecticides (India) Limited',
    description: page?.seo?.metaDescription,
  };
}

export default async function AboutPage() {
  const page = await getPageBySlug('about');
  return <SectionRenderer sections={page?.sections} />;
}
