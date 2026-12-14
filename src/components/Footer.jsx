import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory pt-20 pb-10 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="md:col-span-2">
          <h3 className="text-4xl font-editorial font-light tracking-wide mb-4">Willow &amp; Vow</h3>
          <p className="text-ivory/70 max-w-md text-base leading-relaxed">
            Documenting the poetry of commitment through cinematic light, honest emotion, and editorial elegance.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-gold mb-8">Explore</h4>
          <ul className="space-y-4 text-sm text-ivory/80">
            <li><Link to="/portfolio" className="hover:text-gold transition-colors">Wedding Stories</Link></li>
            <li><Link to="/about" className="hover:text-gold transition-colors">The Studio</Link></li>
            <li><Link to="/pricing" className="hover:text-gold transition-colors">Investment</Link></li>
            <li><Link to="/journal" className="hover:text-gold transition-colors">Journal</Link></li>
            <li><Link to="/admin" className="hover:text-gold transition-colors">Client Portal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-gold mb-8">Contact</h4>
          <div className="space-y-4 text-sm text-ivory/80">
            <p>hello@willowandvow.com</p>
            <p>+1 (555) 382-9011</p>
            <p>San Francisco, CA</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-ivory/10 flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-widest text-ivory/50 gap-6">
        <p>&copy; {new Date().getFullYear()} Willow &amp; Vow Studio</p>
        <Link to="/contact" className="hover:text-gold transition-colors">
          Reserve Your Date
        </Link>
        <p>Copyright &amp; Privacy</p>
      </div>
    </footer>
  );
}
