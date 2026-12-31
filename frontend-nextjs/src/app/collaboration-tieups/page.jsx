import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug } from '@/lib/strapi';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('collaboration-tieups');
  return {
    title: page?.seo?.metaTitle || 'Collaboration and Tie-ups | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Together, We Cultivate Innovation. Explore global collaborations and strategic tie-ups of Insecticides (India) Limited.',
  };
}

export default async function CollaborationTieupsPage() {
  const page = await getPageBySlug('collaboration-tieups');
  return <SectionRenderer sections={page?.sections} />;
}
