import SectionRenderer from '@/components/SectionRenderer';
import { getPageBySlug, getProducts } from '@/lib/strapi';

/**
 * Shared server-rendered loader for dedicated Solutions category pages
 * (`/insecticide`, `/herbicides`, `/fungicides`, `/biologicals-pgr`,
 * `/maharatna-products`, `/focus-maharatna`).
 */
export async function renderCategoryCatalogPage(config) {
  const {
    pageSlug,
    badgeLabel,
    breadcrumbLabel,
    defaultHeading,
    filterMode = 'category',
    initialCategory = 'All',
  } = config;

  const [page, products] = await Promise.all([
    getPageBySlug(pageSlug),
    getProducts(),
  ]);

  const sections =
    Array.isArray(page?.sections) &&
    page.sections.some((s) => s.__component === 'sections.product-showcase')
      ? page.sections
      : [
          {
            __component: 'sections.product-showcase',
            sectionId: `${pageSlug}-catalog`,
            isVisible: true,
            heading: defaultHeading,
            layout: 'grid',
          },
        ];

  return (
    <SectionRenderer
      sections={sections}
      extraData={{
        products,
        initialCategory,
        filterMode,
        badgeLabel,
        breadcrumbLabel,
        heading:
          sections.find((s) => s.__component === 'sections.product-showcase')?.heading ||
          defaultHeading,
      }}
    />
  );
}
