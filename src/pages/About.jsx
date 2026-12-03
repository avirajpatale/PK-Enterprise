import { Check } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { company } from '../data/company.js';

const values = [
  'End-to-end service — design, procurement and installation',
  'Drywalls, fire-rated products and ceilings',
  'Pan-India service capability',
  'Competitive pricing and quick delivery',
  'High-quality products and workmanship',
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About PK Enterprises"
        title="A Dry Construction Contractor Built on Craft"
        image="/images/gfalse8.webp"
        crumb="About Us"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="img-frame aspect-[4/3]">
              <img
                src="/images/dryw6.webp"
                alt="Glass and drywall partition office space completed by PK Enterprises"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-8 left-6 hidden bg-charcoal px-7 py-6 text-white sm:block">
              <p className="font-display text-3xl font-extrabold text-copper-light">50+</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                Team Professionals
              </p>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow text-copper">Who We Are</p>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-charcoal sm:text-4xl">
                Reshaping Spaces with Innovation & Operational Excellence
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 leading-8 text-subtle">
                PK Enterprises is a trendsetting and transformative dry
                construction contractor offering pan-India services. Founded by
                Mr. Ravikiran Suryawanshi and based in Pune, our team of
                consultants and specialists is on a mission to reshape the
                construction solutions ecosystem with innovation, vigor and
                operational excellence.
              </p>
              <p className="mt-4 leading-8 text-subtle">
                We are a group of 50+ professionals creating intriguing spaces
                for the upcoming generation — extraordinary social, corporate
                and residential spaces that work in convergence with the idea
                of the subject.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="mt-8 space-y-3.5">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-3 text-[15px] text-charcoal">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-copper/15 text-copper">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {v}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-copper">Leadership</p>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] text-charcoal sm:text-4xl">
              Led by Experience
            </h2>
            <p className="mt-6 leading-8 text-subtle">
              The company is led by founder and CEO Mr. Ravikiran Suryawanshi,
              who brings strong experience in the construction industry and a
              hands-on approach to every project — working to give real
              solutions to every client.
            </p>
          </Reveal>
          <div className="grid gap-px bg-line sm:grid-cols-3 lg:col-span-7">
            {company.stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.08}
                className="flex flex-col items-center justify-center bg-white px-6 py-12 text-center"
              >
                <p className="font-display text-4xl font-extrabold text-charcoal lg:text-5xl">
                  {s.value}
                </p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
