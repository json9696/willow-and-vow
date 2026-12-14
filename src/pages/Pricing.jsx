import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, fadeItem } from '../lib/animations';

export default function Pricing() {
  const packages = [
    {
      name: 'Essential',
      price: 4900,
      desc: 'Intimate ceremonies & elopements',
      features: [
        'Up to 5 hours coverage',
        'One lead photographer',
        '300+ hand-edited images',
        'Private online gallery',
        'Print release included',
        'Sneak peek within 48 hours',
      ],
    },
    {
      name: 'Signature',
      price: 8900,
      desc: 'Our most booked collection',
      badge: 'Most Requested',
      features: [
        'Up to 10 hours coverage',
        'Two photographers',
        '700+ hand-edited images',
        'Complimentary engagement session',
        'Fine-art heirloom album (20 pages)',
        'Private online gallery',
        'Print release included',
      ],
    },
    {
      name: 'Heirloom',
      price: 14900,
      desc: 'Full weekend celebration',
      features: [
        'Full weekend coverage',
        'Two photographers + assistant',
        '1,000+ hand-edited images',
        'Engagement session included',
        'Fine-art album + parent albums',
        'Rehearsal dinner coverage',
        'Destination travel included (US)',
      ],
    },
  ];

  return (
    <div className="bg-ivory py-32 px-8 max-w-7xl mx-auto min-h-[calc(100vh-400px)]">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="text-center mb-24"
      >
        <span className="editorial-label text-gold">Investment</span>
        <h1 className="text-5xl md:text-8xl font-editorial font-light italic text-charcoal mb-4">
          The Collections
        </h1>
        <p className="text-lg text-slate max-w-2xl mx-auto leading-relaxed">
          Transparent pricing designed so your only concern is choosing the
          evening that feels most like you. Every collection includes our signature
          hand-editing and a private gallery.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
      >
        {packages.map((pkg, index) => (
          <motion.div
            key={pkg.name}
            variants={fadeItem}
            className="relative bg-beige p-10 flex flex-col border border-border shadow-sm hover:shadow-lg transition-shadow duration-300"
          >
            {pkg.badge && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-charcoal px-4 py-1 text-xs uppercase tracking-widest font-semibold">
                {pkg.badge}
              </span>
            )}
            <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-4">
              {pkg.desc}
            </span>
            <h3 className="text-4xl font-editorial text-charcoal mb-4">{pkg.name}</h3>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-light font-editorial text-charcoal">${pkg.price.toLocaleString()}</span>
              <span className="text-sm text-slate uppercase tracking-wide">from</span>
            </div>

            <ul className="space-y-4 mb-10 flex-grow">
              {pkg.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-charcoal/80">
                  <svg className="w-5 h-5 text-gold shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              to={`/contact?collection=${pkg.name.toLowerCase()}`}
              className="mt-auto block text-center border border-charcoal text-charcoal py-4 uppercase text-xs tracking-widest hover:bg-charcoal hover:text-ivory transition-all duration-300"
            >
              Reserve {pkg.name}
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        initial="hidden"
        whileInView="visible"
        variants={fadeInUp}
        viewport={{ once: true }}
        className="mt-20 text-center text-sm text-slate leading-relaxed max-w-2xl mx-auto"
      >
        All collections include a pre-wedding consultation to plan your timeline. We accept a limited number of weddings per year and dates are reserved on a first-contracted basis.
      </motion.p>
    </div>
  );
}
