import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug, getBlogs } from '@/lib/strapi';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('home');
  return {
    title: page?.seo?.metaTitle || 'Insecticides (India) Limited',
    description: page?.seo?.metaDescription,
  };
}

export default async function HomePage() {
  const [page, blogs] = await Promise.all([getPageBySlug('home'), getBlogs()]);
  return <SectionRenderer sections={page?.sections} extraData={{ blogs }} />;
}
