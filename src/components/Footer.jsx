import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import { company } from '../data/company.js';
import { services } from '../data/services.js';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-deep text-white/70">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 sm:pb-10 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-12 lg:gap-12">
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-copper font-display text-lg font-extrabold text-white">
                PK
              </span>
              <span className="leading-tight">
                <span className="block font-display text-[15px] font-extrabold tracking-[0.14em] text-white">
                  PK ENTERPRISES
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.3em] text-copper-light">
                  GROUP · PUNE
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7">{company.tagline}</p>
            <div className="mt-7 flex gap-3">
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-copper hover:bg-copper hover:text-white"
              >
                <WhatsAppIcon size={18} />
              </a>
              <a
                href={company.phoneHref}
                aria-label="Call us"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-copper hover:bg-copper hover:text-white"
              >
                <Phone size={17} />
              </a>
              <a
                href={`mailto:${company.email}`}
                aria-label="Email us"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-copper hover:bg-copper hover:text-white"
              >
                <Mail size={17} />
              </a>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Find us on Google Maps"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-copper hover:bg-copper hover:text-white"
              >
                <MapPin size={17} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-[0.18em] text-white">
              COMPANY
            </h3>
            <ul className="mt-6 space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-copper-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.18em] text-white">
              SERVICES
            </h3>
            <ul className="mt-6 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services"
                    className="transition-colors hover:text-copper-light"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.18em] text-white">
              GET IN TOUCH
            </h3>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-copper" />
                <span>{company.address}</span>
              </li>
              <li>
                <a
                  href={company.phoneHref}
                  className="flex gap-3 transition-colors hover:text-copper-light"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-copper" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="flex gap-3 transition-colors hover:text-copper-light"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-copper" />
                  {company.email}
                </a>
              </li>
            </ul>
            <Link
              to="/contact"
              className="group mt-7 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-copper-light"
            >
              REQUEST A FREE QUOTE
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[13px] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p className="text-white/45">
            Drywall · Gypsum Ceilings · POP · Interiors — Pune, India
          </p>
        </div>
      </div>
    </footer>
  );
}
