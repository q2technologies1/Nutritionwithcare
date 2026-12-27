export default function ServiceDetailPage({ program }) {
  return (
    <>
      <section className="bg-berryDark py-14 text-blush sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <a
            href="/services"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-petal hover:text-white"
          >
            &larr; All Services
          </a>
          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-petal">
                Personalized Nutrition Support
              </p>
              <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
                {program.title}
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-blush/80 sm:text-base">
                {program.overview}
              </p>
              <a
                href={`/contact?service=${program.slug}`}
                className="mt-8 inline-flex bg-roseAccent px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-berry"
              >
                Book a Consultation
              </a>
            </div>
            <div className="overflow-hidden rounded-sm bg-blush">
              <img
                src={program.image}
                alt=""
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              What to expect
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-berry">
              A plan made for real life
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/75">
              fitt_ora focuses on familiar foods, easy-to-follow planning, and sustainable habits.
              Your guidance is tailored to your preferences and daily routine.
            </p>
          </div>
          <ul className="space-y-4">
            {program.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                <span aria-hidden="true" className="font-semibold text-olive">
                  ✓
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-blushDark py-10">
        <div className="mx-auto max-w-7xl px-4 text-xs leading-relaxed text-ink/70 sm:px-8 sm:text-sm">
          Nutrition guidance is educational and supportive; it does not diagnose, treat, or replace
          advice from a qualified healthcare professional. For medical conditions, medication, or
          treatment decisions, continue to consult your clinician.
        </div>
      </section>
    </>
  );
}
