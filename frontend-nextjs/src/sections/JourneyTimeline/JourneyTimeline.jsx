'use client';

import React from 'react';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import './JourneyTimeline.css';

export default function JourneyTimeline({ data }) {
  const milestones = data?.milestones || [];

  return (
    <section id="journey" className="journey-timeline-section">
      <div className="srcn-container">
        <div className="section-heading-box">
          {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
          <h2 className="section-heading">{data?.heading || 'Our Journey'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div className="timeline-track">
          {milestones.map((item, idx) => (
            <AnimatedReveal key={`${item.year}-${idx}`} delay={idx * 0.08} className="timeline-item">
              <div className="timeline-item__marker">
                <span className="timeline-item__year">{item.year}</span>
              </div>
              <div className="timeline-item__card">
                <h3 className="timeline-item__title">{item.title}</h3>
                <p className="timeline-item__desc">{item.description}</p>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
      {/* end company journey timeline */}
    </section>
  );
}
