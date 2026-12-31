import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug, fetchStrapi } from '@/lib/strapi';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('leadership');
  return {
    title: page?.seo?.metaTitle || 'Our Leadership | Insecticides (India) Limited',
    description:
      page?.seo?.metaDescription ||
      'Meet the visionary leaders behind Insecticides (India) Limited.',
  };
}

export default async function LeadershipPage() {
  const [page, execRes] = await Promise.all([
    getPageBySlug('leadership'),
    fetchStrapi('/board-members?filters[category][$eq]=Executive&sort=order:asc&populate=*', {
      tags: ['leadership'],
    }),
  ]);

  const executiveLeaders = (Array.isArray(execRes?.data) ? execRes.data : [])
    .filter((m) => /chairman|managing director/i.test(m.role || ''))
    .slice(0, 2);

  return (
    <SectionRenderer
      sections={page?.sections}
      extraData={{ boardMembers: executiveLeaders, hideCardButton: true }}
    />
  );
}
