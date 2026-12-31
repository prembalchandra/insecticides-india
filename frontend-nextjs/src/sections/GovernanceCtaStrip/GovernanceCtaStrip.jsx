'use client';

import React, { useState } from 'react';
import { FileText, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getStrapiMedia } from '@/lib/strapi';
import './GovernanceCtaStrip.css';

const GOVERNANCE_DOCS = {
  '#committee-composition': {
    title: 'Composition of Committee of Board of Directors',
    items: [
      { committee: 'Audit Committee', members: 'Mr. Anil Kumar Bhatia (Chairperson), Mr. Supratim Bandyopadhyay, Mrs. Praveen Gupta' },
      { committee: 'Nomination & Remuneration Committee', members: 'Mr. Shyam Lal Bansal (Chairperson), Mr. Anil Kumar Bhatia, Mrs. Praveen Gupta' },
      { committee: 'Stakeholders Relationship Committee', members: 'Mr. Rajesh Aggarwal, Mr. Anil Kumar Goyal, Mr. Anil Kumar Bhatia' },
      { committee: 'Corporate Social Responsibility (CSR) Committee', members: 'Mr. H.C. Aggarwal, Mr. Rajesh Aggarwal, Mr. Shyam Lal Bansal' },
      { committee: 'Risk Management Committee', members: 'Mr. H.C. Aggarwal, Mr. Sanskar Aggarwal, Mr. Supratim Bandyopadhyay' },
    ],
  },
  '#appointment-letter': {
    title: 'Model Appointment Letter — Independent Director',
    description:
      'In compliance with Schedule IV of the Companies Act, 2013 and SEBI (LODR) Regulations, Independent Directors are appointed for a fixed term specifying duties, fiduciary responsibilities, code of conduct, confidentiality expectations, and sitting fee framework. Upload the signed PDF via Strapi Admin to link directly to the file download.',
  },
};

export default function GovernanceCtaStrip({ data }) {
  const [previewDoc, setPreviewDoc] = useState(null);
  const buttons = data?.buttons || [];

  const handleClick = (btn) => {
    const fileUrl = getStrapiMedia(btn.file);
    if (fileUrl) {
      window.open(fileUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (btn.href && GOVERNANCE_DOCS[btn.href]) {
      setPreviewDoc(GOVERNANCE_DOCS[btn.href]);
      return;
    }
    if (btn.href && btn.href.startsWith('http')) {
      window.open(btn.href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="governance" className="governance-cta-strip">
      <div className="srcn-container">
        {data?.heading && <h3 className="governance-cta-strip__heading">{data.heading}</h3>}
        <div className="governance-cta-strip__actions">
          {buttons.map((btn, idx) => (
            <button
              key={`${btn.label}-${idx}`}
              type="button"
              onClick={() => handleClick(btn)}
              className={`governance-pdf-btn governance-pdf-btn--${btn.variant || 'solid-orange'}`}
            >
              <span className="governance-pdf-btn__icon">
                <FileText size={16} strokeWidth={2} />
                <span className="governance-pdf-btn__tag">PDF</span>
              </span>
              <span>{btn.label}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {previewDoc && (
          <motion.div
            className="governance-modal"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="governance-modal__backdrop" onClick={() => setPreviewDoc(null)} />
            <motion.div
              className="governance-modal__card"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
            >
              <button
                type="button"
                className="governance-modal__close"
                onClick={() => setPreviewDoc(null)}
                aria-label="Close document preview"
              >
                <X size={20} />
              </button>
              <h4 className="governance-modal__title">{previewDoc.title}</h4>
              {previewDoc.description && <p className="governance-modal__text">{previewDoc.description}</p>}
              {previewDoc.items && (
                <div className="governance-modal__list">
                  {previewDoc.items.map((row, rIdx) => (
                    <div key={rIdx} className="governance-modal__row">
                      <strong>{row.committee}</strong>
                      <span>{row.members}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* end governance committee pdf strip */}
    </section>
  );
}
