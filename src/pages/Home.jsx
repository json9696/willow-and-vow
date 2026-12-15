import React, { useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gsap-reveal').forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: node, start: 'top 82%', once: true },
          }
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-ivory overflow-x-hidden" ref={sectionRef}>
      <Hero />

      {/* Editorial Statement */}
      <section className="py-28 md:py-36 px-6 max-w-5xl mx-auto text-center gsap-reveal">
        <div>
          <span className="editorial-label">Our Philosophy</span>
          <h2 className="text-4xl md:text-6xl font-editorial font-light italic text-charcoal mb-8 text-balance">
            Capturing Love with an Editorial Eye
          </h2>
          <p className="text-lg text-slate leading-relaxed max-w-2xl mx-auto [text-wrap:pretty]">
            True luxury is honesty. We approach weddings as artists and
            witnesses—quietly present, never intrusive—until the moments that
            matter reveal themselves. The result is not a set of poses, but a
            film strip of your day as it truly felt: the trembling breath before
            vows, the laughter between tears, the last light of the day falling on a new beginning.
          </p>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="py-24 px-8 bg-beige gsap-reveal">
        <div className="max-w-7xl mx-auto">
          <div className="section-header">
            <span className="editorial-label">Featured Weddings</span>
            <h2>Intimate Vows, Eternal Light</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {stories.map((story) => (
              <Link
                key={story.id}
                to={`/gallery/${story.hrefId}`}
                className="group block"
              >
                <div className="overflow-hidden aspect-[3/4] relative mb-6">
                  <img
                    src={story.img}
                    alt={story.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="text-3xl font-editorial text-center mb-2 text-charcoal">{story.title}</h3>
                <p className="text-xs uppercase tracking-[0.2em] text-slate text-center">{story.location}</p>
              </Link>
            ))}
          </div>
          <div className="flex justify-center mt-20">
            <Link to="/portfolio" className="btn-outline">View Complete Portfolio</Link>
          </div>
        </div>
      </section>

      {/* Testimonial / Quote Section */}
      <section className="py-28 md:py-36 bg-charcoal text-ivory text-center px-6 gsap-reveal">
        <blockquote className="max-w-4xl mx-auto">
          <span className="editorial-label block text-gold mb-8">Client Love</span>
          <p className="text-3xl md:text-4xl font-editorial font-light italic leading-snug mb-8 [text-wrap:balance]">
            "They didn't just photograph our wedding; they painted it. Every
            frame feels like a still from a film we'll watch for the rest of our lives."
          </p>
          <cite className="uppercase tracking-widest text-xs not-italic text-gold">
            — Sophia &amp; Marcus, San Francisco
          </cite>
        </blockquote>
      </section>
    </div>
  );
}

const stories = [
  {
    id: 1,
    hrefId: 'w1',
    title: 'Sophia & Marcus',
    location: 'San Francisco, California',
    img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=85&auto=format&fit=crop',
  },
  {
    id: 2,
    hrefId: 'w2',
    title: 'Elena & Julian',
    location: 'Brooklyn, New York',
    img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=85&auto=format&fit=crop',
  },
  {
    id: 3,
    hrefId: 'w3',
    title: 'Clara & Alexander',
    location: 'Big Sur, California',
    img: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1200&q=85&auto=format&fit=crop',
  },
];
