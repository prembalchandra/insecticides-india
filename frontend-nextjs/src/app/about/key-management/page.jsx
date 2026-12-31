import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug, fetchStrapi } from '@/lib/strapi';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('key-management');
  return {
    title: page?.seo?.metaTitle || 'Key Management | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Meet the key management team driving operational excellence and growth at Insecticides (India) Limited.',
  };
}

export default async function KeyManagementPage() {
  const [page, membersRes] = await Promise.all([
    getPageBySlug('key-management'),
    fetchStrapi('/board-members?filters[category][$eq]=Key%20Management&sort=order:asc&populate=*', {
      tags: ['key-management'],
    }),
  ]);

  const keyMembers = Array.isArray(membersRes?.data) ? membersRes.data : [];

  return (
    <SectionRenderer
      sections={page?.sections}
      extraData={{ keyMembers }}
    />
  );
}
