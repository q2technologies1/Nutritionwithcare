import { useEffect, useState } from 'react';

const HERO_SLIDES = [
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1800&q=85',
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % HERO_SLIDES.length);
    }, 7000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[78vh] items-center justify-start overflow-hidden sm:min-h-[82vh]"
    >
      {HERO_SLIDES.map((image, index) => (
        <img
          key={image}
          src={image}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
            activeSlide === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-berryDark/90 via-berryDark/65 to-berryDark/15" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 text-left text-blush sm:px-8">
        <div className="hero-enter max-w-4xl">
          <p className="font-script text-2xl sm:text-3xl text-petal mb-3">
            Personalized Nutrition &amp; Lifestyle Guidance
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.1] tracking-tight">
            Transform Your Health <br className="hidden sm:block" />
            <span className="italic font-normal">Naturally</span>
          </h1>
          <p className="mt-6 max-w-2xl text-sm sm:text-base text-blush/90 leading-relaxed">
            No crash diets—just sustainable, nourishing food habits and personalized guidance shaped
            around your lifestyle.
          </p>
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row">
            <a
              href="/services"
              className="w-full bg-roseAccent hover:bg-berry text-white text-xs uppercase tracking-[0.2em] px-8 py-4 transition-colors sm:w-auto"
            >
              Explore Services
            </a>
            <a
              href="/contact"
              className="w-full border border-blush/60 hover:bg-blush hover:text-berryDark text-blush text-xs uppercase tracking-[0.2em] px-8 py-4 transition-colors sm:w-auto"
            >
              Book Your Consultation
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-3 divide-x divide-blush/25 border-t border-blush/25 pt-5">
            <div>
              <p className="text-2xl font-semibold text-white sm:text-3xl">4+</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-blush/70">Years experience</p>
            </div>
            <div className="pl-4 sm:pl-6">
              <p className="text-2xl font-semibold text-white sm:text-3xl">400+</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-blush/70">Clients supported</p>
            </div>
            <div className="pl-4 sm:pl-6">
              <p className="text-2xl font-semibold text-white sm:text-3xl">Certified</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-blush/70">Dietitian guidance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
