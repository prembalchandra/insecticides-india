'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import Button from '@/components/common/Button';
import { getStrapiMedia } from '@/lib/strapi';
import './HeroSlider.css';

export default function HeroSlider({ data }) {
  const slides = Array.isArray(data?.slides) ? data.slides : [];
  if (!slides.length) return null;

  return (
    <section className="hero-slider-section">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5600, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={slides.length > 1}
        className="hero-slider__swiper"
      >
        {slides.map((slide, idx) => {
          const imgUrl = getStrapiMedia(slide.image, '/images/hero/home-farmer-hero.webp');
          return (
            <SwiperSlide key={`${slide.title}-${idx}`}>
              <div className="hero-slide">
                <img fetchPriority="high" loading="eager" decoding="async" src={imgUrl} alt={slide.title?.replace(/\n/g, ' ')} className="hero-slide__bg" />
                <div className="hero-slide__overlay" aria-hidden="true" />
                <div className="srcn-container hero-slide__content">
                  {slide.eyebrow && <span className="hero-slide__eyebrow">{slide.eyebrow}</span>}
                  <h1 className="hero-slide__title">{slide.title}</h1>
                  {slide.subtitle && <p className="hero-slide__subtitle">{slide.subtitle}</p>}
                  <div className="hero-slide__actions">
                    {slide.ctaLabel && (
                      <Button href={slide.ctaHref || '/contact'} variant="green" size="lg">
                        {slide.ctaLabel}
                      </Button>
                    )}
                    {slide.secondaryCtaLabel && (
                      <Button href={slide.secondaryCtaHref || '/about'} variant="outline-white" size="lg">
                        {slide.secondaryCtaLabel}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
      {/* end home hero slider */}
    </section>
  );
}
