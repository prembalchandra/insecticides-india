'use client';

import React from 'react';
import { Sprout, Droplets, UserCheck, HeartHandshake, FileText } from 'lucide-react';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import Button from '@/components/common/Button';
import './SustainabilitySection.css';

const PILLAR_ICONS = {
  sprout: Sprout,
  droplets: Droplets,
  farmer: UserCheck,
  heart: HeartHandshake,
};

export default function SustainabilitySection({ data }) {
  const pillars = data?.pillars || [];

  return (
    <section id="pillars" className="sustainability-section wheat-bg">
      <div className="srcn-container">
        <div className="section-heading-box">
          {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
          <h2 className="section-heading">{data?.heading || 'Responsible Growth'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div className="sustainability-grid">
          {pillars.map((pillar, idx) => {
            const IconComp = PILLAR_ICONS[pillar.icon] || Sprout;
            return (
              <AnimatedReveal key={`${pillar.title}-${idx}`} delay={idx * 0.08} className="sustainability-card">
                <div className="sustainability-card__icon">
                  <IconComp size={30} strokeWidth={1.7} />
                </div>
                <h3 className="sustainability-card__title">{pillar.title}</h3>
                <p className="sustainability-card__desc">{pillar.description}</p>
              </AnimatedReveal>
            );
          })}
        </div>

        {data?.reportButton && (
          <div id="report" className="sustainability-report-bar">
            <Button
              href={data.reportButton.href || '#'}
              variant="orange"
              size="lg"
              icon={<FileText size={17} />}
            >
              {data.reportButton.label}
            </Button>
          </div>
        )}
      </div>
      {/* end sustainability pillars & report */}
    </section>
  );
}
