export default function OliveFeatureBand() {
  return (
    <section className="py-16 sm:py-24 bg-olive text-blush">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&w=900&q=85"
            alt="Wholesome nutrition lifestyle"
            loading="lazy"
            className="w-full h-[340px] sm:h-[420px] object-cover"
          />
        </div>
        <div className="lg:col-span-6 lg:pl-8">
          <span className="font-script text-xl sm:text-2xl text-blush/90">Start Simple</span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl leading-tight">
            Small Daily Shifts Create Meaningful Change
          </h2>
          <p className="mt-4 text-sm sm:text-base text-blush/90 leading-relaxed">
            Whether you are just beginning to prioritize your meals or looking to fine-tune your
            energy, we guide you step-by-step with clarity and encouragement.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block bg-berryDark hover:bg-berry text-blush text-xs uppercase tracking-[0.2em] px-8 py-4 transition-colors"
          >
            Schedule a Call
          </a>
        </div>
      </div>
    </section>
  );
}
