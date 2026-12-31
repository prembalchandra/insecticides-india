'use client';

import React from 'react';
import HeroSlider from '@/sections/HeroSlider/HeroSlider';
import InnerHeroBanner from '@/sections/InnerHeroBanner/InnerHeroBanner';
import BoardDirectorsGrid from '@/sections/BoardDirectorsGrid/BoardDirectorsGrid';
import GovernanceCtaStrip from '@/sections/GovernanceCtaStrip/GovernanceCtaStrip';
import PurposeSplitCards from '@/sections/PurposeSplitCards/PurposeSplitCards';
import ValuesGrid from '@/sections/ValuesGrid/ValuesGrid';
import FeatureSplit from '@/sections/FeatureSplit/FeatureSplit';
import StatsCounter from '@/sections/StatsCounter/StatsCounter';
import ProductShowcase from '@/sections/ProductShowcase/ProductShowcase';
import CropSolutionsStrip from '@/sections/CropSolutionsStrip/CropSolutionsStrip';
import RdHighlights from '@/sections/RdHighlights/RdHighlights';
import SustainabilitySection from '@/sections/SustainabilitySection/SustainabilitySection';
import JourneyTimeline from '@/sections/JourneyTimeline/JourneyTimeline';
import MediaNewsCarousel from '@/sections/MediaNewsCarousel/MediaNewsCarousel';
import TestimonialsCarousel from '@/sections/TestimonialsCarousel/TestimonialsCarousel';
import PartnerLogos from '@/sections/PartnerLogos/PartnerLogos';
import ContactFormSection from '@/sections/ContactFormSection/ContactFormSection';
import CtaBanner from '@/sections/CtaBanner/CtaBanner';
import FaqSection from '@/sections/FaqSection/FaqSection';
import KeyManagementGrid from '@/sections/KeyManagementGrid/KeyManagementGrid';
import CollaborationsGrid from '@/sections/CollaborationsGrid/CollaborationsGrid';
import BrandShowcaseCard from '@/sections/BrandShowcaseCard/BrandShowcaseCard';
import JourneyShowcase from '@/sections/JourneyShowcase/JourneyShowcase';

/**
 * Dynamic Zone registry mapping Strapi 5 `__component` keys directly to
 * standalone components inside `src/sections/<SectionName>/`.
 */
const SECTION_MAP = {
  'sections.hero-banner': HeroSlider,
  'sections.hero-slider': HeroSlider,
  'sections.inner-hero-banner': InnerHeroBanner,
  'sections.about-intro': FeatureSplit,
  'sections.feature-split': FeatureSplit,
  'sections.board-directors-grid': BoardDirectorsGrid,
  'sections.governance-cta-strip': GovernanceCtaStrip,
  'sections.purpose-split-cards': PurposeSplitCards,
  'sections.values-grid': ValuesGrid,
  'sections.stats-counter': StatsCounter,
  'sections.product-showcase': ProductShowcase,
  'sections.crop-solutions-grid': CropSolutionsStrip,
  'sections.crop-solutions-strip': CropSolutionsStrip,
  'sections.r-and-d-section': RdHighlights,
  'sections.rd-highlights': RdHighlights,
  'sections.sustainability-section': SustainabilitySection,
  'sections.journey-timeline': JourneyTimeline,
  'sections.news-media-section': MediaNewsCarousel,
  'sections.media-news-carousel': MediaNewsCarousel,
  'sections.testimonials-slider': TestimonialsCarousel,
  'sections.testimonials-carousel': TestimonialsCarousel,
  'sections.partner-logos': PartnerLogos,
  'sections.contact-form-section': ContactFormSection,
  'sections.cta-banner': CtaBanner,
  'sections.faq-section': FaqSection,
  'sections.iil-at-glance': CropSolutionsStrip,
  'sections.key-management-grid': KeyManagementGrid,
  'sections.collaborations-grid': CollaborationsGrid,
  'sections.brand-showcase-card': BrandShowcaseCard,
  'sections.journey-showcase': JourneyShowcase,
};

/**
 * Normalize Strapi 5 schema variations (e.g. `media-image`, `ctaButton`, `heading`/`subheading`)
 * into the prop shape expected by each frontend section component.
 */
