import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp } from '../lib/animations';
import { supabase, supabaseConfigured } from '../lib/supabase';

export default function Admin() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        if (supabaseConfigured && supabase) {
          const { data, error } = await supabase
            .from('inquiries')
            .select('*')
            .order('created_at', { ascending: false });
          if (error) throw error;
          setInquiries(data || []);
        } else {
          const stored = localStorage.getItem('inquiries');
          setInquiries(stored ? JSON.parse(stored) : []);
        }
      } catch (err) {
        setError('Failed to load inquiries');
      } finally {
        setLoading(false);
      }
    };
    fetchInquiries();
  }, []);

  const handleDelete = async (id) => {
    try {
      if (supabaseConfigured && supabase) {
        const { error } = await supabase.from('inquiries').delete().eq('id', id);
        if (error) throw error;
      } else {
        const updated = inquiries.filter((i) => i.id !== id);
        setInquiries(updated);
        localStorage.setItem('inquiries', JSON.stringify(updated));
      }
    } catch (err) {
      setError('Failed to delete inquiry');
    }
  };

  return (
    <div className="bg-ivory py-32 px-8 max-w-6xl mx-auto min-h-[calc(100vh-400px)]">
      <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="mb-16">
        <span className="editorial-label text-gold">Admin Dashboard</span>
        <h1 className="text-5xl md:text-8xl font-editorial font-light italic text-charcoal mb-8">Client Inquiries</h1>
        <p className="text-lg text-slate leading-relaxed max-w-2xl">
          Manage all wedding inquiries and track your leads. This dashboard is gated for administrative use only.
        </p>
      </motion.div>

      {error && (
        <div className="mb-8 p-4 bg-red-950/10 border border-red-500 text-red-800 text-sm">{error}</div>
      )}

      {loading && (
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="bg-beige border border-border p-12 shadow-sm">
          Loading inquiries...
        </motion.div>
      )}

      {!loading && !error && (
        <div>
          <div className="flex justify-between items-start mb-12 flex-wrap gap-6">
            <div>
              <h2 className="text-4xl font-editorial text-charcoal mb-6">Inquiries ({inquiries.length})</h2>
              <Link to="/contact" className="btn-outline">Add New Inquiry</Link>
            </div>
          </div>

          {inquiries.length === 0 ? (
            <div className="text-center py-16">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-lg text-slate">
                No inquiries received yet.
              </motion.div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-beige border border-border shadow-sm">
                <thead className="bg-charcoal text-ivory">
                  <tr>
                    <th className="text-xs uppercase text-gold p-4 text-left">Names</th>
                    <th className="text-xs uppercase text-gold p-4 text-left">Email</th>
                    <th className="text-xs uppercase text-gold p-4 text-left">Date</th>
                    <th className="text-xs uppercase text-gold p-4 text-left">Venue</th>
                    <th className="text-xs uppercase text-gold p-4 text-left">Guests</th>
                    <th className="text-xs uppercase text-gold p-4 text-left">Budget</th>
                    <th className="text-xs uppercase text-gold p-4 text-left">Message</th>
                    <th className="text-xs uppercase text-gold p-4 text-left">Received</th>
                    <th className="text-xs uppercase text-gold p-4 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map((inquiry) => (
                    <tr key={inquiry.id} className="border-t border-border">
                      <td className="p-4 text-charcoal">{inquiry.names || '-'}</td>
                      <td className="p-4 text-slate">{inquiry.email || '-'}</td>
                      <td className="p-4 text-slate">{inquiry.wedding_date || '-'}</td>
                      <td className="p-4 text-slate">{inquiry.venue || '-'}</td>
                      <td className="p-4 text-slate">{inquiry.guest_count || '-'}</td>
                      <td className="p-4 text-slate capitalize">{inquiry.budget || '-'}</td>
                      <td className="p-4 text-slate text-xs max-w-[200px] line-clamp-3">{inquiry.message || '-'}</td>
                      <td className="p-4 text-slate text-xs">
                        {inquiry.created_at ? new Date(inquiry.created_at).toLocaleDateString() : '-'}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Link to={`/contact?collection=${inquiry.budget || ''}`} className="text-gold hover:text-gold-muted text-sm">Follow Up</Link>
                          <button onClick={() => handleDelete(inquiry.id)} className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
