import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase, supabaseConfigured } from '../lib/supabase';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('admin_token')) {
      navigate('/admin-dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (supabaseConfigured && supabase) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
      } else {
        if (email === 'admin@willowandvow.com' && password === 'admin123') {
          localStorage.setItem('admin_token', 'demo-token');
        } else {
          throw new Error('Invalid credentials');
        }
      }
      localStorage.setItem('admin_token', 'authenticated');
      navigate('/admin-dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-ivory min-h-screen flex items-center justify-center px-8 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-beige border border-border p-12 shadow-lg text-center"
      >
        <span className="editorial-label text-gold">Admin Login</span>
        <h2 className="text-4xl font-editorial font-light italic text-charcoal mb-8">
          Studio Access
        </h2>

        {error && (
          <div className="mb-6 p-4 bg-red-950/10 border border-red-500 text-red-800 text-sm rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="text-left">
            <label htmlFor="email" className="block text-xs uppercase tracking-[0.2em] font-semibold text-charcoal/70 mb-3">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@willowandvow.com"
              className="w-full px-5 py-3.5 bg-ivory border border-border text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-gold transition-colors duration-200"
            />
          </div>

          <div className="text-left">
            <label htmlFor="password" className="block text-xs uppercase tracking-[0.2em] font-semibold text-charcoal/70 mb-3">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-5 py-3.5 bg-ivory border border-border text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-gold transition-colors duration-200"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gold text-charcoal font-medium text-sm uppercase tracking-widest hover:bg-gold-dark transition-all duration-300 disabled:opacity-50 shadow-xl"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="mt-8 text-xs text-slate uppercase tracking-widest">
          Enter your studio credentials to access the admin dashboard.
        </p>
      </motion.div>
    </div>
  );
}
