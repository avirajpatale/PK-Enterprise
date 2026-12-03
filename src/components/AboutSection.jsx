import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { company } from '../data/company.js';

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="img-frame aspect-[4/5] max-h-[560px] w-full">
            <img
              src="/images/hd/about-main.webp"
              alt="Warm premium lounge interior with tall windows designed by PK Enterprises"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-52 border-[10px] border-white shadow-lift sm:block lg:-right-8 lg:w-64">
            <img
              src="/images/hd/about-alt.webp"
              alt="Reading corner with styled shelving and warm tones"
              className="aspect-square w-full object-cover"
              loading="lazy"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -top-4 left-0 -z-10 hidden h-40 w-40 border-2 border-copper/40 sm:block md:-left-4 lg:-left-8 lg:-top-8"
          />
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow text-copper">About Our Company</p>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-charcoal sm:text-[2.6rem]">
              Creating Spaces That Inspire.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 leading-8 text-subtle">
              {company.legalName} is a trendsetting dry construction contractor
              founded by <strong className="font-semibold text-charcoal">Mr. Ravikiran
              Suryawanshi</strong> and based in Pune. We pride ourselves on
              problem-solving through innovative, simplified construction
              practices.
            </p>
            <p className="mt-4 leading-8 text-subtle">
              We provide end-to-end services — from design and procurement to
              installation — across our full product portfolio, including
              drywalls, fire-rated products and ceilings. A team of 50+
              professionals, we build extraordinary corporate, residential and
              social spaces at any scale.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {company.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-extrabold text-charcoal sm:text-4xl">
                    {s.value}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.26}>
            <Link
              to="/about"
              className="group mt-10 inline-flex items-center gap-2.5 bg-charcoal px-8 py-4 text-[13px] font-bold tracking-[0.16em] text-white transition-colors hover:bg-copper"
            >
              DISCOVER MORE
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
