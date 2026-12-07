'use client';

import { useEffect, useState } from 'react';

export default function SkyEnhancements() {
  const [scrollPct, setScrollPct] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);
  const [showQuickApply, setShowQuickApply] = useState(false);
  const [quickForm, setQuickForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    domain: 'Full Stack Web Development',
    college: '',
  });
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
      setScrollPct(pct);
      setShowScrollTop(scrollTop > 320);

      const navbar = document.getElementById('site-navbar');
      if (navbar) {
        navbar.classList.toggle('scrolled', scrollTop > 20);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Attach scroll reveal animations to sections and cards
    const attachRevealObservers = () => {
      const targets = document.querySelectorAll(
        'section, .domain-card, .catalog-domain-card, .why-card, .program-card, .stat-card, .highlight-item, .faq-item'
      );

      targets.forEach((el, idx) => {
        if (!el.classList.contains('nti-reveal') && !el.classList.contains('nti-reveal-zoom')) {
          if (el.classList.contains('domain-card') || el.classList.contains('catalog-domain-card') || el.classList.contains('stat-card')) {
            el.classList.add('nti-reveal-zoom');
            el.style.transitionDelay = `${(idx % 6) * 60}ms`;
          } else {
            el.classList.add('nti-reveal');
          }
        }
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );

      targets.forEach((el) => observer.observe(el));
      return observer;
    };

    const observer = attachRevealObservers();
    const mutationObserver = new MutationObserver(() => {
      attachRevealObservers();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Show welcome popup once per session after 2.2s
    let popupTimer = null;
    if (!sessionStorage.getItem('nti_welcome_seen')) {
      popupTimer = setTimeout(() => {
        setShowWelcomePopup(true);
        sessionStorage.setItem('nti_welcome_seen', '1');
      }, 2200);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      mutationObserver.disconnect();
      if (popupTimer) clearTimeout(popupTimer);
    };
  }, []);

  const handleQuickApplySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quickForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitStatus({ type: 'error', text: data.error || 'Submission failed.' });
      } else {
        setSubmitStatus({
          type: 'success',
          text: `Application ${data.application.id} saved! You can also register for the Qualifier Test.`,
        });
        setQuickForm({
          fullName: '',
          email: '',
          phone: '',
          domain: 'Full Stack Web Development',
          college: '',
        });
      }
    } catch {
      setSubmitStatus({ type: 'error', text: 'Network error while saving application.' });
    } finally {
      setSubmitting(false);
    }
  };

  const triggerRegisterModal = () => {
    setShowWelcomePopup(false);
    setShowQuickApply(false);
    const regBtn = document.getElementById('btn-navbar-register');
    if (regBtn) {
      regBtn.click();
    } else {
      window.location.href = '/#internships';
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div id="nti-scroll-progress" style={{ width: `${scrollPct}%` }} />

      {/* Scroll to Top Button */}
      <button
        type="button"
        aria-label="Scroll to top"
        className={`nti-scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>

      {/* Floating Quick-Apply / Stipend Offer Pill */}
      <button
        type="button"
        className="sky-floating-offer-pill"
        onClick={() => setShowQuickApply(true)}
      >
        <span>✨</span>
        <span>Quick Apply • ₹30,000/mo Stipend</span>
      </button>

      {/* Welcome / Stipend Announcement Popup */}
      {showWelcomePopup && (
        <div className="sky-popup-overlay" onClick={() => setShowWelcomePopup(false)}>
          <div className="sky-popup-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sky-popup-close"
              aria-label="Close popup"
              onClick={() => setShowWelcomePopup(false)}
            >
              ×
            </button>
            <div className="sky-popup-badge">🚀 NTI QUALIFIER 2026 OPEN</div>
            <h3 className="sky-popup-title">
              Earn Up to ₹30,000/Month Stipend Internship!
            </h3>
            <p className="sky-popup-desc">
              Explore 25+ industry domains including VLSI, AI &amp; ML, Full Stack, Python, Java &amp; Cloud. Take the online NTI Qualifier Test and unlock real-world project mentorship.
            </p>
            <div className="sky-popup-actions">
              <button
                type="button"
                className="sky-popup-btn-primary"
                onClick={triggerRegisterModal}
              >
                Register Now →
              </button>
              <button
                type="button"
                className="sky-popup-btn-secondary"
                onClick={() => {
                  setShowWelcomePopup(false);
                  setShowQuickApply(true);
                }}
              >
                Quick Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Node.js Quick-Apply Popup */}
      {showQuickApply && (
        <div className="sky-popup-overlay" onClick={() => setShowQuickApply(false)}>
          <div className="sky-popup-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sky-popup-close"
              aria-label="Close quick apply popup"
              onClick={() => setShowQuickApply(false)}
            >
              ×
            </button>
            <div className="sky-popup-badge">⚡ INSTANT NODE.JS APPLICATION</div>
            <h3 className="sky-popup-title">Quick Internship Application</h3>
            <p className="sky-popup-desc" style={{ marginBottom: '14px' }}>
              Submit your interest directly to our server and get instant confirmation.
            </p>

            <form onSubmit={handleQuickApplySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={quickForm.fullName}
                onChange={(e) => setQuickForm({ ...quickForm, fullName: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #bae6fd', fontSize: '0.94rem' }}
              />
              <input
                type="email"
                required
                placeholder="Email Address *"
                value={quickForm.email}
                onChange={(e) => setQuickForm({ ...quickForm, email: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #bae6fd', fontSize: '0.94rem' }}
              />
              <input
                type="tel"
                placeholder="Phone / WhatsApp Number"
                value={quickForm.phone}
                onChange={(e) => setQuickForm({ ...quickForm, phone: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #bae6fd', fontSize: '0.94rem' }}
              />
              <select
                value={quickForm.domain}
                onChange={(e) => setQuickForm({ ...quickForm, domain: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #bae6fd', fontSize: '0.94rem', background: '#fff' }}
              >
                <option>Full Stack Web Development</option>
                <option>AI &amp; Machine Learning</option>
                <option>VLSI Design</option>
                <option>Python Development</option>
                <option>Java Enterprise</option>
                <option>Data Science &amp; Analytics</option>
                <option>Embedded Systems &amp; IoT</option>
                <option>UI/UX Design</option>
              </select>
              <input
                type="text"
                placeholder="College / University"
                value={quickForm.college}
                onChange={(e) => setQuickForm({ ...quickForm, college: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #bae6fd', fontSize: '0.94rem' }}
              />

              {submitStatus && (
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: '10px',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    background: submitStatus.type === 'success' ? '#dcfce7' : '#fee2e2',
                    color: submitStatus.type === 'success' ? '#166534' : '#991b1b',
                  }}
                >
                  {submitStatus.text}
                </div>
              )}

              <div className="sky-popup-actions" style={{ marginTop: '6px' }}>
                <button type="submit" disabled={submitting} className="sky-popup-btn-primary">
                  {submitting ? 'Submitting...' : 'Submit Application →'}
                </button>
                <button
                  type="button"
                  className="sky-popup-btn-secondary"
                  onClick={triggerRegisterModal}
                >
                  Full Exam Portal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
