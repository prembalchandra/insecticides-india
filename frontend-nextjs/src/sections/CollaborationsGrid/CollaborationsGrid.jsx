'use client';

import React, { useEffect, useRef } from 'react';
import { PartnerMark } from '@/components/common/BrandLogos';
import { getStrapiMedia } from '@/lib/strapi';
import { animateStaggerCards } from '@/lib/animations';
import './CollaborationsGrid.css';

function resolvePartnerKey(title, subtitle) {
  const txt = `${subtitle || ''} ${title || ''}`.toLowerCase();
  if (txt.includes('nissan')) return 'nissan';
  if (txt.includes('oat')) return 'oat';
  if (txt.includes('corteva')) return 'corteva';
  if (txt.includes('momentive')) return 'momentive';
  return 'nissan';
}

export default function CollaborationsGrid({ data }) {
  const gridRef = useRef(null);
  const items = (data?.items || []).filter((it) => it?.isVisible !== false);

  useEffect(() => {
    if (gridRef.current) {
      animateStaggerCards(gridRef.current, '.collab-card', { stagger: 0.08, duration: 0.6 });
    }
  }, [items.length]);

  return (
    <section className="collab-section wheat-bg">
      <div className="srcn-container">
        <div className="section-heading-box collab-heading-box">
          <h2 className="section-heading">{data?.heading || 'Our Current Collaborations'}</h2>
          {data?.subtitle && <p className="collab-intro">{data.subtitle}</p>}
        </div>

        <div ref={gridRef} className="collab-grid">
          {items.map((item, idx) => {
            const mediaUrl = item.iconOrImage ? getStrapiMedia(item.iconOrImage, '') : '';
            const partnerKey = resolvePartnerKey(item.title, item.subtitle);

            return (
              <article key={item.id || `${item.title}-${idx}`} className="collab-card">
                <div className="collab-card__logo">
                  {mediaUrl ? (
                    <img
                      src={mediaUrl}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="collab-card__img"
                    />
                  ) : (
                    <PartnerMark partnerKey={partnerKey} name={item.title} />
                  )}
                </div>

                <div className="collab-card__body">
                  <h3 className="collab-card__title">{item.title}</h3>
                  <p className="collab-card__desc">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {/* end collaborations grid */}
    </section>
  );
}
