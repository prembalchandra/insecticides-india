'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X, Facebook, Linkedin, Youtube, Instagram } from 'lucide-react';
import { IILLogo } from '@/components/common/BrandLogos';
import { getStrapiMedia } from '@/lib/strapi';
import './Header.css';

function SocialIcon({ platform }) {
  switch (platform) {
    case 'facebook':
      return <Facebook size={13} strokeWidth={2.2} />;
    case 'twitter':
      return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'linkedin':
      return <Linkedin size={13} strokeWidth={2.2} />;
    case 'youtube':
      return <Youtube size={14} strokeWidth={2.2} />;
    case 'instagram':
      return <Instagram size={13} strokeWidth={2.2} />;
    default:
      return null;
  }
}

export default function Header({ settings }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const socialLinks = settings?.socialLinks || [];
  const utilityLinks = settings?.utilityLinks || [];
  const navItems = settings?.navItems || [];

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="utility-strip">
        <div className="srcn-container utility-strip__inner">
          <div className="utility-strip__socials" aria-label="Social Media Links">
            {socialLinks.map((social, idx) => (
              <a
                key={`${social.platform}-${idx}`}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="utility-strip__social-btn"
                aria-label={social.label || social.platform}
              >
                <SocialIcon platform={social.platform} />
              </a>
            ))}
          </div>

          <div className="utility-strip__links">
            {utilityLinks.map((link, idx) => (
              <Link key={`${link.label}-${idx}`} href={link.href} className="utility-strip__link">
                {link.label}
              </Link>
            ))}
            <Link href={settings?.contactTabHref || '/contact'} className="utility-strip__contact-tab">
              {settings?.contactTabLabel || 'CONTACT'}
            </Link>
          </div>
        </div>
      </div>
      <div className="main-nav">
        <div className="srcn-container main-nav__inner">
          <Link href="/" className="main-nav__brand" aria-label="Insecticides (India) Limited Home">
            <IILLogo variant="color" src={getStrapiMedia(settings?.logo, '/images/iil-logo-25.webp')} />
          </Link>

          <nav className="main-nav__nav" aria-label="Primary Navigation">
            {navItems.map((item, idx) => {
              const hasChildren = item.isDropdown && Array.isArray(item.children) && item.children.length > 0;
              return (
                <div
                  key={`${item.label}-${idx}`}
                  className="nav-entry"
                  onMouseEnter={() => hasChildren && setActiveDropdown(idx)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link href={item.href} className="nav-anchor">
                    <span>{item.label}</span>
                    {hasChildren && <ChevronDown size={13} strokeWidth={2.4} className="nav-caret" />}
                  </Link>

                  {hasChildren && (
                    <div className={`nav-menu ${activeDropdown === idx ? 'is-open' : ''}`}>
                      <div className="nav-menu__panel">
                        {item.children.map((child, cIdx) => (
                          <Link
                            key={`${child.label}-${cIdx}`}
                            href={child.href}
                            className="nav-menu__link"
                            onClick={() => setActiveDropdown(null)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <Link href={settings?.headerCtaHref || '/contact?inquiry=Careers'} className="main-nav__cta">
              {settings?.headerCtaLabel || 'CAREER'}
            </Link>
          </nav>

          <button
            type="button"
            className="main-nav__hamburger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <div className={`drawer-nav ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        <div className="drawer-nav__backdrop" onClick={() => setMobileOpen(false)} />
        <div className="drawer-nav__panel">
          <div className="drawer-nav__head">
            <Link
              href="/"
              className="drawer-nav__logo"
              onClick={() => setMobileOpen(false)}
              aria-label="Insecticides (India) Limited Home"
            >
              <IILLogo variant="color" src={getStrapiMedia(settings?.logo, '/images/iil-logo-25.webp')} />
            </Link>
            <button
              type="button"
              className="drawer-nav__close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={20} strokeWidth={2.2} />
            </button>
          </div>

          <div className="drawer-nav__list">
            {navItems.map((item, idx) => {
              const hasChildren = item.isDropdown && Array.isArray(item.children) && item.children.length > 0;
              const isExpanded = mobileExpanded === idx;
              return (
                <div key={`m-${item.label}-${idx}`} className="drawer-entry">
                  <div className="drawer-entry__row">
                    <Link
                      href={item.href}
                      className="drawer-entry__link"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {hasChildren && (
                      <button
                        type="button"
                        className={`drawer-entry__toggle ${isExpanded ? 'is-expanded' : ''}`}
                        onClick={() => setMobileExpanded(isExpanded ? null : idx)}
                        aria-label={`Toggle ${item.label} submenu`}
                      >
                        <ChevronDown size={18} />
                      </button>
                    )}
                  </div>

                  {hasChildren && isExpanded && (
                    <div className="drawer-sublinks">
                      {item.children.map((child, cIdx) => (
                        <Link
                          key={`mc-${child.label}-${cIdx}`}
                          href={child.href}
                          className="drawer-sublinks__link"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="drawer-nav__footer">
            <Link
              href={settings?.headerCtaHref || '/contact?inquiry=Careers'}
              className="main-nav__cta main-nav__cta--full"
              onClick={() => setMobileOpen(false)}
            >
              {settings?.headerCtaLabel || 'CAREER'}
            </Link>
            <div className="drawer-nav__utility">
              {utilityLinks.map((link, idx) => (
                <Link
                  key={`mu-${idx}`}
                  href={link.href}
                  className="drawer-nav__utility-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={settings?.contactTabHref || '/contact'}
                className="drawer-nav__utility-link"
                onClick={() => setMobileOpen(false)}
              >
                {settings?.contactTabLabel || 'CONTACT'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
