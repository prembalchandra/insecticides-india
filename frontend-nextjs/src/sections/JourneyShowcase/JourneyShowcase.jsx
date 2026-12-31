'use client';

import React, { useState, useMemo } from 'react';
import { Trophy, Cog, Globe, FileSearch } from 'lucide-react';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import './JourneyShowcase.css';

function resolveHighlightIcon(item, idx) {
  const txt = `${item?.title || ''} ${item?.subtitle || ''}`.toLowerCase();
  if (txt.includes('2001') || txt.includes('began') || txt.includes('journey')) return Trophy;
  if (txt.includes('manufact') || txt.includes('plant')) return Cog;
  if (txt.includes('global') || txt.includes('collab')) return Globe;
  if (txt.includes('r&d') || txt.includes('research')) return FileSearch;
  return [Trophy, Cog, Globe, FileSearch][idx % 4];
}

export default function JourneyShowcase({ data }) {
  const highlights = (data?.highlights || []).filter((h) => h?.isVisible !== false);
  const milestones = (data?.milestones || []).filter((m) => m?.isVisible !== false);

  const eras = useMemo(() => {
    const seen = [];
    for (const m of milestones) {
      const era = m.title || '2001 – 2006';
      if (!seen.includes(era)) seen.push(era);
    }
    return seen;
  }, [milestones]);

  const [activeEra, setActiveEra] = useState(eras[0] || '');
  const currentEra = eras.includes(activeEra) ? activeEra : eras[0] || '';

  const visibleMilestones = useMemo(
    () => milestones.filter((m) => (m.title || '2001 – 2006') === currentEra),
    [milestones, currentEra]
  );

  return (
    <div className="journey-showcase">
      {/* Intro Heading + 4 Highlight Stat Cards */}
      <section className="journey-intro wheat-bg">
        <div className="srcn-container">
          <div className="section-heading-box journey-intro__head">
            <h2 className="section-heading journey-intro__heading">
              {data?.heading || 'A Journey Of Growth,\nInnovation And Excellence'}
            </h2>
            {data?.subtitle && <p className="journey-intro__subtitle">{data.subtitle}</p>}
          </div>

          <div className="journey-stats-grid">
            {highlights.map((card, idx) => {
              const IconComp = resolveHighlightIcon(card, idx);
              const descParts = (card.description || '').split('|').map((s) => s.trim());
              const labelText = descParts[0] || '';
              const subText = descParts[1] || '';

              return (
                <AnimatedReveal key={card.id || `${card.title}-${idx}`} delay={idx * 0.08} className="journey-stat-card">
                  <div className="journey-stat-card__icon">
                    <IconComp size={42} strokeWidth={1.5} />
                  </div>
                  <div className="journey-stat-card__value">{card.title}</div>
                  <div className="journey-stat-card__label">{labelText || card.subtitle}</div>
                  {subText && <p className="journey-stat-card__sub">{subText}</p>}
                </AnimatedReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Era-Tabbed Vertical Milestone Timeline */}
      <section className="journey-timeline-wrap">
        <div className="srcn-container">
          <div className="section-heading-box journey-timeline__head">
            {data?.timelineEyebrow && (
              <span className="journey-timeline__pill">{data.timelineEyebrow}</span>
            )}
            <h2 className="section-heading">
              {data?.timelineHeading || 'Every Milestone. A Step Forward.'}
            </h2>
            {data?.timelineSubtitle && (
              <p className="journey-timeline__subtitle">{data.timelineSubtitle}</p>
            )}
          </div>

          <div className="journey-era-card">
            <h3 className="journey-era-card__title">Explore By Era</h3>

            {eras.length > 0 && (
              <div className="journey-era-tabs" role="tablist" aria-label="Journey eras">
                {eras.map((era) => (
                  <button
                    key={era}
                    type="button"
                    role="tab"
                    aria-selected={currentEra === era}
                    className={`journey-era-pill ${currentEra === era ? 'is-active' : ''}`}
                    onClick={() => setActiveEra(era)}
                  >
                    {era}
                  </button>
                ))}
              </div>
            )}

            <div className="journey-vlist">
              {visibleMilestones.map((item, idx) => (
                <div key={item.id || `${item.subtitle}-${idx}`} className="journey-vitem">
                  <span className="journey-vitem__dot" aria-hidden="true" />
                  <div className="journey-vitem__content">
                    <div className="journey-vitem__year">{item.subtitle}</div>
                    <p className="journey-vitem__desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* end journey showcase & era timeline */}
    </div>
  );
}
