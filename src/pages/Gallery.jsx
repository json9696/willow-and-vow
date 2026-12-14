import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp } from '../lib/animations';

export default function Gallery() {
  const { id } = useParams();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryData = {
    w1: {
      title: 'The Golden Hour',
      couple: 'Sophia & Marcus',
      location: 'San Francisco, CA',
      description: 'A celebration of light within the golden glow of late afternoon.',
      images: [
        'https://images.unsplash.com/photo-1541698444083-023c97d318b6?w=1600&q=85&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1600&q=85&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=85&auto=format&fit=crop',
      ],
    },
    w2: {
      title: 'Cobblestone Vows',
      couple: 'Elena & Julian',
      location: 'Brooklyn, NY',
      description: 'Intimate city elopement set against the Brooklyn Bridge skyline.',
      images: [
        'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=85&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1531956531700-dc0ee0f1f9a8?w=1600&q=85&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&q=85&auto=format&fit=crop',
      ],
    },
  };

  const gallery = galleryData[id] || galleryData.w1;

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = () =>
    setLightboxIndex((prev) => (prev + 1) % gallery.images.length);
  const prevImage = () =>
    setLightboxIndex(
      (prev) => (prev - 1 + gallery.images.length) % gallery.images.length
    );

  return (
    <div className="bg-ivory min-h-screen pt-32">
      <section className="max-w-6xl mx-auto px-8 mb-16">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
          <span className="editorial-label">Gallery</span>
          <h1 className="text-5xl md:text-8xl font-editorial font-light italic text-charcoal mb-4">
            {gallery.title}
          </h1>
          <p className="text-lg text-slate leading-relaxed max-w-2xl mb-4">
            {gallery.description}
          </p>
          <div className="flex gap-6 text-xs uppercase tracking-widest text-gold font-semibold">
            <span>{gallery.couple}</span>
            <span>•</span>
            <span>{gallery.location}</span>
          </div>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-8grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="overflow-hidden cursor-pointer group aspect-[4/3]"
              onClick={() => openLightbox(idx)}
            >
              <img
                src={img}
                alt={`Gallery photo ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {lightboxIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-6"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-ivory bg-white/10 rounded-full p-3 hover:bg-gold/20 transition-all"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <button
            onClick={prevImage}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-ivory bg-white/10 rounded-full p-3 hover:bg-gold/20 transition-all"
            aria-label="Previous"
          >
            ←
          </button>
          <img
            src={gallery.images[lightboxIndex]}
            alt={`Fullscreen ${lightboxIndex + 1}`}
            className="max-h-[80vh] max-w-full object-contain"
          />
          <button
            onClick={nextImage}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-ivory bg-white/10 rounded-full p-3 hover:bg-gold/20 transition-all"
            aria-label="Next"
          >
            →
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ivory/70 text-sm tracking-widest uppercase">
            {lightboxIndex + 1} / {gallery.images.length}
          </div>
        </motion.div>
      )}

      <section className="py-24 text-center">
        <Link to="/contact" className="btn-outline">
          Begin Your Story
        </Link>
      </section>
    </div>
  );
}
