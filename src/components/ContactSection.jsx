import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import Reveal from './Reveal.jsx';
import { company } from '../data/company.js';

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 lg:py-28">
      <div className="absolute inset-0">
        <img
          src="/images/hd/cta-bg.webp"
          alt=""
          className="h-full w-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/60" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-copper-light">Get Free Consultation</p>
            <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              Let's Build Something Exceptional.
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-white/65">
              Talk to our experts about your space. We offer free consultations
              and quick responses — don't hesitate to reach out.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={company.phoneHref}
                className="group inline-flex items-center justify-center gap-2.5 bg-copper px-8 py-4 text-[13px] font-bold tracking-[0.16em] text-white transition-colors hover:bg-copper-light"
              >
                <Phone size={16} />
                CALL {company.phone}
              </a>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 border border-white/30 px-8 py-4 text-[13px] font-bold tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <WhatsAppIcon size={17} />
                WHATSAPP US
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-5">
          <ul className="divide-y divide-white/10 border border-white/15 bg-white/5 backdrop-blur-sm">
            <li className="flex items-start gap-4 p-6">
              <Phone size={18} className="mt-1 shrink-0 text-copper-light" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                  Call Us Today
                </p>
                <a
                  href={company.phoneHref}
                  className="mt-1.5 block font-display text-lg font-bold text-white transition-colors hover:text-copper-light"
                >
                  {company.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4 p-6">
              <Mail size={18} className="mt-1 shrink-0 text-copper-light" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                  Email
                </p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-1.5 block font-display text-lg font-bold text-white transition-colors hover:text-copper-light"
                >
                  {company.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4 p-6">
              <MapPin size={18} className="mt-1 shrink-0 text-copper-light" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                  Office
                </p>
                <p className="mt-1.5 font-display text-lg font-bold leading-snug text-white">
                  {company.address}
                </p>
                <a
                  href={company.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-bold tracking-[0.14em] text-copper-light"
                >
                  OPEN IN GOOGLE MAPS <ArrowUpRight size={13} />
                </a>
              </div>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
