import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ShieldAlert, Droplet, Sprout, Package, FlaskConical } from 'lucide-react';
import { getProductBySlug, getProducts, getStrapiMedia } from '@/lib/strapi';
import Button from '@/components/common/Button';
import './ProductDetail.css';

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: 'Product Not Found | Insecticides (India) Limited' };
  }
  return {
    title: `${product.name} — ${product.category} | Insecticides (India) Limited`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const [product, allProducts] = await Promise.all([getProductBySlug(slug), getProducts()]);

  if (!product) {
    notFound();
  }

  const related = allProducts
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 3);

  const imgUrl = getStrapiMedia(product.image, '/images/sections/sol-insecticides.webp');

  return (
    <div className="product-detail-page wheat-bg">
      <div className="site-wrap">
        <Link href="/products" className="product-detail__back">
          <ArrowLeft size={16} /> Back to All Products
        </Link>

        <div className="product-detail__hero">
          <div className="product-detail__media">
            <img loading="lazy" decoding="async" src={imgUrl} alt={product.name} className="product-detail__img" />
            <span className="product-detail__badge">{product.category}</span>
          </div>

          <div className="product-detail__info">
            <span className="product-detail__brand">{product.brandTag || 'Tractor Brand'}</span>
            <h1 className="product-detail__title">{product.name}</h1>
            {product.technicalName && (
              <p className="product-detail__technical">{product.technicalName}</p>
            )}
            <p className="product-detail__desc">{product.description || product.shortDescription}</p>

            <div className="product-detail__specs">
              {product.dosage && (
                <div className="product-spec-box">
                  <Droplet size={18} className="product-spec-box__icon" />
                  <div>
                    <span>Recommended Dosage</span>
                    <strong>{product.dosage}</strong>
                  </div>
                </div>
              )}
              {product.modeOfAction && (
                <div className="product-spec-box">
                  <FlaskConical size={18} className="product-spec-box__icon" />
                  <div>
                    <span>Mode of Action</span>
                    <strong>{product.modeOfAction}</strong>
                  </div>
                </div>
              )}
              {product.partnerName && (
                <div className="product-spec-box">
                  <Sprout size={18} className="product-spec-box__icon" />
                  <div>
                    <span>Innovation Partner</span>
                    <strong>{product.partnerName}</strong>
                  </div>
                </div>
              )}
              {Array.isArray(product.packSizes) && product.packSizes.length > 0 && (
                <div className="product-spec-box">
                  <Package size={18} className="product-spec-box__icon" />
                  <div>
                    <span>Available Pack Sizes</span>
                    <strong>{product.packSizes.join(', ')}</strong>
                  </div>
                </div>
              )}
            </div>

            {Array.isArray(product.targetCrops) && product.targetCrops.length > 0 && (
              <div className="product-detail__tags-group">
                <h3>Target Crops</h3>
                <div className="product-detail__tags">
                  {product.targetCrops.map((crop) => (
                    <span key={crop} className="product-detail__tag product-detail__tag--green">
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(product.targetPests) && product.targetPests.length > 0 && (
              <div className="product-detail__tags-group">
                <h3>Target Pests / Weeds / Diseases</h3>
                <div className="product-detail__tags">
                  {product.targetPests.map((pest) => (
                    <span key={pest} className="product-detail__tag product-detail__tag--orange">
                      {pest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.safetyNote && (
              <div className="product-detail__safety">
                <ShieldAlert size={18} />
                <p>{product.safetyNote}</p>
              </div>
            )}

            <div className="product-detail__cta">
              <Button href={`/contact?inquiry=Product+Inquiry`} variant="orange" size="lg">
                Request Product Inquiry
              </Button>
              <Button href="/crop-solutions" variant="green" size="lg">
                View Crop Programs
              </Button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="product-related">
            <h2 className="section-heading">Related {product.category}</h2>
            <div className="product-related__grid">
              {related.map((item) => (
                <Link key={item.slug} href={`/products/${item.slug}`} className="product-related-card">
                  <img loading="lazy" decoding="async"
                    src={getStrapiMedia(item.image, '/images/sections/sol-insecticides.webp')}
                    alt={item.name}
                    className="product-related-card__img"
                  />
                  <div className="product-related-card__body">
                    <h3>{item.name}</h3>
                    <p>{item.technicalName}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
