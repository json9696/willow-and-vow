import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp } from '../lib/animations';
import { supabase, supabaseConfigured } from '../lib/supabase';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const collection = searchParams.get('collection') || '';

  const [formData, setFormData] = useState({
    names: '',
    email: '',
    phone: '',
    weddingDate: '',
    venue: '',
    guestCount: '',
    budget: collection,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (collection) {
      setFormData((prev) => ({ ...prev, budget: collection }));
    }
  }, [collection]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        names: formData.names,
        email: formData.email,
        phone: formData.phone,
        wedding_date: formData.weddingDate,
        venue: formData.venue,
        guest_count: formData.guestCount ? parseInt(formData.guestCount, 10) : null,
        budget: formData.budget,
        message: formData.message,
      };

      if (supabaseConfigured && supabase) {
        const { error: dbError } = await supabase.from('inquiries').insert([payload]);
        if (dbError) throw dbError;
      } else {
        const inquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
        localStorage.setItem(
          'inquiries',
          JSON.stringify([
            ...inquiries,
            { ...payload, created_at: new Date().toISOString(), id: Date.now() },
          ])
        );
      }
      setSubmitted(true);
      setFormData({
        names: '',
        email: '',
        phone: '',
        weddingDate: '',
        venue: '',
        guestCount: '',
        budget: '',
        message: '',
      });
    } catch (err) {
      console.error(err);
      setError('An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-5 py-3.5 bg-ivory border border-border text-charcoal placeholder-charcoal/40 focus:outline-none focus:border-gold transition-colors duration-200';

  const selectClass =
    'w-full px-5 py-3.5 bg-ivory border border-border text-charcoal focus:outline-none focus:border-gold transition-colors duration-200';

  if (submitted) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center px-8 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg w-full bg-beige border border-border p-12 text-center shadow-lg"
        >
          <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-gold/30">
            <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-4xl font-editorial text-charcoal mb-4">Thank You</h2>
          <p className="text-slate mb-8">
            Your inquiry has been received. We will respond within 24 hours to discuss your vision and confirm availability.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="btn-outline"
          >
            Send Another Inquiry
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-ivory py-32 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24"
        >
          <div>
            <span className="editorial-label text-gold">Inquiries</span>
            <h1 className="text-5xl md:text-7xl font-editorial font-light italic text-charcoal mb-8">Begin Your Story</h1>
            <p className="text-lg text-slate leading-relaxed mb-12">
              We accept a limited number of weddings each season to ensure every couple receives our full creative attention. Share your date and vision, and we'll respond within 24 hours.
            </p>

            <div className="space-y-8 bg-beige border border-border p-10">
              <div>
                <h3 className="text-xl font-editorial text-charcoal mb-3">Direct Contact</h3>
                <p className="text-slate">hello@willowandvow.com<br />+1 (555) 382-9011</p>
              </div>

              <div>
                <h3 className="text-xl font-editorial text-charcoal mb-3">Studio</h3>
                <p className="text-slate">
                  Based in San Francisco, California<br />
                  Available worldwide for destination weddings
                </p>
              </div>

              <div>
                <h3 className="text-xl font-editorial text-charcoal mb-3">Availability</h3>
                <p className="text-slate">
                  Now booking 2026–2027 seasons. Consultations by appointment.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-beige border border-border p-8 md:p-12 shadow-lg h-fit">
            {collection && (
              <div className="mb-8 px-5 py-3.5 bg-gold/15 border border-gold/40 text-gold text-sm flex justify-between items-center rounded-2xl">
                <span>Selected Collection: <strong className="capitalize">{collection}</strong></span>
                <button
                  onClick={() => window.history.replaceState({}, '', '/contact')}
                  className="text-xs uppercase text-charcoal/70 hover:text-gold transition-all"
                >
                  Clear
                </button>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-red-950/30 border border-red-300 text-red-200 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="names" className="block text-xs uppercase tracking-[0.2em] font-semibold text-charcoal/70 mb-3">
                    Your Names *
                  </label>
                  <input
                    id="names"
                    name="names"
                    type="text"
                    required
                    value={formData.names}
                    onChange={handleChange}
                    placeholder="Olivia & James"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-[0.2em] font-semibold text-charcoal/70 mb-3">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="sophia@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-xs uppercase tracking-[0.2em] font-semibold text-charcoal/70 mb-3">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="weddingDate" className="block text-xs uppercase tracking-[0.2em] font-semibold text-charcoal/70 mb-3">
                    Wedding Date *
                  </label>
                  <input
                    id="weddingDate"
                    name="weddingDate"
                    type="date"
                    required
                    value={formData.weddingDate}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="budget" className="block text-xs uppercase tracking-[0.2em] font-semibold text-charcoal/70 mb-3">
                    Investment
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={selectClass}
                  >
                    <option value="">Select a collection</option>
                    <option value="essential">Essential — from $4,900</option>
                    <option value="signature">Signature — from $8,900</option>
                    <option value="heirloom">Heirloom — from $14,900</option>
                    <option value="custom">Custom / Destination</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="guestCount" className="block text-xs uppercase tracking-[0.2em] font-semibold text-charcoal/70 mb-3">
                  Estimated Guest Count
                </label>
                <input
                  id="guestCount"
                  name="guestCount"
                  type="number"
                  min="2"
                  max="2000"
                  value={formData.guestCount}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="120"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-[0.2em] font-semibold text-charcoal/70 mb-3">
                  Tell Me About Your Vision *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share details about your venue, style, and the moments you most want remembered…"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-gold text-charcoal font-medium text-xs uppercase tracking-[0.25em] hover:bg-charcoal hover:text-ivory transition-all duration-300 shadow-xl disabled:opacity-50"
              >
                {submitting ? 'Sending Inquiry...' : 'Send Wedding Inquiry'}
              </button>

              <p className="text-xs text-slate text-center">
                We reply within 24 hours. Your details stay private.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}