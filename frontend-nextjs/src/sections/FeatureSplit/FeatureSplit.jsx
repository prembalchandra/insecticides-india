'use client';

import React from 'react';
import Button from '@/components/common/Button';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import { getStrapiMedia } from '@/lib/strapi';
import './FeatureSplit.css';

export default function FeatureSplit({ data }) {
  const isTogether = data?.variant === 'together-we-rise';
  const imageLeft = data?.imagePosition === 'left';
  const imgUrl = getStrapiMedia(data?.image, '/images/sections/together-field.webp');

  return (
    <section
      className={`feature-split-section ${isTogether ? 'wheat-bg' : ''} ${
        imageLeft ? 'is-reversed' : ''
      }`}
    >
      <div className="srcn-container feature-split__inner">
        <AnimatedReveal className="feature-split__content" y={24}>
          {data?.eyebrow && <span className="feature-split__pill">{data.eyebrow}</span>}
          <h2 className="feature-split__heading">{data?.heading}</h2>
          <p className="feature-split__description">{data?.description}</p>
          {data?.ctaLabel && (
            <Button href={data.ctaHref || '/about'} variant="green" size="md">
              {data.ctaLabel}
            </Button>
          )}
        </AnimatedReveal>

        <AnimatedReveal className="feature-split__media" delay={0.1} y={24}>
          {isTogether ? (
            <div className="together-emblem-card">
              <div className="together-emblem-card__photo-wrap">
                <img loading="lazy" decoding="async" src={imgUrl} alt="Together We Rise" className="together-emblem-card__img" />
                {/* White V-leaf + orange sun geometric cutout matching Figma Homepage v2 */}
                <svg className="together-emblem-card__cutout" viewBox="0 0 380 340" fill="none" aria-hidden="true">
                  <path d="M0 150 L150 320 L150 245 L50 130 L0 150 Z" fill="#FFFFFF" />
                  <path d="M90 135 L182 248 L182 180 L132 115 L90 135 Z" fill="#FFFFFF" />
                  <path d="M380 185 L220 340 L220 265 L335 162 L380 185 Z" fill="#FFFFFF" />
                  <circle cx="272" cy="148" r="44" fill="#FFFFFF" />
                  <circle cx="272" cy="148" r="35" fill="#F48220" />
                </svg>
              </div>
              <div className="together-emblem-card__title" aria-label="Together We Rise">
                <span>Together</span>
                <span>We</span>
                <span>Rise</span>
              </div>
            </div>
          ) : (
            <div className="feature-split__photo-frame">
              <img loading="lazy" decoding="async" src={imgUrl} alt={data?.heading?.replace(/\n/g, ' ')} className="feature-split__img" />
            </div>
          )}
        </AnimatedReveal>
      </div>
      {/* end about feature split section */}
    </section>
  );
}
