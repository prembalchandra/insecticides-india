'use client';

import React from 'react';

/**
 * Official-style Insecticides (India) Limited Brand Logo + 25th Anniversary Mark
 * Clean crisp inline SVG matching the Figma header & footer exactly.
 */
export function IILLogo({ variant = 'color', showAnniversary = true }) {
  const isWhite = variant === 'white';
  const wordColor = isWhite ? '#FFFFFF' : '#1E2421';
  const subColor = isWhite ? 'rgba(255,255,255,0.85)' : '#39403C';
  const dividerColor = isWhite ? 'rgba(255,255,255,0.35)' : '#D0D6CE';

  return (
    <span className="brand-mark" style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg width="34" height="36" viewBox="0 0 34 36" fill="none" aria-hidden="true">
          <rect width="34" height="36" rx="4" fill={isWhite ? '#FFFFFF' : '#74B72E'} />
          <path d="M5 18L15 31H19L29 18L24.5 18L17 27.5L9.5 18H5Z" fill={isWhite ? '#74B72E' : '#FFFFFF'} />
          <circle cx="17" cy="11.5" r="5" fill="#F48220" stroke={isWhite ? '#74B72E' : '#FFFFFF'} strokeWidth="1.5" />
        </svg>
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: '-0.03em',
              color: wordColor,
            }}
          >
            insecticides
          </span>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: 7.5,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: subColor,
              marginTop: 2,
              alignSelf: 'flex-end',
            }}
          >
            (INDIA) LIMITED
          </span>
        </span>
      </span>

      {showAnniversary && (
        <>
          <span style={{ width: 1, height: 30, background: dividerColor }} aria-hidden="true" />
          <AnniversaryBadge compact variant={variant} />
        </>
      )}
    </span>
  );
}

/**
 * 25 Years Anniversary Mark matching Figma ("25 के हम साथ बढ़ते कदम")
 */
export function AnniversaryBadge({ compact = false, variant = 'color' }) {
  const isWhite = variant === 'white';
  const scale = compact ? 0.56 : 1;
  const w = Math.round(180 * scale);
  const h = Math.round(70 * scale);

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: compact ? 4 : 8 }} aria-label="25 Years Anniversary">
      <svg width={w} height={h} viewBox="0 0 180 70" fill="none">
        <defs>
          <linearGradient id="anniv2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isWhite ? '#FFFFFF' : '#74B72E'} />
            <stop offset="50%" stopColor={isWhite ? '#E6F5E9' : '#00A3E0'} />
            <stop offset="100%" stopColor={isWhite ? '#FFFFFF' : '#E6007E'} />
          </linearGradient>
        </defs>
        <text
          x="2"
          y="54"
          fontFamily="var(--font-display)"
          fontWeight="900"
          fontSize="58"
          letterSpacing="-3"
          fill={isWhite ? '#FFFFFF' : 'url(#anniv2)'}
        >
          25
        </text>
        <text
          x="74"
          y="25"
          fontFamily="var(--font-display)"
          fontWeight="800"
          fontSize="16"
          fill={isWhite ? '#FFFFFF' : '#E6007E'}
        >
          के हम
        </text>
        <text
          x="74"
          y="42"
          fontFamily="var(--font-display)"
          fontWeight="800"
          fontSize="15"
          fill={isWhite ? '#DDF3E4' : '#008B45'}
        >
          साथ बढ़ते
        </text>
        <text
          x="74"
          y="58"
          fontFamily="var(--font-display)"
          fontWeight="800"
          fontSize="15"
          fill={isWhite ? '#FFE1C4' : '#F48220'}
        >
          कदम
        </text>
        {/* Subtle sparkles */}
        <path d="M150 10L152 15L157 17L152 19L150 24L148 19L143 17L148 15Z" fill={isWhite ? '#A9E8BF' : '#00AEEF'} />
        <path d="M164 20L165.5 23.5L169 25L165.5 26.5L164 30L162.5 26.5L159 25L162.5 23.5Z" fill={isWhite ? '#FFFFFF' : '#74B72E'} />
      </svg>
    </span>
  );
}

/**
 * Tractor Brand IIL Circular Emblem (seen above "Our Solutions" in Homepage v2)
 */
