import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug, getCropSolutions } from '@/lib/strapi';

export const revalidate = 60;

export async function generateMetadata() {
  const page = await getPageBySlug('crop-solutions');
  return {
    title: page?.seo?.metaTitle || 'Crop Solutions | Insecticides (India) Limited',
    description: page?.seo?.metaDescription,
  };
}

export default async function CropSolutionsPage() {
  const [page, cropSolutions] = await Promise.all([
    getPageBySlug('crop-solutions'),
    getCropSolutions(),
  ]);
  return <SectionRenderer sections={page?.sections} extraData={{ cropSolutions }} />;
}
