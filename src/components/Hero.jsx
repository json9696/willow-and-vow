import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const labelRef = useRef(null);
  const wordRefs = useRef([]);
  const subRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Ken Burns drift on the photo (scale over time, subtle horizontal drift)
      gsap.fromTo(
        imageRef.current,
        { scale: 1.15, xPercent: -2 },
        {
          scale: 1.02,
          xPercent: 2,
          duration: 14,
          ease: 'none',
          repeat: -1,
          yoyo: true,
        }
      );

      // Entrance timeline: label, per-word heading reveal, sub, CTA
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        labelRef.current,
        { opacity: 0, letterSpacing: '0.6em' },
        { opacity: 1, letterSpacing: '0.3em', duration: 1.1 }
      )
        .fromTo(
          wordRefs.current,
          { y: 120, opacity: 0, rotateX: -35 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1.3, stagger: 0.14 },
          '-=0.6'
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1 },
          '-=0.7'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 24, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.9 },
          '-=0.6'
        );

      if (!prefersReduced) {
        // Pinned parallax: hero image drifts slower, content fades/rises as you scroll away
        gsap.to(imageRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to(
          [labelRef.current, subRef.current, ctaRef.current],
          {
            y: -60,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        gsap.to(wordRefs.current, {
          yPercent: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-svh w-full overflow-hidden flex items-center justify-center"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={imageRef}
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=2000&q=85&auto=format&fit=crop"
          alt="Bride and groom in golden light"
          className="w-full h-full object-cover will-change-transform"
          style={{ transformPerspective: 1000 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/45 via-charcoal/15 to-charcoal/50" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto" style={{ perspective: 1200 }}>
        <span ref={labelRef} className="editorial-label text-gold block">
          Editorial Wedding Photography
        </span>

        <h1 className="text-white text-6xl md:text-8xl lg:text-[11rem] font-editorial font-light italic leading-[0.95] mb-8 tracking-tight overflow-visible">
          <span className="inline-block overflow-hidden pb-2 -mb-2 align-bottom">
            <span
              ref={(el) => { if (el) wordRefs.current[0] = el; }}
              className="inline-block will-change-transform"
            >
              Willow
            </span>
          </span>{' '}
          <span className="inline-block overflow-hidden pb-2 -mb-2 align-bottom">
            <span
              ref={(el) => { if (el) wordRefs.current[1] = el; }}
              className="inline-block will-change-transform"
            >
              &amp;
            </span>
          </span>{' '}
          <span className="inline-block overflow-hidden pb-2 -mb-2 align-bottom">
            <span
              ref={(el) => { if (el) wordRefs.current[2] = el; }}
              className="inline-block will-change-transform"
            >
              Vow
            </span>
          </span>
        </h1>

        <p
          ref={subRef}
          className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
        >
          Fine-art photography distinguished by cinematic light and honest
          emotion — an heirloom archive of your beginning.
        </p>

        <div ref={ctaRef}>
          <Link
            to="/portfolio"
            className="inline-block px-10 py-5 border border-white/80 text-white text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold hover:border-gold hover:text-charcoal transition-all duration-500"
          >
            Explore the Stories
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/70">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="block w-px h-10 bg-gradient-to-b from-gold to-transparent animate-pulse" />
      </div>
    </section>
  );
}
