'use client';

import React from 'react';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import { getStrapiMedia } from '@/lib/strapi';
import './PurposeSplitCards.css';

export default function PurposeSplitCards({ data }) {
  const cards = data?.cards || [];

  return (
    <section id="vision" className="purpose-split-section wheat-bg">
      <div className="srcn-container">
        <div className="section-heading-box">
          <h2 className="section-heading">{data?.heading || 'Our Purpose. Our Promise.'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div className="purpose-cards-grid">
          {cards.map((card, idx) => (
            <AnimatedReveal key={`${card.badge}-${idx}`} delay={idx * 0.1} className="purpose-card">
              <div className="purpose-card__media">
                <img loading="lazy" decoding="async"
                  src={getStrapiMedia(card.image, '/images/sections/farmer-expert.webp')}
                  alt={card.title}
                  className="purpose-card__img"
                />
              </div>
              <div className="purpose-card__body">
                <span className="purpose-card__pill">{card.badge}</span>
                <h3 className="purpose-card__title">{card.title}</h3>
                <p className="purpose-card__desc">{card.description}</p>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
      {/* end vision & mission cards */}
    </section>
  );
}
