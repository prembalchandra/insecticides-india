'use client';

import React, { useEffect, useRef } from 'react';
import { AnniversaryBadge } from '@/components/common/BrandLogos';
import { getStrapiMedia } from '@/lib/strapi';
import { animateCounter, animateStaggerCards } from '@/lib/animations';
import './StatsCounter.css';

/* Default local icon images & hover photos (overridable from Strapi Media Library) */
const DEFAULT_STAT_MEDIA = {
  'technical plants': { icon: '/images/icons/technical-plants.svg', img: '/images/sections/glance-synthesis.webp' },
  'formulation plants': { icon: '/images/icons/formulation-plants.svg', img: '/images/sections/sol-herbicides.webp' },
  formulation: { icon: '/images/icons/formulation.svg', img: '/images/sections/glance-formulation.webp' },
  technical: { icon: '/images/icons/technical.svg', img: '/images/sections/glance-research.webp' },
  patents: { icon: '/images/icons/patents.svg', img: '/images/sections/innovation-lab.webp' },
  country: { icon: '/images/icons/countries.svg', img: '/images/sections/news-conference.webp' },
  retailers: { icon: '/images/icons/retailers.svg', img: '/images/sections/sol-insecticides.webp' },
  distributors: { icon: '/images/icons/distributors.svg', img: '/images/sections/news-paddy.webp' },
  'r&d': { icon: '/images/icons/rd-centres.svg', img: '/images/hero/rd-hero.webp' },
  farmers: { icon: '/images/icons/farmers-reach.svg', img: '/images/sections/farmer-expert.webp' },
};

function resolveStatMedia(stat, idx) {
  const entries = Object.values(DEFAULT_STAT_MEDIA);
  const label = (stat.label || '').toLowerCase();

  let fallback = entries[idx % entries.length];
  for (const [key, val] of Object.entries(DEFAULT_STAT_MEDIA)) {
    if (label.includes(key)) {
      fallback = val;
      break;
    }
  }

  const iconUrl =
    stat.icon && typeof stat.icon === 'object'
      ? getStrapiMedia(stat.icon, fallback.icon)
      : fallback.icon;

  const hoverImg = getStrapiMedia(stat.hoverImage, fallback.img);

  return { iconUrl, hoverImg };
}

export default function StatsCounter({ data }) {
  const sectionRef = useRef(null);
  const valueRefs = useRef([]);
  const theme = data?.theme || 'light';
  const stats = data?.stats || [];
  const showAnniversary = data?.showAnniversaryBadge !== false && theme === 'light';

  useEffect(() => {
    if (!sectionRef.current) return;
    animateStaggerCards(sectionRef.current, '.stat-card', { stagger: 0.05, duration: 0.55 });
    valueRefs.current.forEach((el, idx) => {
      const stat = stats[idx];
      if (el && stat && typeof stat.numericValue === 'number' && !Number.isNaN(stat.numericValue)) {
        animateCounter(el, stat.numericValue, {
          prefix: stat.prefix || '',
          suffix: stat.suffix || '',
          decimals: stat.decimals || (String(stat.numericValue).includes('.') ? 1 : 0),
        });
      }
    });
  }, [stats]);

  return (
    <section ref={sectionRef} className={`stats-counter-section stats-counter--${theme}`}>
      <div className="srcn-container">
        <div className="stats-counter__top">
          <div>
            {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
            <h2 className="stats-counter__heading">{data?.heading || 'Impact in Numbers'}</h2>
            {data?.subtitle && <p className="stats-counter__subtitle">{data.subtitle}</p>}
          </div>

          {showAnniversary && (
            <div className="stats-counter__anniversary">
              <AnniversaryBadge />
            </div>
          )}
        </div>

        <div className={`stats-grid ${stats.length === 4 ? 'stats-grid--4' : 'stats-grid--5'}`}>
          {stats.map((stat, idx) => {
            const { iconUrl, hoverImg } = resolveStatMedia(stat, idx);
            return (
              <div key={`${stat.label}-${idx}`} className="stat-card">
                {/* Full-bleed background photo revealed smoothly on hover */}
                <img
                  src={hoverImg}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="stat-card__hover-img"
                  aria-hidden="true"
                />
                <div className="stat-card__hover-scrim" aria-hidden="true" />

                <div className="stat-card__content">
                  <div className="stat-card__icon">
                    <img
                      src={iconUrl}
                      alt={stat.label?.replace(/\n/g, ' ')}
                      width="58"
                      height="58"
                      loading="lazy"
                      decoding="async"
                      className="stat-card__icon-img"
                    />
                  </div>
                  <div
                    className="stat-card__value"
                    ref={(el) => {
                      valueRefs.current[idx] = el;
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="stat-card__label">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* end impact stats counter */}
    </section>
  );
}
