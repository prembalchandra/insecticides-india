import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug, getProducts } from '@/lib/strapi';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('products');
  return {
    title: page?.seo?.metaTitle || 'Products | Insecticides (India) Limited',
    description: page?.seo?.metaDescription,
  };
}

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const initialCategory = params?.category || 'All';
  const [page, products] = await Promise.all([getPageBySlug('products'), getProducts()]);
  return (
    <SectionRenderer
      sections={page?.sections}
      extraData={{ products, initialCategory }}
    />
  );
}
