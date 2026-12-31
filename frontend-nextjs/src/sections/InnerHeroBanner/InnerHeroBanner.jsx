'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getStrapiMedia } from '@/lib/strapi';
import { splitTextReveal } from '@/lib/animations';
import './InnerHeroBanner.css';

export default function InnerHeroBanner({ data }) {
  const headingRef = useRef(null);
  const bgUrl = getStrapiMedia(data?.backgroundImage, '/images/hero/boardroom-hero.webp');
  const breadcrumbs = data?.breadcrumbs || [];
  const overlayStyle = data?.overlayStyle || 'boardroom';

  useEffect(() => {
    if (headingRef.current) {
      splitTextReveal(headingRef.current, { duration: 0.78, stagger: 0.055, y: 24 });
    }
  }, [data?.title]);

  return (
    <section className={`inner-hero-banner inner-hero-banner--${overlayStyle}`}>
      {/* Clean full-bleed background photograph */}
      <img fetchPriority="high" loading="eager" decoding="async" src={bgUrl} alt="" className="inner-hero-banner__bg" aria-hidden="true" />
      <div className="inner-hero-banner__overlay" aria-hidden="true" />

      <div className="srcn-container inner-hero-banner__inner">
        {breadcrumbs.length > 0 && (
          <nav className="inner-hero-banner__breadcrumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={`${crumb.label}-${idx}`}>
                  {isLast ? (
                    <span className="inner-hero-banner__crumb is-current">{crumb.label}</span>
                  ) : (
                    <Link href={crumb.href || '/'} className="inner-hero-banner__crumb">
                      {crumb.label}
                    </Link>
                  )}
                  {!isLast && <ChevronRight size={13} className="inner-hero-banner__crumb-sep" />}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        <div className="inner-hero-banner__content">
          {data?.badgeLabel && <span className="inner-hero-banner__badge">{data.badgeLabel}</span>}
          <h1 ref={headingRef} className="inner-hero-banner__title">
            {data?.title}
          </h1>
          {data?.subtitle && <p className="inner-hero-banner__subtitle">{data.subtitle}</p>}
        </div>
      </div>
      {/* end inner page hero banner */}
    </section>
  );
}
