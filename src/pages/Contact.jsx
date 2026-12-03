import { Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import { company } from '../data/company.js';

const cards = [
  {
    icon: Phone,
    label: 'Call Us Today',
    value: company.phone,
    href: company.phoneHref,
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: WhatsAppIcon,
    label: 'WhatsApp',
    value: 'Chat with our team',
    href: company.whatsapp,
  },
];

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk About Your Space"
        image="/images/hd/hero-contact.webp"
        crumb="Contact"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow text-copper">Get Free Consultation</p>
                <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-charcoal sm:text-4xl">
                  Let's Build Something Exceptional.
                </h2>
                <p className="mt-6 leading-8 text-subtle">
                  Get a free consultation from our experts. Our customer support
                  team is quick to respond — reach out by phone, WhatsApp or
                  email, or visit us at our Pune office.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <ul className="mt-10 space-y-4">
                  {cards.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target={c.href.startsWith('http') ? '_blank' : undefined}
                        rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="group flex items-center gap-5 border border-line p-5 transition-all hover:border-copper/60 hover:shadow-lift"
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-charcoal text-copper-light transition-colors group-hover:bg-copper group-hover:text-white">
                          <c.icon size={20} strokeWidth={1.8} />
                        </span>
                        <span>
                          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-subtle">
                            {c.label}
                          </span>
                          <span className="mt-1 block font-display text-[17px] font-bold text-charcoal">
                            {c.value}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="flex items-center gap-5 border border-line p-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-charcoal text-copper-light">
                      <MapPin size={20} strokeWidth={1.8} />
                    </span>
                    <span>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-subtle">
                        Office Address
                      </span>
                      <span className="mt-1 block font-display text-[17px] font-bold leading-snug text-charcoal">
                        {company.address}
                      </span>
                      <a
                        href={company.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-bold tracking-[0.12em] text-copper"
                      >
                        OPEN IN GOOGLE MAPS <ArrowUpRight size={13} />
                      </a>
                    </span>
                  </li>
                  <li className="flex items-center gap-5 border border-line p-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-charcoal text-copper-light">
                      <Clock size={20} strokeWidth={1.8} />
                    </span>
                    <span>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-subtle">
                        Support
                      </span>
                      <span className="mt-1 block font-display text-[17px] font-bold text-charcoal">
                        Quick response, free consultation
                      </span>
                    </span>
                  </li>
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.15} className="lg:col-span-7">
              <div className="h-full min-h-[420px] overflow-hidden border border-line">
                <iframe
                  title="PK Enterprises Group office location — Bhumkar Chowk, Pune"
                  src="https://www.google.com/maps?q=Bhumkar+Chowk,+Pune,+Maharashtra&output=embed"
                  className="h-full w-full"
                  style={{ border: 0, minHeight: '420px' }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
