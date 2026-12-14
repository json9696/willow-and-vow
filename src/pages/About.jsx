import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, slideLeft, slideRight } from '../lib/animations';

export default function About() {
  return (
    <div className="bg-ivory py-32 px-8 max-w-6xl mx-auto min-h-[calc(100vh-400px)]">
      <motion.div
        initial="hidden"
        whileInView={fadeInUp.visible}
        viewport={{ once: true }}
      >
        <span className="editorial-label text-gold">The Studio</span>
        <h1 className="text-5xl md:text-8xl font-editorial font-light italic text-charcoal mb-8">
          Willow &amp; Vow
        </h1>
        <p className="text-lg text-slate leading-relaxed mb-12 max-w-2xl">
          Willow &amp; Vow is a fine-art wedding photography studio dedicated to
          documenting love with authenticity and editorial restraint. We believe
          the most memorable images are made in quiet moments—a held breath, a
          shared glance, the hush before a first kiss.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView={slideLeft.visible} viewport={{ once: true }} className="relative aspect-[4/5] mb-12 lg:mb-0">
            <img
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&q=85&auto=format&fit=crop"
              alt="Photographer portrait"
              className="w-full h-full object-cover shadow-2xl"
            />
          </motion.div>

          <div>
            <motion.div initial="hidden" whileInView={slideRight.visible} viewport={{ once: true }} className="space-y-8">
              <p className="text-lg text-charcoal leading-relaxed">
                Founded on the belief that weddings are lived, not staged, our
                approach is observational and timeless. We work exclusively in
                natural light, favoring the soft gold of late afternoon and the
                cinematic glow of early evening.
              </p>
              <p className="text-lg text-charcoal leading-relaxed">
                Based in San Francisco and available worldwide for destination
                weddings, we photograph a limited number of weddings each year
                to give each couple our full attention and creative devotion.
              </p>
              <div className="pt-8">
                <h4 className="text-xl font-editorial text-charcoal mb-4">Services</h4>
                <ul className="space-y-4 text-slate text-sm leading-relaxed">
                  <li>Full-day wedding coverage</li>
                  <li>Engagement &amp; portrait sessions</li>
                  <li>Editorial film photography</li>
                  <li>Destination weddings worldwide</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
