import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ eyebrow, title, image, crumb }) {
  const reduce = useReducedMotion();
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-charcoal pt-28">
      <div className="absolute inset-0">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow text-copper-light"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl"
        >
          {title}
        </motion.h1>
        <motion.nav
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          aria-label="Breadcrumb"
          className="mt-5 flex items-center gap-1.5 text-[13px] font-medium text-white/60"
        >
          <Link to="/" className="transition-colors hover:text-copper-light">
            Home
          </Link>
          <ChevronRight size={13} />
          <span className="text-white/85">{crumb}</span>
        </motion.nav>
      </div>
    </section>
  );
}
