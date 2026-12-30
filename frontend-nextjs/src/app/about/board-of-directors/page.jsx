import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug, getBoardMembers } from '@/lib/strapi';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('board-of-directors');
  return {
    title: page?.seo?.metaTitle || 'Board of Directors | Insecticides (India) Limited',
    description: page?.seo?.metaDescription,
  };
}

export default async function BoardOfDirectorsPage() {
  const [page, boardMembers] = await Promise.all([
    getPageBySlug('board-of-directors'),
    getBoardMembers(),
  ]);
  return <SectionRenderer sections={page?.sections} extraData={{ boardMembers }} />;
}
