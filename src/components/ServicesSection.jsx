import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { services } from '../data/services.js';

export default function ServicesSection() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow text-copper">What We Do</p>
            <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-charcoal sm:text-[2.6rem]">
              Crafted Solutions for Modern Interiors
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 border-b-2 border-copper pb-1.5 text-[13px] font-bold tracking-[0.16em] text-charcoal transition-colors hover:text-copper"
            >
              ALL SERVICES
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <Link to="/services" className="group block">
                <div className="img-frame aspect-[4/3]">
                  <img
                    src={s.image}
                    alt={s.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/25" />
                  <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-1 items-center justify-center bg-white text-charcoal opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-copper">
                  {s.tagline}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-charcoal transition-colors group-hover:text-copper">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-subtle">{s.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
