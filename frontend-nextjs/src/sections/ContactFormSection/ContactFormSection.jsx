'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import Button from '@/components/common/Button';
import { submitContactInquiry } from '@/lib/strapi';
import './ContactFormSection.css';

export default function ContactFormSection({ data, extraData }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: extraData?.initialInquiry || 'General',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ submitting: false, sent: false, mode: null });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, sent: false, mode: null });
    const res = await submitContactInquiry(form);
    if (res.ok) {
      setStatus({ submitting: false, sent: true, mode: res.mode });
      setForm({
        fullName: '',
        email: '',
        phone: '',
        inquiryType: 'General',
        subject: '',
        message: '',
      });
    } else {
      setStatus({ submitting: false, sent: false, mode: 'error' });
    }
  };

  return (
    <section id="app" className="contact-form-section wheat-bg">
      <div className="srcn-container">
        <div className="section-heading-box">
          {data?.eyebrow && <span className="section-label">{data.eyebrow}</span>}
          <h2 className="section-heading">{data?.heading || 'Connect With Insecticides (India)'}</h2>
          {data?.subtitle && <p className="section-subtext">{data.subtitle}</p>}
        </div>

        <div className="contact-layout">
          <div className="contact-info-card">
            <h3 className="contact-info-card__title">Corporate Office</h3>
            <ul className="contact-info-list">
              <li>
                <span className="contact-info-list__icon"><MapPin size={18} /></span>
                <div>
                  <strong>Address</strong>
                  <p>{data?.address || '401–402, Lusa Tower, Azadpur Commercial Complex, Delhi – 110033, India'}</p>
                </div>
              </li>
              <li>
                <span className="contact-info-list__icon"><Phone size={18} /></span>
                <div>
                  <strong>Phone</strong>
                  <p>{data?.phone || '+91-11-27679700 to 04'}</p>
                </div>
              </li>
              <li>
                <span className="contact-info-list__icon"><Mail size={18} /></span>
                <div>
                  <strong>Email</strong>
                  <p>{data?.email || 'info@insecticidesindia.com'}</p>
                </div>
              </li>
              <li>
                <span className="contact-info-list__icon"><Clock size={18} /></span>
                <div>
                  <strong>Office Hours</strong>
                  <p>{data?.workingHours || 'Monday – Saturday, 9:30 AM – 6:00 PM IST'}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-form-card">
            {status.sent ? (
              <div className="contact-success">
                <CheckCircle2 size={44} className="contact-success__icon" />
                <h3>Thank You for Reaching Out</h3>
                <p>
                  Your inquiry has been received{status.mode === 'strapi' ? ' and saved in Strapi CMS' : ' successfully (connect Strapi backend to persist to MySQL)'}. Our team will get back to you shortly.
                </p>
                <Button variant="green" onClick={() => setStatus({ submitting: false, sent: false, mode: null })}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__row">
                  <div className="contact-field">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="contact-field">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXX XXXXX"
                    />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="inquiryType">Inquiry Type</label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={form.inquiryType}
                      onChange={handleChange}
                    >
                      <option value="General">General Inquiry</option>
                      <option value="Product Inquiry">Product Inquiry</option>
                      <option value="Dealer / Distributor">Dealer / Distributor</option>
                      <option value="Investor Relations">Investor Relations</option>
                      <option value="Careers">Careers</option>
                      <option value="Media">Media</option>
                    </select>
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                  />
                </div>

                <Button type="submit" variant="orange" size="lg" disabled={status.submitting}>
                  {status.submitting ? 'Sending...' : 'Submit Inquiry'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
      {/* end contact office details & enquiry form */}
    </section>
  );
}
