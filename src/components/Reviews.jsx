import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { REVIEWS, CLINIC } from '../data/clinicData';

export default function Reviews() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setCurrent((c) => (c + 1) % REVIEWS.length);

  // Show 3 at a time on desktop
  const getVisible = () => {
    const items = [];
    for (let i = 0; i < 3; i++) {
      items.push(REVIEWS[(current + i) % REVIEWS.length]);
    }
    return items;
  };

  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-slate-50 to-blue-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-yellow-100 text-yellow-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Patient Reviews
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 mb-3">
            What Our Patients <span className="gradient-text">Say About Us</span>
          </h2>
          {/* Rating bar */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={22} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-black text-slate-900">5.0</span>
            <span className="text-slate-500 text-sm">(12 Google Reviews)</span>
          </div>
        </motion.div>

        {/* Desktop: 3-card grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 mb-8">
          {getVisible().map((review, i) => (
            <motion.div
              key={`${current}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="bg-white rounded-2xl p-6 shadow-md border border-blue-50 card-hover"
            >
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-5 italic">"{review.text}"</p>
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {review.avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{review.name}</p>
                  <p className="text-slate-400 text-xs">{review.date}</p>
                </div>
                <div className="ml-auto">
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">✓ Verified</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: single card */}
        <div className="md:hidden mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl p-6 shadow-md border border-blue-50"
            >
              <div className="flex gap-1 mb-3">
                {[...Array(REVIEWS[current].rating)].map((_, j) => (
                  <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-5 italic">"{REVIEWS[current].text}"</p>
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-sm font-bold">
                  {REVIEWS[current].avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{REVIEWS[current].name}</p>
                  <p className="text-slate-400 text-xs">{REVIEWS[current].date}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous review"
            className="w-11 h-11 rounded-full border-2 border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all flex items-center justify-center"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? 'bg-blue-600 w-6' : 'bg-blue-200'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next review"
            className="w-11 h-11 rounded-full border-2 border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all flex items-center justify-center"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Google link */}
        <div className="text-center mt-8">
          <a
            href={`https://www.google.com/search?q=${encodeURIComponent(CLINIC.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-semibold underline underline-offset-2"
          >
            View all reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
