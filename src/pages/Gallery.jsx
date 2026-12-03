import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, Expand } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { galleryCategories, galleryImages } from '../data/projects.js';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const reduce = useReducedMotion();

  const images =
    filter === 'all' ? galleryImages : galleryImages.filter((g) => g.cat === filter);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Our Work in Pictures"
        image="/images/hd/hero-gallery.webp"
        crumb="Gallery"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-wrap gap-3">
            {galleryCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={`px-5 py-2.5 text-[12px] font-bold tracking-[0.14em] transition-colors ${
                  filter === c.id
                    ? 'bg-charcoal text-white'
                    : 'border border-line text-subtle hover:border-charcoal hover:text-charcoal'
                }`}
              >
                {c.label.toUpperCase()}
              </button>
            ))}
          </Reveal>

          <motion.div layout className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {images.map((g) => (
                <motion.button
                  layout
                  key={g.src}
                  type="button"
                  onClick={() => setLightbox(g)}
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="group relative aspect-[4/3] overflow-hidden text-left"
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    className="h-full w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/40">
                    <span className="flex h-11 w-11 scale-75 items-center justify-center bg-white text-charcoal opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <Expand size={18} />
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal-deep/95 p-5"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white/10"
            >
              <X size={20} />
            </button>
            <motion.figure
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[80vh] w-full object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-white/60">
                {lightbox.alt}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBand />
    </>
  );
}
