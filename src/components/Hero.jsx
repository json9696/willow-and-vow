import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { fadeInUp, staggerContainer, fadeItem } from '../lib/animations';
import { Link } from 'react-router-dom';

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax & Darker Overlay for better contrast */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=2000&q=85&auto=format&fit=crop"
          alt="Luxury wedding portrait"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/60" /> {/* Darker overlay */}
      </motion.div>

      {/* Hero Content */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="relative z-10 text-center px-8"
      >
        <motion.span variants={fadeItem} className="editorial-label text-gold">
          Fine Art Wedding Photography
        </motion.span>
        <motion.h1
          variants={fadeItem}
          className="text-white text-6xl md:text-8xl lg:text-[10rem] font-editorial font-light italic leading-none mb-8 tracking-tight"
        >
          Willow &amp; Vow
        </motion.h1>
        <motion.p
          variants={fadeItem}
          className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
        >
          Fine-art photography distinguished by cinematic light and honest
          emotion—an heirloom archive of your beginning.
        </motion.p>
        <motion.div variants={fadeItem}>
          <Link to="/portfolio" className="btn-gold !text-white !border-white hover:!bg-gold hover:!border-gold hover:!text-charcoal">
            Explore the Stories
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
