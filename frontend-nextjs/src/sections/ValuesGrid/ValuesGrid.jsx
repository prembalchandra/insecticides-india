'use client';

import React from 'react';
import { Lightbulb, Sprout, UserCheck, Award } from 'lucide-react';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import './ValuesGrid.css';

const VALUE_ICONS = {
  lightbulb: Lightbulb,
  sprout: Sprout,
  farmer: UserCheck,
  award: Award,
};

export default function ValuesGrid({ data }) {
  const items = data?.items || [];

  return (
    <section className="values-grid-section">
      <div className="site-wrap">
        <div className="section-heading-box">
          {data?.eyebrow && <span className="values-grid__pill">{data.eyebrow}</span>}
          <h2 className="section-heading">{data?.heading || 'The Values That Move Us Forward'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div className="values-grid">
          {items.map((item, idx) => {
            const IconComp = VALUE_ICONS[item.icon] || Lightbulb;
            return (
              <AnimatedReveal key={`${item.title}-${idx}`} delay={idx * 0.08} className="value-card">
                <div className="value-card__icon">
                  <IconComp size={42} strokeWidth={1.5} />
                </div>
                <h3 className="value-card__title">{item.title}</h3>
                <p className="value-card__desc">{item.description}</p>
              </AnimatedReveal>
            );
          })}
        </div>
      </div>
      {/* end core values grid */}
    </section>
  );
}
