'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { getStrapiMedia } from '@/lib/strapi';
import { animateStaggerCards } from '@/lib/animations';
import './BoardDirectorsGrid.css';
function DirectorPortraitRing({ imageUrl, name, size = 'card' }) {
  return (
    <div className={`director-portrait director-portrait--${size}`}>
      <svg
        className="director-portrait__arc"
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 122 10 A 110 110 0 1 0 198 198"
          stroke="#74B72E"
          strokeWidth="5"
          strokeLinecap="butt"
        />
        <path
          d="M 229 124 A 110 110 0 0 1 198 198"
          stroke="#74B72E"
          strokeWidth="5"
          strokeLinecap="butt"
        />
      </svg>
      <div className="director-portrait__circle">
        <img loading="lazy" decoding="async" src={imageUrl} alt={name} className="director-portrait__img" />
      </div>
    </div>
  );
}

export default function BoardDirectorsGrid({ data, extraData }) {
  const [selectedMember, setSelectedMember] = useState(null);
  const gridRef = useRef(null);

  const members =
    (Array.isArray(data?.members) && data.members.length > 0
      ? data.members
      : extraData?.boardMembers) || [];

  const hideCardButton = Boolean(extraData?.hideCardButton);

  useEffect(() => {
    if (gridRef.current) {
      animateStaggerCards(gridRef.current, '.director-card', { stagger: 0.075, duration: 0.65 });
    }
  }, [members.length]);

  useEffect(() => {
    if (!selectedMember) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedMember]);

  return (
    <section className="board-directors-section wheat-bg">
      <div className="srcn-container">
        <div className="section-heading-box">
          <h2 className="section-heading">{data?.heading || 'Meet Our Board of Directors'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div ref={gridRef} className="board-directors-grid">
          {members.map((member, idx) => {
            const imgUrl = getStrapiMedia(member.photo, '/images/directors/hc-aggarwal.webp');
            return (
              <article
                key={member.id || member.slug || idx}
                className={`director-card ${hideCardButton ? 'director-card--clickable' : ''}`}
                onClick={hideCardButton ? () => setSelectedMember(member) : undefined}
                role={hideCardButton ? 'button' : undefined}
                tabIndex={hideCardButton ? 0 : undefined}
                onKeyDown={
                  hideCardButton
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedMember(member);
                        }
                      }
                    : undefined
                }
              >
                <DirectorPortraitRing imageUrl={imgUrl} name={member.name} size="card" />

                <h3 className="director-card__name">{member.name}</h3>
                <p className="director-card__role">{member.role}</p>
                <p className="director-card__bio">{member.shortBio}</p>

                {!hideCardButton && (
                  <button
                    type="button"
                    className="director-card__btn"
                    onClick={() => setSelectedMember(member)}
                  >
                    {data?.ctaLabel || 'READ MORE'}
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Director Bio Modal Popup (exact match to Figma right-side modal frame) */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            className="director-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="director-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div
              className="director-modal__backdrop"
              onClick={() => setSelectedMember(null)}
              aria-hidden="true"
            />
            <motion.div
              className="director-modal__card"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                className="director-modal__close"
                onClick={() => setSelectedMember(null)}
                aria-label="Close biography modal"
              >
                <X size={24} strokeWidth={1.6} />
              </button>

              <div className="director-modal__body">
                <div className="director-modal__media">
                  <DirectorPortraitRing
                    imageUrl={getStrapiMedia(selectedMember.photo, '/images/directors/hc-aggarwal.webp')}
                    name={selectedMember.name}
                    size="modal"
                  />
                </div>

                <div className="director-modal__info">
                  <h3 id="director-modal-title" className="director-modal__name">
                    {selectedMember.name}
                  </h3>
                  <p className="director-modal__role">{selectedMember.role}</p>
                  <p className="director-modal__bio">{selectedMember.fullBio}</p>

                  {Array.isArray(selectedMember.committees) && selectedMember.committees.length > 0 && (
                    <div className="director-modal__committees">
                      <span className="director-modal__committees-label">Board Committees:</span>
                      <div className="director-modal__tags">
                        {selectedMember.committees.map((c, cIdx) => (
                          <span key={`${c}-${cIdx}`} className="director-modal__tag">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* end board of directors grid & bio modal */}
    </section>
  );
}
