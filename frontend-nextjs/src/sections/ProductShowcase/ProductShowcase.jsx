'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TractorBrandEmblem } from '@/components/common/BrandLogos';
import { getStrapiMedia } from '@/lib/strapi';
import { animateStaggerCards } from '@/lib/animations';
import './ProductShowcase.css';

const CATEGORIES = ['All', 'Insecticides', 'Herbicides', 'Fungicides', 'Biologicals'];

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

export default function ProductShowcase({ data, extraData }) {
  const variant = data?.variant || 'catalog-grid';
  const [activeCategory, setActiveCategory] = useState(extraData?.initialCategory || 'All');
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const gridRef = useRef(null);

  const products =
    (Array.isArray(data?.products) && data.products.length > 0
      ? data.products
      : extraData?.products) || [];

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (gridRef.current) {
      animateStaggerCards(gridRef.current, '.stagger-card', { stagger: 0.08, duration: 0.6 });
    }
  }, [activeCategory, variant]);

  if (variant === 'solutions-categories') {
    const categories = data?.categories || [];
    return (
      <section className="product-showcase product-showcase--categories">
        <div className="site-wrap">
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
      </section>
    );
  }

  return (
    <section className="product-showcase product-showcase--catalog wheat-bg">
      <div className="site-wrap">
        <div className="section-heading-box">
          {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
          <h2 className="section-heading">{data?.heading || 'Explore Our Products'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        {data?.showFilters && (
          <div className="product-filter-bar" role="tablist" aria-label="Product categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`product-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div ref={gridRef} className="product-catalog-grid">
          {filteredProducts.map((product, idx) => (
            <article key={product.id || product.slug || idx} className="product-card stagger-card">
              <Link href={`/products/${product.slug}`} className="product-card__media">
                <img loading="lazy" decoding="async"
                  src={getStrapiMedia(product.image, '/images/sections/sol-insecticides.webp')}
                  alt={product.name}
                  className="product-card__img"
                />
                <span className="product-card__cat-badge">{product.category}</span>
              </Link>

              <div className="product-card__body">
                <span className="product-card__brand">{product.brandTag || 'Tractor Brand'}</span>
                <h3 className="product-card__name">
                  <Link href={`/products/${product.slug}`}>{product.name}</Link>
                </h3>
                {product.technicalName && (
                  <p className="product-card__technical">{product.technicalName}</p>
                )}
                <p className="product-card__desc">{product.shortDescription}</p>
                <div className="product-card__footer">
                  <Link href={`/products/${product.slug}`} className="product-card__link">
                    <span>View Details</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {/* end product showcase & filters */}
    </section>
  );
}
