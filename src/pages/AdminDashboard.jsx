import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  return (
    <div className="bg-ivory min-h-screen py-32 px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full mx-auto text-center bg-beige border border-border p-16 shadow-lg"
      >
        <span className="editorial-label text-gold">Admin Dashboard</span>
        <h2 className="text-5xl md:text-7xl font-editorial font-light italic text-charcoal mb-8">
          Coming Soon
        </h2>
        <p className="text-lg text-slate leading-relaxed mb-8">
          The admin dashboard is not ready yet. Check back soon for inquiry management, portfolio updates, and content controls.
        </p>
        <Link
          to="/"
          className="inline-block px-8 py-4 border border-charcoal text-charcoal text-sm uppercase tracking-widest hover:bg-charcoal hover:text-ivory transition-all duration-300"
        >
          Return to Home
        </Link>
      </motion.div>
    </div>
  );
}
