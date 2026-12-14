import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { staggerContainer, fadeItem } from '../lib/animations';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Elopements', 'Traditional', 'Destination', 'Intimate'];

  const weddings = [
    {
      id: 'w1',
      title: 'The Golden Hour',
      couple: 'Sophia & Marcus',
      location: 'San Francisco, CA',
      category: 'Traditional',
      img: 'https://images.unsplash.com/photo-1541698444083-023c97d318b6?w=1600&q=85&auto=format&fit=crop',
      description: 'A celebrated garden wedding bathed in late afternoon light.',
    },
    {
      id: 'w2',
      title: 'Cobblestone Vows',
      couple: 'Elena & Julian',
      location: 'Brooklyn, NY',
      category: 'Elopement',
      img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=85&auto=format&fit=crop',
      description: 'An intimate city elopement under the Brooklyn Bridge.',
    },
    {
      id: 'w3',
      title: 'Coastal Whispers',
      couple: 'Clara & Alexander',
      location: 'Big Sur, CA',
      category: 'Destination',
      img: 'https://images.unsplash.com/photo-1546275074-3f8ccad97f79?w=1600&q=85&auto=format&fit=crop',
      description: 'Cliffs, sea air, and a ceremony at sunset.',
    },
    {
      id: 'w4',
      title: 'Library Love',
      couple: 'Maya & David',
      location: 'New York, NY',
      category: 'Intimate',
      img: 'https://images.unsplash.com/photo-1585286073359-bf32c5b809f9?w=1600&q=85&auto=format&fit=crop',
      description: 'A quiet celebration within a historic library.',
    },
    {
      id: 'w5',
      title: 'Vineyard Dreams',
      couple: 'Isabella & Rafael',
      location: 'Napa Valley, CA',
      category: 'Destination',
      img: 'https://images.unsplash.com/photo-1551370197-e1c7c88fb519?w=1600&q=85&auto=format&fit=crop',
      description: 'Rows of vines and golden hour portraits.',
    },
    {
      id: 'w6',
      title: 'City Hall Simplicity',
      couple: 'Jordan & Taylor',
      location: 'Los Angeles, CA',
      category: 'Elopement',
      img: 'https://images.unsplash.com/photo-1517336266174-3c1e9e0c24fb?w=1600&q=85&auto=format&fit=crop',
      description: 'Modern, minimal, and effortlessly chic.',
    },
  ];

  const visible = weddings.filter(w => filter === 'All' || w.category === filter);

  return (
    <div className="bg-ivory min-h-screen">
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <motion.div initial="hidden" animate="visible" className="space-y-2">
            <span className="editorial-label text-gold">Portfolio</span>
            <h1 className="text-5xl md:text-7xl font-editorial font-light italic text-charcoal mb-4">
              Weddings We've Been Lucky to Witness
            </h1>
            <p className="text-lg text-slate leading-relaxed max-w-2xl">
              Curated stories from coast to coast—each a testament to timeless devotion.
            </p>
          </motion.div>

          <div className="flex gap-4 overflow-x-auto md:overflow-visible pb-4 sm:pb-0">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 uppercase text-xs tracking-widest border border-current transition-all ${
                  filter === f
                    ? 'bg-charcoal text-ivory border-charcoal'
                    : 'bg-transparent text-charcoal/50 border-charcoal/30 hover:text-gold hover:border-gold/50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16"
        >
          {visible.map((wedding) => (
            <motion.div
              key={wedding.id}
              variants={fadeItem}
              initial="hidden"
              animate="visible"
              className="overflow-hidden cursor-pointer group"
            >
              <Link
                to={`/gallery/${wedding.id}`}
                className="block"
              >
                <div className="relative aspect-[4/5] mb-6">
                  <img
                    src={wedding.img}
                    alt={wedding.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div className="w-full">
                      <span className="text-xs uppercase tracking-widest text-gold/90 block mb-1">{wedding.category}</span>
                      <h3 className="text-3xl font-editorial text-white mb-1">{wedding.title}</h3>
                      <p className="text-xs text-charcoal/20 uppercase tracking-[0.2em]">{wedding.couple}</p>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-editorial text-charcoal mb-1">{wedding.couple}</h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate">{wedding.location}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
