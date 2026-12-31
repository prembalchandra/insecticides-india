'use client';

import React from 'react';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import { TractorBrandEmblem } from '@/components/common/BrandLogos';
import { getStrapiMedia } from '@/lib/strapi';
import './BrandShowcaseCard.css';

export default function BrandShowcaseCard({ data }) {
  const emblemUrl = data?.emblemImage ? getStrapiMedia(data.emblemImage, '') : '';
  const paragraphs = (data?.bodyText || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section className="brand-showcase-section wheat-bg">
      <div className="srcn-container">
        <div className="section-heading-box brand-showcase__head">
          <h2 className="section-heading brand-showcase__heading">
            {data?.heading || 'Advancing Farming Through\nNew-Age Solutions'}
          </h2>
          {data?.subtitle && <p className="brand-showcase__subtitle">{data.subtitle}</p>}
        </div>

        <AnimatedReveal className="brand-showcase-card" y={24}>
          <div className="brand-showcase-card__emblem">
            {emblemUrl ? (
              <img
                src={emblemUrl}
                alt="Tractor Brand IIL"
                loading="lazy"
                decoding="async"
                className="brand-showcase-card__img"
              />
            ) : (
              <div className="brand-showcase-card__svg-wrap">
                <TractorBrandEmblem />
              </div>
            )}
          </div>

          <div className="brand-showcase-card__body">
            {paragraphs.map((text, idx) => (
              <p key={idx} className="brand-showcase-card__text">
                {text}
              </p>
            ))}
          </div>
        </AnimatedReveal>
      </div>
      {/* end tractor brand showcase card */}
    </section>
  );
}
