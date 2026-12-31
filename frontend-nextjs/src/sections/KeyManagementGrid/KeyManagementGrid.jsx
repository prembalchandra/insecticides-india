'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Linkedin } from 'lucide-react';
import { getStrapiMedia } from '@/lib/strapi';
import { animateStaggerCards } from '@/lib/animations';
import './KeyManagementGrid.css';

export default function KeyManagementGrid({ data, extraData }) {
  const [selectedLeader, setSelectedLeader] = useState(null);
  const gridRef = useRef(null);

  const rawMembers =
    Array.isArray(data?.members) && data.members.length > 0
      ? data.members
      : extraData?.keyMembers || [];

  const members = [...rawMembers].sort((a, b) => (a.order || 99) - (b.order || 99));

  useEffect(() => {
    if (gridRef.current) {
      animateStaggerCards(gridRef.current, '.km-card', { stagger: 0.06, duration: 0.6 });
    }
  }, [members.length]);

  useEffect(() => {
    if (!selectedLeader) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedLeader(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedLeader]);

  return (
    <section className="km-section wheat-bg">
      <div className="srcn-container">
        <div className="section-heading-box km-heading-box">
          <h2 className="section-heading">{data?.heading || 'Strong Leadership'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div ref={gridRef} className="km-grid">
          {members.map((member, idx) => {
            const imgUrl = getStrapiMedia(member.photo, '/images/key-management/sandeep-aggarwal.webp');
            return (
              <article
                key={member.id || member.slug || idx}
                className="km-card"
                onClick={() => setSelectedLeader(member)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedLeader(member);
                  }
                }}
              >
                <div className="km-card__media">
                  <img
                    src={imgUrl}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className="km-card__img"
                  />
                </div>
                <div className="km-card__body">
                  <h3 className="km-card__name">{member.name}</h3>
                  <p className="km-card__role">{member.role}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Leader Detail Popup Modal */}
      <AnimatePresence>
        {selectedLeader && (
          <motion.div
            className="km-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="km-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div
              className="km-modal__backdrop"
              onClick={() => setSelectedLeader(null)}
              aria-hidden="true"
            />
            <motion.div
              className="km-modal__card"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                className="km-modal__close"
                onClick={() => setSelectedLeader(null)}
                aria-label="Close leader details"
              >
                <X size={22} strokeWidth={1.7} />
              </button>

              <div className="km-modal__body">
                <div className="km-modal__media">
                  <img
                    src={getStrapiMedia(selectedLeader.photo, '/images/key-management/sandeep-aggarwal.webp')}
                    alt={selectedLeader.name}
                    className="km-modal__img"
                  />
                </div>

                <div className="km-modal__info">
                  <span className="km-modal__pill">Key Management</span>
                  <h3 id="km-modal-title" className="km-modal__name">
                    {selectedLeader.name}
                  </h3>
                  <p className="km-modal__role">{selectedLeader.role}</p>
                  <p className="km-modal__bio">
                    {selectedLeader.fullBio || selectedLeader.shortBio}
                  </p>

                  {selectedLeader.linkedinUrl && (
                    <a
                      href={selectedLeader.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="km-modal__linkedin"
                    >
                      <Linkedin size={16} />
                      <span>Connect on LinkedIn</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* end key management grid & detail modal */}
    </section>
  );
}
