import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_NUMBER,
} from '../data/nutritionData';

export default function Footer() {
  return (
    <footer className="bg-berryDark text-blush/80 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-serif text-2xl text-blush">
            fitt_ora
          </p>
          <p className="text-[10px] uppercase tracking-[0.28em] text-blush/55 mt-1">
            Transform Your Health Naturally
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 text-xs uppercase tracking-[0.18em] sm:items-start">
          <nav className="flex flex-wrap justify-center gap-5">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap justify-center gap-5 normal-case tracking-normal">
            <a href={`tel:${PHONE_NUMBER}`} className="hover:text-white transition-colors">
              {PHONE_DISPLAY}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        <p className="text-xs text-blush/55">
          &copy; {new Date().getFullYear()} fitt_ora. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
