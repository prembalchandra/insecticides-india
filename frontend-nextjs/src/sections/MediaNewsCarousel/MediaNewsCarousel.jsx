'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Calendar, Clock } from 'lucide-react';
import { getStrapiMedia } from '@/lib/strapi';
import './MediaNewsCarousel.css';

const MEDIA_CATEGORIES = ['All', 'Press Release', 'Event', 'Blog', 'News'];

export default function MediaNewsCarousel({ data, extraData }) {
  const layout = data?.layout || 'carousel';
  const [selectedCategory, setSelectedCategory] = useState(
    extraData?.initialCategory || 'All'
  );

  const articles =
    (Array.isArray(data?.articles) && data.articles.length > 0
      ? data.articles
      : extraData?.blogs) || [];

  const filtered =
    selectedCategory === 'All'
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  const visibleArticles = filtered.length > 0 ? filtered : articles;

  if (layout === 'grid') {
    return (
      <section className="media-news-section media-news--grid wheat-bg">
        <div className="srcn-container">
          <div className="section-heading-box">
            {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
            <h2 className="section-heading">{data?.heading || 'Latest Updates'}</h2>
            {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
          </div>

          <div className="media-filter-bar">
            {MEDIA_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`media-filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="media-cards-grid">
            {visibleArticles.map((item, idx) => (
              <article key={item.id || item.slug || idx} className="news-card news-card--grid">
                <Link href={`/media/${item.slug}`} className="news-card__media">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={getStrapiMedia(item.coverImage, '/images/sections/news-paddy.webp')}
                    alt={item.title}
                    className="news-card__img"
                  />
                  <span className="news-card__badge">{item.category}</span>
                </Link>
                <div className="news-card__body">
                  <div className="news-card__meta">
                    {item.publishedDate && (
                      <span>
                        <Calendar size={13} /> {item.publishedDate}
                      </span>
                    )}
                    {item.readTime && (
                      <span>
                        <Clock size={13} /> {item.readTime}
                      </span>
                    )}
                  </div>
                  <h3 className="news-card__title">
                    <Link href={`/media/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="news-card__excerpt">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="media-news-section media-news--split light-carousel">
      <div className="media-news__split-layout">
        {/* Left intro column with pill, heading, wheat watermark, and filter dropdown */}
        <div className="media-news__intro">
          {data?.eyebrow && <span className="media-news__pill">{data.eyebrow}</span>}
          <h2 className="media-news__heading">{data?.heading || 'Headlines &\nHighlights'}</h2>
          {data?.subtitle && <p className="media-news__subtitle">{data.subtitle}</p>}

          <div className="media-news__select-wrap">
            <select
              className="media-news__select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter media category"
            >
              <option value="All">All Highlights</option>
              <option value="Press Release">Press Release</option>
              <option value="Event">Events</option>
              <option value="Blog">Blogs</option>
            </select>
          </div>
        </div>

        {/* Right full-bleed Swiper carousel showing 2 full inset-framed cards + peek */}
        <div className="media-news__carousel-wrap">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1.08}
            autoplay={{ delay: 5200, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1.45, spaceBetween: 22 },
              1024: { slidesPerView: 2.25, spaceBetween: 26 },
              1400: { slidesPerView: 2.38, spaceBetween: 28 },
            }}
            className="media-swiper"
          >
            {visibleArticles.map((item, idx) => (
              <SwiperSlide key={item.id || item.slug || idx}>
                <article className="news-card news-card--carousel">
                  <Link href={`/media/${item.slug}`} className="news-card__inset-link">
                    <div className="news-card__inset-media">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={getStrapiMedia(item.coverImage, '/images/sections/news-paddy.webp')}
                        alt={item.title}
                        className="news-card__img"
                      />
                    </div>
                    <h3 className="news-card__title news-card__title--compact">
                      {item.title}
                    </h3>
                  </Link>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      {/* end news & media section */}
    </section>
  );
}
