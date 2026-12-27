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
        <div className="max-w-4xl">
          <p className="font-script text-2xl sm:text-3xl text-petal mb-3">
            Your Health, Our Priority!
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.1] tracking-tight">
            Nourish Your Body, <br className="hidden sm:block" />
            <span className="italic font-normal">Transform Your Life</span>
          </h1>
          <p className="mt-6 max-w-2xl text-sm sm:text-base text-blush/90 leading-relaxed">
            Thoughtful, sustainable nutrition plans built around real food, your daily routine, and
            long-term wellness—without extreme restrictions.
          </p>
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row">
            <a
              href="#programs"
              className="w-full bg-roseAccent hover:bg-berry text-white text-xs uppercase tracking-[0.2em] px-8 py-4 transition-colors sm:w-auto"
            >
              Explore Programs
            </a>
            <a
              href="#book"
              className="w-full border border-blush/60 hover:bg-blush hover:text-berryDark text-blush text-xs uppercase tracking-[0.2em] px-8 py-4 transition-colors sm:w-auto"
            >
              Book Your Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
