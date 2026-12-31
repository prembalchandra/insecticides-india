'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Quote, Star } from 'lucide-react';
import './TestimonialsCarousel.css';

export default function TestimonialsCarousel({ data }) {
  const items = data?.items || [];
  if (!items.length) return null;

  return (
    <section className="testimonials-section light-carousel">
      <div className="srcn-container">
        <div className="section-heading-box">
          {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
          <h2 className="section-heading">{data?.heading || 'Farmer Voices'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1100: { slidesPerView: 3 },
          }}
          className="testimonials-swiper"
        >
          {items.map((item, idx) => (
            <SwiperSlide key={`${item.authorName}-${idx}`}>
              <article className="testimonial-card">
                <div className="testimonial-card__top">
                  <Quote size={26} className="testimonial-card__quote-icon" />
                  <div className="testimonial-card__stars" aria-label={`${item.rating || 5} stars`}>
                    {Array.from({ length: item.rating || 5 }).map((_, sIdx) => (
                      <Star key={sIdx} size={14} fill="#F48220" color="#F48220" />
                    ))}
                  </div>
                </div>
                <p className="testimonial-card__quote">“{item.quote}”</p>
                <div className="testimonial-card__author">
                  <strong>{item.authorName}</strong>
                  <span>
                    {[item.crop, item.location].filter(Boolean).join(' • ')}
                  </span>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* end farmer testimonials slider */}
    </section>
  );
}