export function TractorBrandEmblem() {
  return (
    <span className="tractor-brand-emblem" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }} aria-label="Tractor Brand IIL">
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="tbRing" x1="0" y1="0" x2="64" y2="64">
            <stop offset="0%" stopColor="#74B72E" />
            <stop offset="50%" stopColor="#00AEEF" />
            <stop offset="100%" stopColor="#E6007E" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" fill="#FFFFFF" stroke="url(#tbRing)" strokeWidth="2.5" />
        <text x="32" y="13" textAnchor="middle" fontSize="5.2" fontWeight="800" fill="#1E2421" letterSpacing="0.5">
          TRACTOR BRAND
        </text>
        {/* Minimal Tractor Icon */}
        <g transform="translate(15,19)" fill="#1E2421">
          <rect x="6" y="6" width="12" height="10" rx="1.5" fill="none" stroke="#1E2421" strokeWidth="1.6" />
          <path d="M18 11H28L30 18H18V11Z" />
          <rect x="26" y="5" width="2" height="6" />
          <circle cx="11" cy="21" r="6" fill="none" stroke="#1E2421" strokeWidth="2.4" />
          <circle cx="11" cy="21" r="2" fill="#74B72E" />
          <circle cx="27" cy="23" r="4" fill="none" stroke="#1E2421" strokeWidth="2" />
          <circle cx="27" cy="23" r="1.2" fill="#F48220" />
        </g>
        <text x="32" y="56" textAnchor="middle" fontSize="6" fontWeight="800" fill="#007A37" letterSpacing="1">
          IIL
        </text>
      </svg>
    </span>
  );
}

/**
 * Clean Collaboration Partner Marks (matches Figma "Our Collaborations")
 */
export function PartnerMark({ partnerKey, name }) {
  if (partnerKey === 'nissan') {
    return (
      <svg width="160" height="58" viewBox="0 0 160 58" fill="none" aria-label={name}>
        <path d="M62 28L76 12H84L79 22H94L80 38H72L77 28H62Z" fill="#00958F" />
        <text x="80" y="50" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="13" fill="#1D2420">
          Nissan Chemical
        </text>
        <text x="80" y="57" textAnchor="middle" fontSize="5.5" letterSpacing="1.6" fill="#767F79">
          CORPORATION
        </text>
      </svg>
    );
  }
  if (partnerKey === 'oat') {
    return (
      <svg width="165" height="44" viewBox="0 0 165 44" fill="none" aria-label={name}>
        <path d="M22 30L33 10L41 30H35L32 23L29 30H22Z" fill="#005BAC" />
        <circle cx="33" cy="27" r="3" fill="#74B72E" />
        <text x="48" y="25" fontFamily="var(--font-display)" fontWeight="700" fontSize="12.5" fill="#005BAC">
          OAT Agrio Co., Ltd.
        </text>
        <text x="23" y="39" fontSize="6.5" fontWeight="700" fill="#005BAC">OAT</text>
      </svg>
    );
  }
  if (partnerKey === 'corteva') {
    return (
      <svg width="165" height="44" viewBox="0 0 165 44" fill="none" aria-label={name}>
        <circle cx="28" cy="22" r="10" fill="#0072CE" />
        <path d="M22 18C26 16 32 16 36 18M20 23C26 20 33 20 37 23M22 27C26 25 32 25 35 27" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <text x="44" y="23" fontFamily="var(--font-display)" fontWeight="800" fontSize="14.5" letterSpacing="0.5" fill="#1D2420">
          CORTEVA
        </text>
        <text x="44" y="32" fontFamily="var(--font-body)" fontSize="8" fill="#555C57">
          agriscience
        </text>
      </svg>
    );
  }
  return (
    <svg width="165" height="44" viewBox="0 0 165 44" fill="none" aria-label={name}>
      <text x="82" y="24" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="800" fontSize="15" letterSpacing="1.2" fill="#003B73">
        MOMENTIVE
      </text>
      <text x="82" y="33" textAnchor="middle" fontFamily="var(--font-body)" fontSize="6.5" fill="#F48220" letterSpacing="0.8">
        inventing possibilities
      </text>
    </svg>
  );
}
