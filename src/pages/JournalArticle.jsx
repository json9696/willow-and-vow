import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp, fadeItem } from '../lib/animations';

const postData = {
  slug: 'golden-hour-sf',
  title: 'Golden Hour at the Palace of Fine Arts',
  date: 'June 14, 2025',
  cover: 'https://images.unsplash.com/photo-1541698444083-023c97d318b6?w=1600&q=85&auto=format&fit=crop',
  content: `
    <p className="text-lg text-slate leading-relaxed mb-6">
      I arrived at 4:30 PM, just as the light began to soften. The fog had lifted but the air still carried the cool breath of the bay. The Palace of Fine Arts stood in its classical glory, the columns catching the last of the golden hour.
    </p>

    <p className="text-lg text-slate leading-relaxed mb-6">
      The couple arrived quietly, their hands intertwined. They had chosen this location for its timeless elegance, and the light was exactly what they had envisioned. I directed them to stand where the columns cast long shadows across the steps, creating natural framing for their portraits.
    </p>

    <p className="text-lg text-slate leading-relaxed mb-6">
      As the sun dipped behind the hills, the light became liquid gold. I moved slowly, anticipating the moment when the light would catch the bride's veil and the groom's tuxedo in perfect balance. When they kissed, I captured it in a single frame that I knew would become their heirloom.
    </p>

    <p className="text-lg text-slate leading-relaxed mb-6">
      What makes a wedding photograph truly timeless isn't the grandeur of the setting or the perfection of the pose. It's the authenticity of the moment - the way the light catches a tear, the way a hand trembles as it reaches for another, the way a vow is spoken with quiet conviction.
    </p>
  `,
  images: [
    'https://images.unsplash.com/photo-1541698444083-023c97d318b6?w=1600&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551024505-801c3b59376c?w=1600&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518346754753-929114621422?w=1600&q=85&auto=format&fit=crop',
  ],
};

export default function JournalArticle() {
  const { slug } = useParams();

  const post = postData;
  const { id } = useParams();

  return (
    <div className="bg-ivory py-32 px-8 max-w-6xl mx-auto min-h-[calc(100vh-400px)]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeInUp}
        viewport={{ once: true }}
      >
        <span className="editorial-label text-gold">Journal</span>
        <h1 className="text-5xl md:text-8xl font-editorial font-light italic text-charcoal mb-8">
          {post.title}
        </h1>
        <p className="text-sm text-slate uppercase tracking-widest text-gold/60 mb-4">
          {post.date}
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={fadeInUp}
        className="max-w-6xl mx-auto mb-24"
      >
        <img
          src={post.cover}
          alt={post.title}
          className="w-full h-[600px] object-cover rounded-none mb-12"
        />
        <motion.div className="space-y-8">
          <p className="text-lg text-slate leading-relaxed mb-6">
            {post.content}
          </p>
        </motion.div>
      </motion.div>

      <div className="text-center mt-16">
        <Link to="/journal" className="btn-outline">
          Return to Journal
        </Link>
      </div>
    </div>
  );
}