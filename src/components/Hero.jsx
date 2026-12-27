export default function Hero() {
  return (
    <section id="top" className="relative min-h-[78vh] sm:min-h-[82vh] flex items-center justify-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1800&q=85"
        alt="Fresh colorful balanced nutrition bowl"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-berryDark/70 via-berryDark/55 to-berryDark/75" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 text-center text-blush">
        <p className="font-script text-2xl sm:text-3xl text-petal mb-3">
          Your Health, Our Priority!
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.1] tracking-tight">
          Nourish Your Body, <br className="hidden sm:block" />
          <span className="italic font-normal">Transform Your Life</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base text-blush/90 leading-relaxed">
          Thoughtful, sustainable nutrition plans built around real food, your daily routine, and
          long-term wellness—without extreme restrictions.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#programs"
            className="w-full sm:w-auto bg-roseAccent hover:bg-berry text-white text-xs uppercase tracking-[0.2em] px-8 py-4 transition-colors"
          >
            Explore Programs
          </a>
          <a
            href="#book"
            className="w-full sm:w-auto border border-blush/60 hover:bg-blush hover:text-berryDark text-blush text-xs uppercase tracking-[0.2em] px-8 py-4 transition-colors"
          >
            Book Your Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
