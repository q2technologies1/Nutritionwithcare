import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  WHATSAPP_NUMBER,
  PROGRAMS,
} from '../data/nutritionData';
import { Instagram, Phone, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-berryDark text-blush/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-blush/15 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-2xl text-blush">
              Nutrition with Care
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-petal">
              Transform Your Health Naturally
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-blush/70">
              Personalized nutrition and lifestyle guidance with familiar foods,
              sustainable habits, and support shaped around everyday life.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-petal hover:text-white"
            >
              <Instagram className="h-4 w-4" />
              {INSTAGRAM_HANDLE}
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
              Explore
            </h3>
            <nav className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-blush/70 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
              Our Services
            </h3>
            <nav className="mt-5 flex flex-col gap-3">
              {PROGRAMS.map((program) => (
                <a
                  key={program.slug}
                  href={`/services/${program.slug}`}
                  className="text-sm text-blush/70 hover:text-white"
                >
                  {program.title}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
              Get in Touch
            </h3>
            <div className="mt-5 space-y-4 text-sm">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-3 text-blush/70 hover:text-white"
              >
                <Phone className="h-4 w-4 text-petal" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Nutrition with Care! I would like personalized guidance.')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-blush/70 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-petal" />
                DM for Personalized Guidance
              </a>
            </div>
            <a
              href="/contact"
              className="mt-6 inline-flex border border-petal/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-petal transition-colors hover:bg-petal hover:text-berryDark"
            >
              Book a Consultation
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
          <p className="font-script text-xl text-petal">
            Take the first step towards a healthier you
          </p>
          <p className="text-xs text-blush/55">
            &copy; {new Date().getFullYear()} Nutrition with Care. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
