import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const slides = [
  {
    src: '/images/hd/hero-1.webp',
    mobile: '/images/hd/hero-1m.webp',
    alt: 'Bright premium living room with arched steel windows and chandelier',
  },
  {
    src: '/images/hd/hero-2.webp',
    mobile: '/images/hd/hero-2m.webp',
    alt: 'Home office interior with deep green feature wall and gallery frames',
  },
  {
    src: '/images/hd/hero-3.webp',
    mobile: '/images/hd/hero-3m.webp',
    alt: 'Elegant white living room with modern chandelier and coffered ceiling',
  },
  {
    src: '/images/hd/hero-4.webp',
    mobile: '/images/hd/hero-4m.webp',
    alt: 'Warm living room with green accent wall and tan leather sofa',
  },
];

const SLIDE_MS = 5500;

export default function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setActive((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden bg-charcoal">
      <motion.div style={{ y: imgY }} className="absolute inset-0">
        {slides.map((s, i) => (
          <motion.div
            key={s.src}
            className="absolute inset-0"
            initial={false}
            animate={{
              opacity: i === active ? 1 : 0,
              scale: i === active && !reduce ? 1 : 1.04,
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden={i !== active}
          >
            <picture>
              <source media="(max-width: 640px)" srcSet={s.mobile} />
              <img
                src={s.src}
                alt={i === active ? s.alt : ''}
                className="h-[115%] w-full object-cover"
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'auto'}
              />
            </picture>
          </motion.div>
        ))}
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-charcoal/15 md:bg-gradient-to-r md:from-charcoal/90 md:via-charcoal/60 md:to-charcoal/25" />
      <div className="absolute inset-0 hidden bg-gradient-to-t from-charcoal/75 via-transparent to-charcoal/25 md:block" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-28 pt-36 sm:px-8">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="eyebrow text-copper-light"
        >
          Drywall · Gypsum Ceilings · Interiors — Pune
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-4xl font-display text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.4rem]"
        >
          Building Better Spaces.
          <span className="block text-copper-light">Delivering Excellence.</span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45 }}
          className="mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg"
        >
          Professional drywall, gypsum, false ceiling and interior solutions
          designed to transform modern spaces.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.6 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-2.5 bg-copper px-8 py-4 text-[13px] font-bold tracking-[0.16em] text-white transition-colors hover:bg-copper-light"
          >
            GET A FREE QUOTE
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/projects"
            className="group inline-flex items-center justify-center gap-2.5 border border-white/35 px-8 py-4 text-[13px] font-bold tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/10"
          >
            EXPLORE OUR PROJECTS
          </Link>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-14 flex items-center gap-2.5"
          role="tablist"
          aria-label="Hero slides"
        >
          {slides.map((s, i) => (
            <button
              key={s.src}
              role="tab"
              aria-selected={i === active}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setActive(i)}
              className="group py-1"
            >
              <span
                className={`block h-[3px] rounded-full transition-all duration-500 ${
                  i === active ? 'w-10 bg-copper' : 'w-5 bg-white/35 group-hover:bg-white/60'
                }`}
              />
            </button>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 transition-colors hover:text-white sm:flex"
      >
        <span className="text-[10px] font-semibold tracking-[0.3em]">SCROLL</span>
        <motion.span
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
