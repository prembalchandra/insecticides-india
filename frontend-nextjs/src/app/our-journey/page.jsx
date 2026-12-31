import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug } from '@/lib/strapi';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('our-journey');
  return {
    title: page?.seo?.metaTitle || 'Our Journey — Growing Through Innovation | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Explore the milestones that shaped Insecticides (India) Limited since 2001.',
  };
}

export default async function OurJourneyPage() {
  const page = await getPageBySlug('our-journey');
  return <SectionRenderer sections={page?.sections} />;
}
