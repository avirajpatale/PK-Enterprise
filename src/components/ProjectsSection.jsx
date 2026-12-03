import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { projects } from '../data/projects.js';

const spanClass = {
  wide: 'md:col-span-7 aspect-[16/10]',
  tall: 'md:col-span-5 aspect-[16/10] md:aspect-auto md:row-span-2',
  normal: 'md:col-span-4 aspect-[4/3]',
};

export default function ProjectsSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow text-copper">Our Portfolio</p>
            <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-charcoal sm:text-[2.6rem]">
              Featured Projects
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 border-b-2 border-copper pb-1.5 text-[13px] font-bold tracking-[0.16em] text-charcoal transition-colors hover:text-copper"
            >
              VIEW ALL PROJECTS
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-12">
          {projects.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 3) * 0.07}
              className={`group relative overflow-hidden ${spanClass[p.span] || spanClass.normal}`}
            >
              <Link to="/projects" className="block h-full w-full">
                <img
                  src={p.image}
                  alt={p.alt}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-copper-light">
                      {p.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/55">{p.location}</p>
                  </div>
                  <span className="mb-1 flex h-10 w-10 shrink-0 translate-y-2 items-center justify-center bg-copper text-white opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
