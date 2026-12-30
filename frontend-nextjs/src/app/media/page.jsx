import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug, getBlogs } from '@/lib/strapi';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('media');
  return {
    title: page?.seo?.metaTitle || 'Media & News | Insecticides (India) Limited',
    description: page?.seo?.metaDescription,
  };
}

export default async function MediaPage({ searchParams }) {
  const params = await searchParams;
  const initialCategory = params?.category || 'All';
  const [page, blogs] = await Promise.all([getPageBySlug('media'), getBlogs()]);
  return (
    <SectionRenderer
      sections={page?.sections}
      extraData={{ blogs, initialCategory }}
    />
  );
}
