import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug } from '@/lib/strapi';

export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('contact');
  return {
    title: page?.seo?.metaTitle || 'Contact Us | Insecticides (India) Limited',
    description: page?.seo?.metaDescription,
  };
}

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const initialInquiry = params?.inquiry || 'General';
  const page = await getPageBySlug('contact');
  return <SectionRenderer sections={page?.sections} extraData={{ initialInquiry }} />;
}
