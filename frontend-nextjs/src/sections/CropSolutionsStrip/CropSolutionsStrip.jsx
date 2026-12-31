'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { getStrapiMedia } from '@/lib/strapi';
import AnimatedReveal from '@/components/common/AnimatedReveal';
import './CropSolutionsStrip.css';

export default function CropSolutionsStrip({ data, extraData }) {
  const variant = data?.variant || 'solutions-grid';
  const [expandedSlug, setExpandedSlug] = useState(null);

  if (variant === 'iil-at-glance') {
    const cards = data?.cards || [];
    return (
      <section className="crop-solutions-strip wheat-bg light-carousel">
        <div className="srcn-container">
          <div className="section-heading-box">
            <h2 className="section-heading">{data?.heading || 'IIL at Glance'}</h2>
          </div>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1.15}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="glance-swiper"
          >
            {cards.map((card, idx) => (
              <SwiperSlide key={`${card.title}-${idx}`}>
                <Link href={card.href || '/r-and-d'} className="glance-card">
                  <img loading="lazy" decoding="async" src={card.image} alt={card.title} className="glance-card__img" />
                  <span className="glance-card__label">{card.title}</span>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    );
  }

  const solutions =
    (Array.isArray(data?.solutions) && data.solutions.length > 0
      ? data.solutions
      : extraData?.cropSolutions) || [];

  return (
    <section className="crop-solutions-strip crop-solutions-strip--grid wheat-bg">
      <div className="srcn-container">
        <div className="section-heading-box">
          {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
          <h2 className="section-heading">{data?.heading || 'Solutions by Crop'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div className="crop-grid">
          {solutions.map((sol, idx) => {
            const isOpen = expandedSlug === sol.slug;
            return (
              <AnimatedReveal key={sol.id || sol.slug || idx} delay={idx * 0.05} className="crop-card">
                <div className="crop-card__media">
                  <img loading="lazy" decoding="async"
                    src={getStrapiMedia(sol.image, '/images/sections/news-paddy.webp')}
                    alt={sol.cropName}
                    className="crop-card__img"
                  />
                  <span className="crop-card__season">{sol.season}</span>
                </div>

                <div className="crop-card__body">
                  <h3 className="crop-card__title">{sol.cropName}</h3>
                  <p className="crop-card__summary">{sol.summary}</p>

                  {Array.isArray(sol.commonPests) && sol.commonPests.length > 0 && (
                    <div className="crop-card__tags">
                      {sol.commonPests.slice(0, 4).map((pest, pIdx) => {
                        const label = typeof pest === 'object' ? pest?.value || '' : pest;
                        return (
                          <span key={`${label}-${pIdx}`} className="crop-card__tag">
                            {label}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {Array.isArray(sol.applicationStages) && sol.applicationStages.length > 0 && (
                    <div className="crop-card__stages">
                      <button
                        type="button"
                        className="crop-card__toggle"
                        onClick={() => setExpandedSlug(isOpen ? null : sol.slug)}
                        aria-expanded={isOpen}
                      >
                        <span>Stage-wise Spray Schedule</span>
                        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>

                      {isOpen && (
                        <ul className="crop-card__stage-list">
                          {sol.applicationStages.map((st, sIdx) => (
                            <li key={sIdx} className="crop-card__stage-item">
                              <strong>{st.stage}:</strong> {st.recommendation}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </AnimatedReveal>
            );
          })}
        </div>
      </div>
      {/* end crop solutions cards & schedule */}
    </section>
  );
}
