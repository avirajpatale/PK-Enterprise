import { Check, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import CtaBand from '../components/CtaBand.jsx';
import ProcessSection from '../components/ProcessSection.jsx';
import { services } from '../data/services.js';

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Dry Construction, Done Beautifully"
        image="/images/hd/hero-services.webp"
        crumb="Services"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 lg:space-y-28">
          {services.map((s, i) => (
            <div
              key={s.slug}
              id={s.slug}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal className={i % 2 ? 'lg:order-2' : ''}>
                <div className="img-frame aspect-[16/11]">
                  <img
                    src={s.image}
                    alt={s.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </Reveal>
              <div className={i % 2 ? 'lg:order-1' : ''}>
                <Reveal>
                  <p className="font-display text-5xl font-extrabold text-line">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <p className="eyebrow mt-2 text-copper">{s.tagline}</p>
                  <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-5 leading-8 text-subtle">{s.description}</p>
                  <ul className="mt-7 space-y-3">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[15px] text-charcoal">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-copper/15 text-copper">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="group mt-8 inline-flex items-center gap-2 border-b-2 border-copper pb-1 text-[13px] font-bold tracking-[0.16em] text-charcoal transition-colors hover:text-copper"
                  >
                    ENQUIRE ABOUT THIS SERVICE
                    <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProcessSection />
      <CtaBand />
    </>
  );
}