function normalizeSection(section) {
  const normalized = { ...section };

  if (section.__component === 'sections.hero-banner' && Array.isArray(section.slides)) {
    normalized.slides = section.slides
      .filter((s) => s?.isVisible !== false)
      .map((s) => ({
        eyebrow: s.eyebrow,
        title: s.heading || s.title,
        subtitle: s.subheading || s.subtitle,
        image: s.image?.desktopImage || s.image,
        ctaLabel: s.ctaButton?.isVisible !== false ? s.ctaButton?.label : undefined,
        ctaHref: s.ctaButton?.url,
      }));
  }

  if (section.__component === 'sections.about-intro') {
    normalized.eyebrow = section.tagline || section.eyebrow;
    normalized.image = section.sideImage?.desktopImage || section.sideImage || section.image;
    normalized.ctaLabel = section.ctaButton?.isVisible !== false ? section.ctaButton?.label : undefined;
    normalized.ctaHref = section.ctaButton?.url;
  }

  if (section.__component === 'sections.cta-banner') {
    normalized.description = section.subheading || section.description;
    normalized.primaryLabel = section.ctaButton?.isVisible !== false ? section.ctaButton?.label : section.primaryLabel;
    normalized.primaryHref = section.ctaButton?.url || section.primaryHref;
    normalized.backgroundImage = section.backgroundImage?.desktopImage || section.backgroundImage;
  }

  if (section.__component === 'sections.inner-hero-banner') {
    normalized.backgroundImage = section.backgroundImage?.desktopImage || section.backgroundImage;
    normalized.breadcrumbs = (section.breadcrumbs || [])
      .filter((b) => b?.isVisible !== false)
      .map((b) => ({ label: b.label, href: b.url || b.href }));
  }

  if (section.__component === 'sections.stats-counter' && Array.isArray(section.stats)) {
    normalized.stats = section.stats
      .filter((st) => st?.isVisible !== false)
      .map((st) => ({
        value: `${st.number ?? st.value ?? ''}${st.suffix || ''}`,
        numericValue: Number(st.number ?? st.numericValue),
        suffix: st.suffix || '',
        label: st.label,
        icon: st.icon || undefined,
        hoverImage: st.hoverImage,
      }));
  }

  if (section.__component === 'sections.r-and-d-section') {
    normalized.cards = (section.featureCards || []).filter((c) => c?.isVisible !== false);
    normalized.subtitle = section.description;
  }

  if (section.__component === 'sections.sustainability-section') {
    normalized.pillars = (section.impactCards || section.pillars || []).filter((c) => c?.isVisible !== false);
    normalized.subtitle = section.description || section.subtitle;
    if (section.reportButton && section.reportButton.url) {
      normalized.reportButton = {
        label: section.reportButton.label,
        href: section.reportButton.url,
      };
    }
  }

  if (section.__component === 'sections.testimonials-slider') {
    normalized.items = (section.testimonials || [])
      .filter((t) => t?.isVisible !== false)
      .map((t) => ({
        quote: t.quote,
        authorName: t.name,
        location: t.designationOrLocation,
        rating: t.rating || 5,
      }));
  }

  if (section.__component === 'sections.news-media-section') {
    normalized.subtitle = section.subheading || section.subtitle;
    normalized.articles = (section.articles || []).map((a) => ({
      ...a,
      category: a.type || a.category,
      publishedDate: a.publishDate || a.publishedDate,
      coverImage: a.thumbnail || a.coverImage,
      excerpt: a.summary || a.excerpt,
    }));
  }

  if (section.__component === 'sections.iil-at-glance') {
    normalized.variant = 'iil-at-glance';
    normalized.cards = (section.cards || [])
      .filter((c) => c?.isVisible !== false)
      .map((c) => ({
        title: c.title,
        href: c.linkUrl || '/r-and-d',
        image: c.iconOrImage?.url
          ? c.iconOrImage.url.startsWith('http')
            ? c.iconOrImage.url
            : `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${c.iconOrImage.url}`
          : '/images/sections/glance-synthesis.webp',
      }));
  }

  if (section.__component === 'sections.crop-solutions-grid') {
    normalized.solutions = (section.cropSolutions || section.solutions || [])
      .filter((cs) => cs?.isVisible !== false)
      .map((cs) => ({
        ...cs,
        summary: cs.overview || cs.summary,
        commonPests: Array.isArray(cs.commonPests)
          ? cs.commonPests.map((p) => (typeof p === 'object' ? p?.value || '' : p)).filter(Boolean)
          : [],
      }));
    normalized.subtitle = section.subheading || section.subtitle;
  }

  if (section.__component === 'sections.product-showcase') {
    if (Array.isArray(section.products)) {
      normalized.products = section.products
        .filter((p) => p?.isVisible !== false)
        .map((p) => ({
          ...p,
          image: p.mainImage || p.image,
          category: typeof p.category === 'object' ? p.category?.name : p.category,
        }));
    }
    if (Array.isArray(section.categories) && section.layout === 'categories') {
      const CATEGORY_ROUTE_MAP = {
        Insecticides: '/insecticide',
        Herbicides: '/herbicides',
        Fungicides: '/fungicides',
        Biologicals: '/biologicals-pgr',
        'Biologicals/PGR': '/biologicals-pgr',
        'Plant Growth Regulators': '/biologicals-pgr',
      };
      normalized.variant = 'solutions-categories';
      normalized.categories = section.categories
        .filter((c) => c?.isVisible !== false)
        .map((c) => ({
          label: c.name,
          description: c.description || '',
          href: CATEGORY_ROUTE_MAP[c.name] || `/products?category=${encodeURIComponent(c.name)}`,
          image: c.bannerImage?.url ? (c.bannerImage.url.startsWith('http') ? c.bannerImage.url : `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${c.bannerImage.url}`) : '/images/sections/sol-insecticides.webp',
        }));
    } else {
      normalized.variant = 'catalog-grid';
      normalized.showFilters = false;
    }
  }

  if (section.__component === 'sections.purpose-split-cards' && Array.isArray(section.cards)) {
    normalized.cards = section.cards
      .filter((c) => c?.isVisible !== false)
      .map((c) => ({
        ...c,
        badge: c.subtitle || c.badge,
        image: c.iconOrImage || c.image,
      }));
  }

  if (section.__component === 'sections.journey-timeline' && Array.isArray(section.milestones)) {
    normalized.milestones = section.milestones
      .filter((m) => m?.isVisible !== false)
      .map((m) => ({
        ...m,
        year: m.subtitle || m.year,
      }));
  }

  return normalized;
}

export default function SectionRenderer({ sections = [], extraData = {} }) {
  if (!Array.isArray(sections) || sections.length === 0) {
    return null;
  }

  return (
    <>
      {sections
        .filter((section) => section && section.isVisible !== false)
        .map((section, index) => {
          const Component = SECTION_MAP[section.__component];
          if (!Component) {
            return null;
          }
          const normalized = normalizeSection(section);
          const wrapperStyle = section.backgroundColor
            ? { backgroundColor: section.backgroundColor }
            : undefined;

          return (
            <div
              key={`${section.__component}-${section.id || index}`}
              id={section.sectionId || undefined}
              style={wrapperStyle}
            >
              <Component data={normalized} extraData={extraData} />
            </div>
          );
        })}
    </>
  );
}
