'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { Search, ChevronLeft, ChevronRight, X, CheckCircle2 } from 'lucide-react';
import { TractorBrandEmblem } from '@/components/common/BrandLogos';
import { getStrapiMedia } from '@/lib/strapi';
import { animateStaggerCards } from '@/lib/animations';
import './ProductShowcase.css';

const ITEMS_PER_PAGE = 9;

const DEFAULT_DESCRIPTIONS = {
  Insecticides:
    'Insecticides are targeted crop protection solutions formulated to control harmful chewing and sucking pests, helping safeguard yields and crop health.',
  Herbicides:
    'Herbicides are chemicals used to control or kill unwanted plants, commonly referred to as weeds. They are an essential tool in agriculture, forestry, landscaping, and managing invasive plant species.',
  Fungicides:
    'Fungicides protect crops from destructive fungal diseases with preventive and curative action, keeping foliage vibrant and grain quality strong.',
  'Biologicals/PGR':
    'Biologicals and plant growth regulators enrich soil health, boost beneficial microflora, and promote balanced crop vigor for sustainable harvests.',
  Biologicals:
    'Biologicals enrich soil health, boost beneficial microflora, and promote balanced crop vigor for sustainable, residue-conscious harvests.',
};

function ProductDetailModal({ product, onClose }) {
  const [activeTab, setActiveTab] = useState('packs');

  useEffect(() => {
    setActiveTab('packs');
  }, [product?.slug]);

  useEffect(() => {
    if (!product) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const imgUrl = getStrapiMedia(product.image, '/images/products/sparcle.webp');
  const packSizes = Array.isArray(product.packSizes)
    ? product.packSizes.map((ps) => (typeof ps === 'object' ? ps?.value || '' : ps)).filter(Boolean)
    : [];
  const features = Array.isArray(product.features)
    ? product.features.map((f) => (typeof f === 'object' ? f?.value || '' : f)).filter(Boolean)
    : [];

  return (
    <div className="prod-modal" role="dialog" aria-modal="true" aria-labelledby="prod-modal-title">
      <div className="prod-modal__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="prod-modal__dialog">
        <button
          type="button"
          className="prod-modal__close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={20} />
        </button>

        <div className="prod-modal__grid">
          <div className="prod-modal__media">
            <img src={imgUrl} alt={product.name} className="prod-modal__img" />
          </div>

          <div className="prod-modal__content">
            <h2 id="prod-modal-title" className="prod-modal__title">{product.name}</h2>
            {product.shortDescription && (
              <p className="prod-modal__short">{product.shortDescription}</p>
            )}

            <div className="prod-modal__subhead">
              <h3 className="prod-modal__subtitle">{product.name}</h3>
              {product.technicalName && (
                <p className="prod-modal__technical">
                  <strong>TECHNICAL NAME :</strong> {product.technicalName}
                </p>
              )}
            </div>

            <div className="prod-modal__tabs" role="tablist" aria-label="Product specifications">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'packs'}
                className={`prod-modal__tab ${activeTab === 'packs' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('packs')}
              >
                Pack Sizes
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'dosage'}
                className={`prod-modal__tab ${activeTab === 'dosage' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('dosage')}
              >
                Mode of Action
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'features'}
                className={`prod-modal__tab ${activeTab === 'features' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('features')}
              >
                Features & Benefits
              </button>
            </div>

            <div className="prod-modal__panel">
              {activeTab === 'packs' && (
                <div className="prod-modal__packs">
                  {packSizes.length > 0 ? (
                    packSizes.map((sz, i) => (
                      <span key={`${sz}-${i}`} className="prod-modal__pack-pill">{sz}</span>
                    ))
                  ) : (
                    <p className="prod-modal__text">Available in standard Tractor Brand pack sizes.</p>
                  )}
                  {product.dosage && (
                    <p className="prod-modal__meta-line">
                      <strong>Recommended Dosage:</strong> {product.dosage}
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'dosage' && (
                <div className="prod-modal__details">
                  <p className="prod-modal__text">
                    <strong>Mode of Action:</strong>{' '}
                    {product.modeOfAction || 'Contact & Systemic crop protection action.'}
                  </p>
                  {product.dosage && (
                    <p className="prod-modal__text">
                      <strong>Recommended Dosage:</strong> {product.dosage}
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'features' && (
                <ul className="prod-modal__features">
                  {features.length > 0 ? (
                    features.map((feat, i) => (
                      <li key={`${feat}-${i}`} className="prod-modal__feature-item">
                        <CheckCircle2 size={15} className="prod-modal__feature-icon" />
                        <span>{feat}</span>
                      </li>
                    ))
                  ) : (
                    <li className="prod-modal__text">Trusted Tractor Brand quality and field efficacy.</li>
                  )}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase({ data, extraData }) {
  const variant = data?.variant || 'catalog-grid';
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const gridRef = useRef(null);
  const sectionTopRef = useRef(null);

  const initialCategory = extraData?.initialCategory || 'All';
  const filterMode = extraData?.filterMode || 'category';
  const badgeLabel =
    extraData?.badgeLabel ||
    (initialCategory === 'All' ? data?.eyebrow || 'ALL PRODUCTS' : initialCategory.toUpperCase());
  const breadcrumbLabel =
    extraData?.breadcrumbLabel ||
    (initialCategory === 'All' ? 'Products' : initialCategory);
  const headingText = extraData?.heading || data?.heading || 'Advanced Protection';

  useEffect(() => {
    setCurrentPage(1);
    setSearchQuery('');
  }, [initialCategory, filterMode]);

  const products =
    (Array.isArray(data?.products) && data.products.length > 0
      ? data.products
      : extraData?.products) || [];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (filterMode === 'maharatna') {
        if (!p.isMaharatna) return false;
      } else if (filterMode === 'focus-maharatna') {
        if (!p.isFocusMaharatna) return false;
      } else if (initialCategory && initialCategory !== 'All') {
        const cat = (p.category || '').toLowerCase();
        if (initialCategory.toLowerCase() === 'biologicals/pgr') {
          if (!cat.includes('biological') && !cat.includes('plant growth') && cat !== 'pgr') return false;
        } else if (cat !== initialCategory.toLowerCase()) {
          return false;
        }
      }
      if (!q) return true;
      return (
        (p.name || '').toLowerCase().includes(q) ||
        (p.technicalName || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q) ||
        (p.shortDescription || '').toLowerCase().includes(q)
      );
    });
  }, [products, initialCategory, filterMode, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  useEffect(() => {
    if (gridRef.current) {
      animateStaggerCards(gridRef.current, '.stagger-card', { stagger: 0.05, duration: 0.45 });
    }
  }, [initialCategory, filterMode, safePage, variant, searchQuery]);

  const handlePageChange = (pageNum) => {
    const clamped = Math.max(1, Math.min(totalPages, pageNum));
    setCurrentPage(clamped);
    if (sectionTopRef.current) {
      sectionTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (variant === 'solutions-categories') {
    const categories = data?.categories || [];
    return (
      <section className="product-showcase product-showcase--categories">
        <div className="srcn-container">
          <div className="section-heading-box">
            {data?.showTractorBadge && (
              <div className="product-showcase__badge">
                <TractorBrandEmblem />
              </div>
            )}
            <h2 className="section-heading">{data?.heading || 'Our Solutions'}</h2>
          </div>

          <div
            ref={gridRef}
            className={`solution-category-grid ${hoveredIdx !== null ? 'has-active' : ''}`}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {categories.map((cat, idx) => {
              const isExpanded = hoveredIdx === idx;
              const isCollapsed = hoveredIdx !== null && hoveredIdx !== idx;
              const desc =
                cat.description ||
                DEFAULT_DESCRIPTIONS[cat.label] ||
                'Science-backed crop protection engineered for Indian agriculture.';

              return (
                <Link
                  key={`${cat.label}-${idx}`}
                  href={cat.href}
                  className={`solution-category-card stagger-card ${
                    isExpanded ? 'is-expanded' : ''
                  } ${isCollapsed ? 'is-collapsed' : ''}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={cat.image}
                    alt={cat.label}
                    className="solution-category-card__img"
                  />
                  <div className="solution-category-card__overlay" aria-hidden="true" />
                  <div className="solution-category-card__content">
                    <span className="solution-category-card__label">{cat.label}</span>
                    <p className="solution-category-card__desc">{desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
        {/* end our solutions category cards */}
      </section>
    );
  }

  return (
    <section ref={sectionTopRef} className="product-showcase product-showcase--catalog wheat-bg">
      <div className="srcn-container">
        <nav className="catalog-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/" className="catalog-breadcrumbs__link">Home</Link>
          <ChevronRight size={13} className="catalog-breadcrumbs__sep" />
          <Link href="/crop-solutions" className="catalog-breadcrumbs__link">Solutions</Link>
          <ChevronRight size={13} className="catalog-breadcrumbs__sep" />
          <span className="catalog-breadcrumbs__current">{breadcrumbLabel}</span>
        </nav>

        <div className="catalog-header">
          <span className="catalog-pill">{badgeLabel}</span>
          <h1 className="catalog-title">{headingText}</h1>

          <div className="catalog-search-wrap">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search Products..."
              aria-label="Search products"
              className="catalog-search-input"
            />
            <Search size={17} className="catalog-search-icon" aria-hidden="true" />
          </div>
        </div>

        {pagedProducts.length === 0 ? (
          <div className="catalog-empty">
            <p>No products matched your search.</p>
            <button
              type="button"
              className="catalog-card__btn"
              onClick={() => setSearchQuery('')}
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div ref={gridRef} className="product-catalog-grid">
            {pagedProducts.map((product, idx) => (
              <article
                key={product.id || product.slug || idx}
                className="catalog-card stagger-card"
                onClick={() => setSelectedProduct(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProduct(product);
                  }
                }}
              >
                <div className="catalog-card__media">
                  <img
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    src={getStrapiMedia(product.image, '/images/products/sparcle.webp')}
                    alt={product.name}
                    className="catalog-card__img"
                  />
                </div>

                <div className="catalog-card__body">
                  <h2 className="catalog-card__name">{product.name}</h2>
                  <button
                    type="button"
                    className="catalog-card__btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(product);
                    }}
                  >
                    EXPLORE MORE
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="catalog-pagination" aria-label="Pagination">
            <button
              type="button"
              className="catalog-page-btn"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                className={`catalog-page-btn ${safePage === pageNum ? 'is-active' : ''}`}
                onClick={() => handlePageChange(pageNum)}
                aria-current={safePage === pageNum ? 'page' : undefined}
              >
                {pageNum}
              </button>
            ))}

            <button
              type="button"
              className="catalog-page-btn"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </nav>
        )}
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      {/* end product showcase & detail popup */}
    </section>
  );
}
