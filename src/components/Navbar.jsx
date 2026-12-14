import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'About', href: '/about' },
    { name: 'Investment', href: '/pricing' },
    { name: 'Journal', href: '/journal' },
    { name: 'Inquire', href: '/contact' },
  ];

  // On home before scroll, text should be light; elsewhere or after scroll, dark
  const useLightText = isHome && !isScrolled;

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 transition-all duration-500 ${
        isScrolled
          ? 'bg-ivory/95 backdrop-blur-md border-b border-border/60 shadow-sm text-charcoal'
          : isHome
          ? 'bg-transparent text-white'
          : 'bg-ivory text-charcoal border-b border-border/60'
      }`}
    >
      <Link
        to="/"
        className={`text-xl font-editorial font-bold tracking-widest transition-colors duration-300 ${
          useLightText ? 'text-white hover:text-gold' : 'text-charcoal hover:text-gold'
        }`}
      >
        Willow &amp; Vow
      </Link>

      <div className={`hidden md:flex gap-10 text-xs uppercase tracking-[0.2em] font-medium ${
        useLightText ? 'text-white/90' : 'text-charcoal/80'
      }`}>
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            className="transition-colors duration-300 hover:text-gold"
          >
            {link.name}
          </Link>
        ))}
      </div>

      <Link
        to="/contact"
        className={`hidden sm:inline-block px-8 py-3 text-xs uppercase tracking-widest border transition-all duration-300 ${
          useLightText
            ? 'border-white text-white hover:bg-gold hover:border-gold hover:text-charcoal'
            : 'border-charcoal text-charcoal hover:bg-gold hover:border-gold hover:text-charcoal'
        }`}
      >
        Book Your Date
      </Link>
    </motion.nav>
  );
}
