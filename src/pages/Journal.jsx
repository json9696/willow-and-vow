import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, fadeItem } from '../lib/animations';

const posts = [
  {
    slug: 'golden-hour-sf',
    title: 'Golden Hour at the Palace of Fine Arts',
    excerpt: 'A late spring afternoon in San Francisco where the light lingered just long enough.',
    cover: 'https://images.unsplash.com/photo-1541698444083-023c97d318b6?w=1600&q=85&auto=format&fit=crop',
    category: 'San Francisco',
    date: 'June 14, 2025',
  },
  {
    slug: 'brooklyn-elopement',
    title: 'Cobblestones & Cobalt',
    excerpt: 'An understated Brooklyn elopement under the weight of steel and stone.',
    cover: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=85&auto=format&fit=crop',
    category: 'Elopement',
    date: 'May 22, 2025',
  },
  {
    slug: 'big-sur-cliffs',
    title: 'Whispers of Big Sur',
    excerpt: 'Pacific cliffs, coastal fog, and a vow spoken at sunset.',
    cover: 'https://images.unsplash.com/photo-1546275074-3f8ccad97f79?w=1600&q=85&auto=format&fit=crop',
    category: 'Destination',
    date: 'April 18, 2025',
  },
  {
    slug: 'library-union',
    title: 'Between the Stacks',
    excerpt: 'A quiet, reverent ceremony held among centuries of literature.',
    cover: 'https://images.unsplash.com/photo-1585286073359-bf32c5b809f9?w=1600&q=85&auto=format&fit=crop',
    category: 'Intimate',
    date: 'March 3, 2025',
  },
];

export default function Journal() {
  return (
    <div className="bg-ivory py-32 px-8 max-w-6xl mx-auto min-h-[calc(100vh-400px)]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeInUp}
        viewport={{ once: true }}
        className="text-center mb-24"
      >
        <span className="editorial-label text-gold">Journal</span>
        <h1 className="text-5xl md:text-8xl font-editorial font-light italic text-charcoal mb-4">
          The Editorial
        </h1>
        <p className="text-lg text-slate max-w-2xl mx-auto leading-relaxed">
          Notes from the field, reflections on light, and stories from couples
          who chose to mark their beginning with intention.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
      >
        {posts.map((post) => (
          <motion.div
            key={post.slug}
            variants={fadeItem}
            className="group overflow-hidden"
          >
            <Link to={`/journal/${post.slug}`} className="block">
              <div className="relative aspect-[4/3] mb-6">
                <img
                  src={post.cover}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <h3 className="text-2xl font-editorial text-white mb-1">{post.title}</h3>
                  <span className="text-xs uppercase tracking-[0.2em] text-charcoal/20">{post.category}</span>
                </div>
              </div>
              <div className="text-xs uppercase tracking-widest text-slate mb-2 block">{post.date}</div>
              <p className="text-lg font-editorial text-charcoal mb-4">{post.excerpt}</p>
              <span className="text-sm font-medium text-gold hover:text-gold-muted transition-colors">Read more →</span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
