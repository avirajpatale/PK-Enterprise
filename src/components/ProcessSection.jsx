import Reveal from './Reveal.jsx';

const steps = [
  {
    no: '01',
    title: 'Consultation',
    text: 'We understand your space, requirements and vision — and offer a free consultation with our experts.',
  },
  {
    no: '02',
    title: 'Planning',
    text: 'Design, materials and procurement are planned end-to-end with transparent pricing.',
  },
  {
    no: '03',
    title: 'Execution',
    text: 'Our dedicated team installs with precision — clean, fast and on schedule.',
  },
  {
    no: '04',
    title: 'Final Delivery',
    text: 'A flawless handover with finishing checks and dependable service after work.',
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-center text-copper">How We Work</p>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-charcoal sm:text-[2.6rem]">
            Our Work Process
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-line lg:block"
          />
          {steps.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.1} className="relative">
              <div className="flex h-14 w-14 items-center justify-center border-2 border-copper bg-mist font-display text-lg font-extrabold text-copper">
                {s.no}
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-charcoal">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-subtle">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
