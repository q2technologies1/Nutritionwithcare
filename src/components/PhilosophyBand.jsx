export default function PhilosophyBand() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-berryDark text-blush">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?auto=format&fit=crop&w=800&q=80"
              alt="Fresh seasonal ingredients"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-petal">
            Real Food • Real Routines
          </p>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <span className="font-script text-xl sm:text-2xl text-petal">Our Philosophy</span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl leading-tight">
            Healthy Eating Should Feel Like Self-Care, Never Punishment.
          </h2>
          <p className="mt-5 text-sm sm:text-base text-blush/80 leading-relaxed max-w-2xl">
            At Nutrition With Care, we focus on gentle, realistic changes that respect your taste
            buds and your calendar. Instead of rigid crash diets, we help you build balanced habits
            that last well beyond the first few weeks.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-blush/15">
            <div>
              <p className="font-serif italic text-xl text-petal">Personalized</p>
              <p className="mt-1 text-xs text-blush/70">
                Built around your routine and food preferences.
              </p>
            </div>
            <div>
              <p className="font-serif italic text-xl text-petal">Practical</p>
              <p className="mt-1 text-xs text-blush/70">
                Everyday kitchen ingredients with simple prep.
              </p>
            </div>
            <div>
              <p className="font-serif italic text-xl text-petal">Supportive</p>
              <p className="mt-1 text-xs text-blush/70">
                Ongoing check-ins to adjust as life shifts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
