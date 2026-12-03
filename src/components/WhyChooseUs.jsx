import { Timer, BadgeCheck, Layers, ShieldCheck, Wrench, Users } from 'lucide-react';
import Reveal from './Reveal.jsx';

const strengths = [
  {
    icon: Timer,
    title: 'Faster Construction',
    text: 'Efficient dry-construction methods and a dedicated team keep your project on schedule.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality Work',
    text: 'Top-grade materials and craftsmanship with no compromise on finish or detail.',
  },
  {
    icon: Layers,
    title: 'Flexibility',
    text: 'A wide range of services and products tailored to residential and commercial needs.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Company',
    text: 'A proven track record across Pune — from homes to large commercial developments.',
  },
  {
    icon: Wrench,
    title: 'Service After Work',
    text: 'Dedicated post-completion support long after handover is done.',
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    text: '50+ committed professionals who treat every space like their own.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-charcoal py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow text-copper-light">Our Strengths</p>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-[2.6rem]">
              Why Choose PK Enterprises?
            </h2>
            <p className="mt-6 leading-8 text-white/60">
              Professional drywall partition, gypsum false ceiling, POP and
              ceiling work — tailored to your needs and delivered with
              exceptional craftsmanship.
            </p>
          </Reveal>
        </div>
        <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:col-span-8">
          {strengths.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 2) * 0.08}
              className="group bg-charcoal p-8 transition-colors duration-300 hover:bg-charcoal-deep"
            >
              <s.icon
                size={26}
                strokeWidth={1.5}
                className="text-copper-light transition-transform duration-300 group-hover:-translate-y-1"
              />
              <h3 className="mt-5 font-display text-lg font-bold text-white">
                {s.title}
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-white/55">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
