import { motion, useReducedMotion } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import { company } from '../data/company.js';

export default function WhatsAppFloat() {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={company.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with PK Enterprises on WhatsApp"
      title="Chat with us on WhatsApp"
      initial={reduce ? false : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.55)] sm:bottom-7 sm:right-7"
    >
      {!reduce && (
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20 [animation-duration:2.4s]"
        />
      )}
      <WhatsAppIcon size={28} className="relative" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-charcoal px-3.5 py-2 text-[12px] font-semibold text-white opacity-0 shadow-lift transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Chat with us on WhatsApp
      </span>
    </motion.a>
  );
}
