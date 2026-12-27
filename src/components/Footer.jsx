import { NAV_LINKS } from '../data/nutritionData';

export default function Footer() {
  return (
    <footer className="bg-berryDark text-blush/80 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-serif text-2xl text-blush">
            Nutrition <span className="font-script text-petal text-2xl">With Care</span>
          </p>
          <p className="text-[10px] uppercase tracking-[0.28em] text-blush/55 mt-1">
            Your Health, Our Priority!
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.18em]">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-blush/55">
          &copy; {new Date().getFullYear()} Nutrition With Care. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
