'use client';

import React from 'react';
import { Microscope, Sprout, ShieldCheck, Award } from 'lucide-react';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import { getStrapiMedia } from '@/lib/strapi';
import './RdHighlights.css';

const RD_ICONS = {
  microscope: Microscope,
  sprout: Sprout,
  shield: ShieldCheck,
  award: Award,
};

export default function RdHighlights({ data }) {
  const cards = data?.cards || [];
  const imgUrl = getStrapiMedia(data?.image, '/images/sections/innovation-lab.webp');

  return (
    <section id="oat-centre" className="rd-highlights-section wheat-bg">
      <div className="srcn-container">
        <div className="section-heading-box">
          {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
          <h2 className="section-heading">{data?.heading || '4 State-of-the-Art R&D Centres'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div className="rd-highlights__layout">
          <AnimatedReveal className="rd-highlights__media" y={20}>
            <img loading="lazy" decoding="async" src={imgUrl} alt="IIL R&D Laboratory" className="rd-highlights__img" />
          </AnimatedReveal>

          <div className="rd-highlights__grid">
            {cards.map((card, idx) => {
              const IconComp = RD_ICONS[card.icon] || Microscope;
              return (
                <AnimatedReveal key={`${card.title}-${idx}`} delay={idx * 0.08} className="rd-card">
                  <div className="rd-card__icon">
                    <IconComp size={28} strokeWidth={1.7} />
                  </div>
                  <h3 className="rd-card__title">{card.title}</h3>
                  <p className="rd-card__desc">{card.description}</p>
                </AnimatedReveal>
              );
            })}
          </div>
        </div>
      </div>
      {/* end r&d highlights grid */}
    </section>
  );
}
