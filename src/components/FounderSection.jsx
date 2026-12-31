export default function FounderSection() {
  return (
    <section id="founder" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-olive">
            About Me
          </span>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-berry sm:text-5xl">
            Meet Your Nutrition Guide
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-ink/80 sm:text-base">
            I believe good nutrition should fit the life you live. My approach is rooted in
            practical food choices, personal goals, and supportive guidance—not rigid rules or
            one-size-fits-all plans.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink/80 sm:text-base">
            At Nutrition with Care, we take things one step at a time, making room for the foods you enjoy and
            the routines that make healthy habits feel sustainable.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 bg-berryDark px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-berry"
          >
            Book an Appointment <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-sm bg-blushDark lg:ml-auto">
          <img
            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=85"
            alt="Demo portrait for the founder"
            loading="lazy"
            className="aspect-[4/5] max-h-[480px] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
