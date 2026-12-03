import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => (document.body.style.overflow = '');
  }, [open]);

  const dark = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        dark
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(32,42,53,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="PK Enterprises Group home">
          <span
            className={`flex h-10 w-10 items-center justify-center font-display text-lg font-extrabold tracking-tight transition-colors ${
              dark ? 'bg-charcoal text-white' : 'bg-white/10 text-white backdrop-blur-sm'
            }`}
          >
            PK
          </span>
          <span className="leading-tight">
            <span
              className={`block font-display text-[15px] font-extrabold tracking-[0.14em] transition-colors ${
                dark ? 'text-charcoal' : 'text-white'
              }`}
            >
              PK ENTERPRISES
            </span>
            <span
              className={`block text-[10px] font-semibold tracking-[0.3em] transition-colors ${
                dark ? 'text-copper' : 'text-copper-light'
              }`}
            >
              GROUP · PUNE
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `group relative py-2 text-[13px] font-semibold tracking-wide transition-colors ${
                    dark
                      ? isActive
                        ? 'text-charcoal'
                        : 'text-subtle hover:text-charcoal'
                      : isActive
                        ? 'text-white'
                        : 'text-white/70 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-[2px] bg-copper transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className={`group hidden items-center gap-2 px-5 py-2.5 text-[12px] font-bold tracking-[0.14em] transition-all sm:flex ${
              dark
                ? 'bg-charcoal text-white hover:bg-copper'
                : 'bg-copper text-white hover:bg-copper-light'
            }`}
          >
            GET A QUOTE
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className={`flex h-10 w-10 items-center justify-center transition-colors lg:hidden ${
              dark ? 'text-charcoal' : 'text-white'
            }`}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-white lg:hidden"
          >
            <ul className="space-y-1 px-6 pb-8 pt-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                >
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      `block border-b border-line py-3.5 font-display text-lg font-bold ${
                        isActive ? 'text-copper' : 'text-charcoal'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
              <li className="pt-5">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 bg-copper px-6 py-3.5 text-[13px] font-bold tracking-[0.14em] text-white"
                >
                  GET A FREE QUOTE <ArrowRight size={15} />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
