import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  MessageSquare,
  Globe,
  ExternalLink,
  FileText,
  Download
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';

export function Contact({ showToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botField: ''
  });
  const [copiedType, setCopiedType] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const portfolioUrl = typeof window !== 'undefined' && window.location.origin
    ? window.location.origin
    : personalInfo.portfolioUrl;

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      const label = type === 'email' ? 'Email address' : type === 'phone' ? 'Phone number' : 'Portfolio link';
      showToast(`${label} copied to clipboard!`);
      setTimeout(() => setCopiedType(null), 2500);
    } catch {
      showToast('Unable to copy automatically. Please copy manually.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      showToast('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const isLocal =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

    let netlifySaved = false;
    let emailSent = false;
    let activationPending = false;

    // 1. Submit to Netlify Forms on deployed site (reliable server-side capture + notifications)
    if (!isLocal) {
      try {
        const netlifyBody = new URLSearchParams({
          'form-name': 'contact',
          'bot-field': formData.botField,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`,
          message: formData.message.trim()
        }).toString();

        const netlifyRes = await fetch('/__forms.html', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: netlifyBody
        });
        netlifySaved = netlifyRes.ok;
      } catch {
        netlifySaved = false;
      }
    }

    // 2. Also send via FormSubmit AJAX and verify its JSON `success` flag
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          _replyto: formData.email.trim(),
          _subject: `New Portfolio Inquiry: ${formData.subject.trim() || 'Opportunity'} from ${formData.name.trim()}`,
          message: formData.message.trim(),
          _template: 'table'
        })
      });

      const data = await response.json().catch(() => null);
      if (response.ok && data && (data.success === true || data.success === 'true')) {
        emailSent = true;
      } else if (data && typeof data.message === 'string' && data.message.toLowerCase().includes('activation')) {
        activationPending = true;
      }
    } catch {
      emailSent = false;
    }

    setIsSubmitting(false);

    if (netlifySaved || emailSent) {
      setSubmitted(true);
      showToast('Message received! Delivered to Narasimha.');
    } else if (activationPending) {
      setSubmitError(
        'Email delivery requires one-time confirmation in Gmail (check inbox/spam for FormSubmit activation) or use the direct email button below.'
      );
      showToast('One-time email activation pending — check Gmail or use direct email.');
    } else {
      setSubmitError(
        `Could not send automatically right now. You can email ${personalInfo.email} directly using the button below.`
      );
      showToast('Could not send automatically. Please use direct email below.');
    }
  };

  const mailtoFallbackUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    formData.subject || `Portfolio Message from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Hi Narasimha,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="section-padding bg-subtle">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-eyebrow">GET IN TOUCH</span>
          <h2 className="section-title">Let's Connect &amp; Build</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Actively exploring opportunities as a Frontend Developer (React.js) or Full-Stack React &amp; Java Developer. Open to relocation across India.
          </p>

          <div className="contact-quick-pills">
            <button
              type="button"
              onClick={() => handleCopy(personalInfo.email, 'email')}
              className="btn btn-primary btn-sm d-flex align-center gap-2"
            >
              {copiedType === 'email' ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedType === 'email' ? 'Email Copied!' : 'Copy Email Address'}</span>
            </button>

            <a
              href={`tel:${personalInfo.phone}`}
              className="btn btn-outline btn-sm d-flex align-center gap-2"
            >
              <Phone size={15} className="text-accent" />
              <span>{personalInfo.phone}</span>
            </a>

            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm d-flex align-center gap-2"
            >
              <LinkedinIcon size={15} className="text-accent" />
              <span>LinkedIn Profile</span>
            </a>

            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm d-flex align-center gap-2"
            >
              <GithubIcon size={15} className="text-accent" />
              <span>GitHub Profile</span>
            </a>
          </div>
        </div>

        <div className="contact-grid">
          {/* Contact Details Cards */}
          <div className="contact-info-column">
            <h3 className="contact-column-title">Direct Contact Channels</h3>
            <p className="contact-intro">
              Feel free to call, send an email, or message me directly. I am currently available for new full-time frontend developer roles.
            </p>

            <div className="contact-cards-list">
              {/* Email Card */}
              <div className="contact-card">
                <div className="contact-icon-box">
                  <Mail size={22} className="text-accent" />
                </div>
                <div className="contact-details">
                  <span className="contact-label">Email Address</span>
                  <a href={`mailto:${personalInfo.email}`} className="contact-link">
                    {personalInfo.email}
                  </a>
                </div>
                <button 
                  onClick={() => handleCopy(personalInfo.email, 'email')}
                  className="copy-btn"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedType === 'email' ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="contact-card">
                <div className="contact-icon-box">
                  <Phone size={22} className="text-accent" />
                </div>
                <div className="contact-details">
                  <span className="contact-label">Phone / WhatsApp</span>
                  <a href={`tel:${personalInfo.phone}`} className="contact-link">
                    {personalInfo.phone}
                  </a>
                </div>
                <button 
                  onClick={() => handleCopy(personalInfo.phone, 'phone')}
                  className="copy-btn"
                  title="Copy phone number"
                  aria-label="Copy phone number"
                >
                  {copiedType === 'phone' ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Location Card */}
              <div className="contact-card">
                <div className="contact-icon-box">
                  <MapPin size={22} className="text-accent" />
                </div>
                <div className="contact-details">
                  <span className="contact-label">Location</span>
                  <span className="contact-text">
                    {personalInfo.location} • {personalInfo.relocation}
                  </span>
                </div>
              </div>

              {/* LinkedIn Card */}
              <div className="contact-card">
                <div className="contact-icon-box">
                  <LinkedinIcon size={22} className="text-accent" />
                </div>
                <div className="contact-details">
                  <span className="contact-label">LinkedIn Profile</span>
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link d-flex align-center gap-1"
                  >
                    <span>linkedin.com/in/bujanooru-narasimha</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              {/* GitHub Card */}
              <div className="contact-card">
                <div className="contact-icon-box">
                  <GithubIcon size={22} className="text-accent" />
                </div>
                <div className="contact-details">
                  <span className="contact-label">GitHub Profile</span>
                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link d-flex align-center gap-1"
                  >
                    <span>github.com/BujanooruNarasimhaReddy</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              {/* Live Portfolio Card */}
              <div className="contact-card">
                <div className="contact-icon-box">
                  <Globe size={22} className="text-accent" />
                </div>
                <div className="contact-details">
                  <span className="contact-label">Direct Portfolio Website</span>
                  <a href={portfolioUrl} target="_blank" rel="noopener noreferrer" className="contact-link d-flex align-center gap-1">
                    <span>{portfolioUrl.replace(/^https?:\/\//, '')}</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
                <button 
                  onClick={() => handleCopy(portfolioUrl, 'portfolio')}
                  className="copy-btn"
                  title="Copy live portfolio link"
                  aria-label="Copy live portfolio link"
                >
                  {copiedType === 'portfolio' ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Resume Document Card */}
              <div className="contact-card">
                <div className="contact-icon-box">
                  <FileText size={22} className="text-accent" />
                </div>
                <div className="contact-details">
                  <span className="contact-label">Resume Document</span>
                  <a 
                    href="/Narasimha_Reddy_Resume.pdf" 
                    download="Narasimha_Reddy_Resume.pdf" 
                    className="contact-link d-flex align-center gap-1"
                    onClick={() => showToast && showToast('Downloading Narasimha Reddy Resume (PDF)...')}
                  >
                    <span>Download Resume (PDF)</span>
                    <Download size={13} />
                  </a>
                </div>
                <a 
                  href="/Narasimha_Reddy_Resume.pdf" 
                  download="Narasimha_Reddy_Resume.pdf"
                  className="copy-btn"
                  title="Download resume PDF"
                  aria-label="Download resume PDF"
                >
                  <Download size={16} />
                </a>
              </div>
            </div>

            {/* Quick Availability Status Card */}
            <div className="availability-card">
              <div className="availability-indicator">
                <span className="status-dot"></span>
                <strong>Status: Actively Interviewing</strong>
              </div>
              <p className="availability-text">
                Notice period: Ready to join. Open to Hyderabad, Bengaluru, Remote, or Relocation across India.
              </p>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="contact-form-column">
            <div className="contact-form-card">
              <h3 className="form-card-title">
                <MessageSquare size={20} className="text-accent" />
                <span>Send a Direct Message</span>
              </h3>

              {submitted ? (
                <div className="form-success-box text-center py-5">
                  <div className="success-icon-circle mx-auto mb-3">
                    <Check size={32} className="text-success" />
                  </div>
                  <h4>Thank You, {formData.name}!</h4>
                  <p className="text-muted mb-4">
                    Your message has been delivered to <strong>{personalInfo.email}</strong>. I will review it and reply to <strong>{formData.email}</strong> shortly.
                  </p>
                  <button 
                    onClick={() => { setSubmitted(false); setSubmitError(null); setFormData({ name: '', email: '', subject: '', message: '', botField: '' }); }}
                    className="btn btn-outline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="contact-form"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <p hidden>
                    <label>
                      Don&apos;t fill this out:{' '}
                      <input
                        name="bot-field"
                        value={formData.botField}
                        onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
                      />
                    </label>
                  </p>

                  <div className="form-row">
                    <div className="form-group flex-1">
                      <label htmlFor="contact-name" className="form-label">Your Name *</label>
                      <input 
                        id="contact-name"
                        name="name"
                        type="text" 
                        required 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your Name"
                        className="form-input"
                      />
                    </div>
                    <div className="form-group flex-1">
                      <label htmlFor="contact-email" className="form-label">Your Email *</label>
                      <input 
                        id="contact-email"
                        name="email"
                        type="email" 
                        required 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Your Email"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject" className="form-label">Subject</label>
                    <input 
                      id="contact-subject"
                      name="subject"
                      type="text" 
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Your Subject"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">Message *</label>
                    <textarea 
                      id="contact-message"
                      name="message"
                      required 
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Your Message..."
                      className="form-textarea"
                    ></textarea>
                  </div>

                  {submitError && (
                    <div className="alert-box" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', fontSize: '0.84rem', flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <span>{submitError}</span>
                      <a href={mailtoFallbackUrl} className="btn btn-sm btn-outline">
                        Open Email Client ({personalInfo.email})
                      </a>
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="btn btn-primary w-100 d-flex align-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send size={16} /> Send Message
                      </>
                    )}
                  </button>
                  <p className="text-xs text-muted text-center mt-2">
                    Delivered straight to <strong>{personalInfo.email}</strong>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
