'use client';

import React from 'react';
import { PartnerMark } from '@/components/common/BrandLogos';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import './PartnerLogos.css';

export default function PartnerLogos({ data }) {
  const partners = data?.partners || [];

  return (
    <section id="collaborations" className="partner-logos-section">
      <div className="srcn-container">
        <div className="section-heading-box">
          {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
          <h2 className="section-heading">{data?.heading || 'Our Collaborations'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div className="partner-logos-grid">
          {partners.map((partner, idx) => (
            <AnimatedReveal key={`${partner.name}-${idx}`} delay={idx * 0.06} className="partner-logo-card">
              <PartnerMark partnerKey={partner.key} name={partner.name} />
            </AnimatedReveal>
          ))}
        </div>
      </div>
      {/* end collaboration partner logos */}
    </section>
  );
}
