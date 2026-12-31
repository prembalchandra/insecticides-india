'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Facebook, Linkedin, Youtube, Instagram, MapPin } from 'lucide-react';
import { IILLogo } from '@/components/common/BrandLogos';
import { getStrapiMedia } from '@/lib/strapi';
import './Footer.css';

function FooterSocialIcon({ platform }) {
  switch (platform) {
    case 'facebook':
      return <Facebook size={15} strokeWidth={2.2} />;
    case 'twitter':
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'linkedin':
      return <Linkedin size={15} strokeWidth={2.2} />;
    case 'youtube':
      return <Youtube size={16} strokeWidth={2.2} />;
    case 'instagram':
      return <Instagram size={15} strokeWidth={2.2} />;
    default:
      return null;
  }
}

export default function Footer({ settings }) {
  const [hoveredPin, setHoveredPin] = useState(null);
  const socialLinks = settings?.socialLinks || [];
  const footerColumns = settings?.footerColumns || [];
  const officePins = settings?.officePins || [];

  return (
    <footer className="site-footer">
      {/* Decorative Curved Lines matching Figma */}
      <svg className="site-footer__pattern" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-80 280 Q280 80 680 300 T1520 220" stroke="rgba(255,255,255,0.06)" strokeWidth="2" fill="none" />
        <path d="M-40 340 Q340 160 760 350 T1540 280" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none" />
        <path d="M100 60 Q520 260 980 40 T1540 180" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" fill="none" />
      </svg>

      <div className="srcn-container site-footer__inner">
        <div className="site-footer__brand-col">
          <Link href="/" className="site-footer__logo" aria-label="Insecticides (India) Limited">
            <IILLogo variant="white" src={getStrapiMedia(settings?.logoFooter || settings?.logo, '/images/iil-logo-25.webp')} />
          </Link>

          <p className="site-footer__tagline">
            {settings?.footerDescription ||
              'Innovating crop protection with science-driven agricultural solutions for healthier crops and sustainable farming.'}
          </p>

          <div className="site-footer__socials">
            {socialLinks.map((social, idx) => (
              <a
                key={`fs-${social.platform}-${idx}`}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social-btn"
                aria-label={social.label || social.platform}
              >
                <FooterSocialIcon platform={social.platform} />
              </a>
            ))}
          </div>
        </div>
        <div className="site-footer__map-col">
          <h3 className="site-footer__heading">{settings?.footerOfficeHeading || 'OUR OFFICE'}</h3>
          <div className="site-footer__map-wrap">
            <img loading="lazy" decoding="async" src="/images/india-map.svg" alt="Insecticides India offices across India" className="site-footer__map-img" />
            {officePins.map((pin, idx) => (
              <button
                key={`${pin.city}-${idx}`}
                type="button"
                className={`office-pin ${hoveredPin === idx ? 'is-active' : ''}`}
                style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                onMouseEnter={() => setHoveredPin(idx)}
                onMouseLeave={() => setHoveredPin(null)}
                onFocus={() => setHoveredPin(idx)}
                onBlur={() => setHoveredPin(null)}
                aria-label={`${pin.city}, ${pin.state}`}
              >
                <MapPin size={14} fill="#FFFFFF" color="#F48220" strokeWidth={2.2} />
                {hoveredPin === idx && (
                  <span className="office-pin__tooltip">
                    <strong>{pin.city}</strong>
                    {pin.state && <span>{pin.state}</span>}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {footerColumns.map((col, idx) => (
          <div key={`fc-${col.heading}-${idx}`} className="site-footer__links-col">
            <h3 className="site-footer__heading">{col.heading}</h3>
            <ul className="site-footer__link-list">
              {(col.links || []).map((link, lIdx) => (
                <li key={`fl-${link.label}-${lIdx}`}>
                  <Link href={link.href} className="site-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="site-footer__bottom">
        <div className="srcn-container">
          <p>{settings?.copyrightText || '© 2026 Insecticides India. All Rights Reserved.'}</p>
        </div>
      </div>
    </footer>
  );
}
