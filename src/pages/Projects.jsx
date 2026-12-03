import { MapPin } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { projects } from '../data/projects.js';

export default function Projects() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Projects We're Proud Of"
        image="/images/hd/hero-projects.webp"
        crumb="Projects"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 lg:space-y-24">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <Reveal className={`lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
                <div className="img-frame aspect-[16/10]">
                  <img
                    src={p.image}
                    alt={p.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </Reveal>
              <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`}>
                <Reveal>
                  <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-copper">
                    {p.category}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
                    {p.title}
                  </h2>
                  <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-subtle">
                    <MapPin size={14} className="text-copper" />
                    {p.location}
                  </p>
                  <p className="mt-5 leading-8 text-subtle">{p.description}</p>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
