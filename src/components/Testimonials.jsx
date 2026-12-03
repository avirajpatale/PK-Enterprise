import { Quote } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { testimonials } from '../data/testimonials.js';

export default function Testimonials() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-center text-copper">Customer Reviews</p>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-charcoal sm:text-[2.6rem]">
            What Our Clients Say
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col border border-line bg-white p-8 transition-all duration-300 hover:border-copper/50 hover:shadow-lift">
                <Quote size={30} strokeWidth={1.4} className="text-copper" />
                <blockquote className="mt-6 flex-1 text-[15px] leading-8 text-charcoal/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 border-t border-line pt-5">
                  <p className="font-display text-[15px] font-bold text-charcoal">
                    {t.name}
                  </p>
                  <p className="mt-1 text-xs font-medium tracking-wide text-subtle">
                    {t.context}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
