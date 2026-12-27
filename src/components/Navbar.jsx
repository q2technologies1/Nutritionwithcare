import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/nutritionData';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-berryDark text-blush text-[11px] uppercase tracking-[0.22em] py-2 text-center px-4">
        Your Health, Our Priority! &nbsp;•&nbsp; Personalized Nutrition &amp; Holistic Wellness
      </div>

      <header className="sticky top-0 z-40 bg-blush/95 backdrop-blur-md border-b border-berry/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Swap this wordmark with <img src="/logo.jpeg" alt="Nutrition With Care" className="h-12 w-12 rounded-full object-cover" /> if desired */}
          <a href="#top" className="flex flex-col leading-none select-none">
            <span className="font-serif text-xl sm:text-2xl font-semibold text-berry tracking-wide">
              Nutrition
            </span>
            <span className="font-script text-lg sm:text-xl text-roseAccent -mt-1 ml-1">
              With Care
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-ink/80">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-berry transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#book"
              className="hidden sm:inline-flex items-center justify-center bg-berry hover:bg-berryDark text-white text-[11px] uppercase tracking-[0.18em] px-5 py-2.5 transition-colors"
            >
              Book Consultation
            </a>
            <button
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 text-berry border border-berry/20"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden bg-blush border-t border-berry/10 px-6 py-5 space-y-4 text-xs uppercase tracking-[0.2em]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-1 hover:text-berry"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="inline-block bg-berry text-white px-5 py-2.5 mt-2"
            >
              Book Consultation
            </a>
          </div>
        )}
      </header>
    </>
  );
}
