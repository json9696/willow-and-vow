import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { fadeInUp, staggerContainer, fadeItem } from '../lib/animations';
import { Link } from 'react-router-dom';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <div className="bg-ivory overflow-x-hidden">
      {/* Cinematic Hero — high-res Unsplash (1600w source verified) */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        <motion.img
          style={{ y: parallaxY }}
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=2000&q=85&auto=format&fit=crop"
          alt="Bride and groom in golden light"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/30" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-center px-8"
        >
          <motion.span variants={fadeItem} className="editorial-label text-gold">
            Editorial Wedding Photography
          </motion.span>
          <motion.h1
            variants={fadeItem}
            className="text-white text-7xl md:text-9xl lg:text-[12rem] font-editorial font-light italic leading-none mb-8 tracking-tight"
          >
            Willow &amp; Vow
          </motion.h1>
          <motion.p
            variants={fadeItem}
            className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          >
            Fine-art photography distinguished by cinematic light and honest
            emotion—an heirloom archive of your beginning.\n          </motion.p>
          <motion.div variants={fadeItem}>
            <Link to="/portfolio" className="btn-gold">
              View the Stories
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Editorial Statement */}
      <section className="py-32 px-8 max-w-5xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          viewport={{ once: true, margin: '-100px' }}
        >
          <span className="editorial-label">Our Philosophy</span>
          <h2 className="text-5xl md:text-7xl font-editorial font-light italic text-charcoal mb-8">
            Capturing Love with an Editorial Eye
          </h2>
          <p className="text-lg text-slate leading-relaxed max-w-3xl mx-auto">
            True luxury is honesty. We approach weddings as artists and
            witnesses—quietly present, never intrusive—until the moments that
            matter reveal themselves. The result is not a set of poses, but a
            film strip of your day as it truly felt: the trembling breath before
            vows, the laughter between tears, the last light of the day falling on a new beginning.
          </p>
        </motion.div>
      </section>

      {/* Featured Stories — verified Unsplash IDs */}
      <section className="py-24 px-8g bg-beige">
        <div className="max-w-7xl mx-auto">
          <div className="section-header">
            <span className="editorial-label">Featured Weddings</span>
            <h2>Intimate Vows, Eternal Light</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {stories.map((story, i) => (
              <motion.div
                key={story.id}
                initial="hidden"
                whileInView="visible"
                variants={fadeItem}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="overflow-hidden aspect-[3/4] relative mb-6">
                  <img
                    src={story.img}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="text-3xl font-editorial text-center mb-2 text-charcoal">{story.title}</h3>
                <p className="text-xs uppercase tracking-[0.2em] text-slate text-center">{story.location}</p>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-center mt-20">
            <Link to="/portfolio" className="btn-outline">View Complete Portfolio</Link>
          </div>
        </div>
      </section>

      {/* Testimonial / Quote Section */}
      <section className="py-32 bg-charcoal text-ivory text-center px-8">
        <motion.blockquote
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <span className="editorial-label block text-gold mb-8">Client Love</span>
          <p className="text-3xl md:text-5xl font-editorial font-light italic leading-snug mb-8">
            "They didn't just photograph our wedding; they painted it. Every
            frame feels like a still from a film we'll watch for the rest of our lives."
          </p>
          <cite className="uppercase tracking-widest text-xs not-italic text-gold">
            — Sophia &amp; Marcus, San Francisco
          </cite>
        </motion.blockquote>
      </section>
    </div>
  );
}

const stories = [
  {
    id: 1,
    title: 'Sophia & Marcus',
    location: 'San Francisco, California',
    img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=85&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Elena & Julian',
    location: 'Brooklyn, New York',
    img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=85&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Clara & Alexander',
    location: 'Big Sur, California',
    img: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1200&q=85&auto=format&fit=crop',
  },
];
