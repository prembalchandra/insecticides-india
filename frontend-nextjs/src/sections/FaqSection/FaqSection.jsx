'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FaqSection.css';

export default function FaqSection({ data }) {
  const [openIndex, setOpenIndex] = useState(0);

  const items = (Array.isArray(data?.faqs) ? data.faqs : []).filter(
    (item) => item && item.isVisible !== false && item.question
  );

  if (!items.length) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section className="faq-band wheat-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="srcn-container">
        <div className="section-heading-box">
          {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
          <h2 className="section-heading">{data?.heading || 'Frequently Asked Questions'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div className="faq-list">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article
                key={`${item.question}-${idx}`}
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                >
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-chevron" aria-hidden="true">
                    <ChevronDown size={19} strokeWidth={2.2} />
                  </span>
                </button>

                <div
                  id={`faq-panel-${idx}`}
                  className="faq-panel"
                  role="region"
                  hidden={!isOpen}
                >
                  <p className="faq-answer">{item.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {/* end faq accordion section */}
    </section>
  );
}
