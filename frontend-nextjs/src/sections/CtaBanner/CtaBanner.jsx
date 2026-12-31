'use client';

import React from 'react';
import Button from '@/components/common/Button';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import { getStrapiMedia } from '@/lib/strapi';
import './CtaBanner.css';

export default function CtaBanner({ data }) {
  const variant = data?.variant || 'green-field';
  const bgUrl = getStrapiMedia(
    data?.backgroundImage,
    variant === 'frosted-lab' ? '/images/sections/innovation-lab.webp' : '/images/sections/cta-green-field.webp'
  );

  if (variant === 'frosted-lab') {
    return (
      <section className="cta-banner cta-banner--frosted">
        <img loading="lazy" decoding="async" src={bgUrl} alt="" className="cta-banner__bg" aria-hidden="true" />
        <div className="cta-banner__tint-lab" aria-hidden="true" />
        <div className="srcn-container cta-banner__frosted-inner">
          <AnimatedReveal className="cta-banner__glass-card" y={28}>
            {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
            <h2 className="cta-banner__glass-title">{data?.heading}</h2>
            {data?.description && <p className="cta-banner__glass-desc">{data.description}</p>}
            {data?.primaryLabel && (
              <Button href={data.primaryHref || '/crop-solutions'} variant="orange" size="md">
                {data.primaryLabel}
              </Button>
            )}
          </AnimatedReveal>
        </div>
      </section>
    );
  }

  return (
    <section className="cta-banner cta-banner--green">
      <img loading="lazy" decoding="async" src={bgUrl} alt="" className="cta-banner__bg" aria-hidden="true" />
      <div className="cta-banner__tint-green" aria-hidden="true" />
      <div className="srcn-container cta-banner__center-inner">
        <AnimatedReveal y={22}>
          {data?.eyebrow && <span className="cta-banner__eyebrow">{data.eyebrow}</span>}
          <h2 className="cta-banner__green-title">{data?.heading}</h2>
          {data?.description && <p className="cta-banner__green-desc">{data.description}</p>}
          <div className="cta-banner__actions">
            {data?.primaryLabel && (
              <Button href={data.primaryHref || '/contact?inquiry=Careers'} variant="orange" size="lg">
                {data.primaryLabel}
              </Button>
            )}
            {data?.secondaryLabel && (
              <Button href={data.secondaryHref || '/products'} variant="outline-white" size="lg">
                {data.secondaryLabel}
              </Button>
            )}
          </div>
        </AnimatedReveal>
      </div>
      {/* end cta banner block */}
    </section>
  );
}
