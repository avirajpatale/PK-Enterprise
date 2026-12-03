import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { company } from '../data/company.js';

export default function CtaBand() {
  return (
    <section className="bg-charcoal py-16 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
        <Reveal>
          <p className="eyebrow text-copper-light">Get Free Consultation</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Let's Build Something Exceptional.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2.5 bg-copper px-8 py-4 text-[13px] font-bold tracking-[0.16em] text-white transition-colors hover:bg-copper-light"
            >
              GET A FREE QUOTE
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={company.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 border border-white/30 px-8 py-4 text-[13px] font-bold tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {company.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
