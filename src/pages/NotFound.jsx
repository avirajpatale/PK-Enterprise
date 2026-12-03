import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-charcoal pt-20">
      <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
        <p className="font-display text-7xl font-extrabold text-copper sm:text-8xl">404</p>
        <h1 className="mt-6 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-5 leading-8 text-white/60">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="group mt-10 inline-flex items-center gap-2.5 bg-copper px-8 py-4 text-[13px] font-bold tracking-[0.16em] text-white transition-colors hover:bg-copper-light"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          BACK TO HOME
        </Link>
      </div>
    </section>
  );
}
