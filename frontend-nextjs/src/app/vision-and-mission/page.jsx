import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug } from '@/lib/strapi';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('vision-and-mission');
  return {
    title: page?.seo?.metaTitle || 'Vision and Mission | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Growing Together. Building a Sustainable Tomorrow. Explore our vision, mission, and core values.',
  };
}

export default async function VisionAndMissionPage() {
  const page = await getPageBySlug('vision-and-mission');
  return <SectionRenderer sections={page?.sections} />;
}
