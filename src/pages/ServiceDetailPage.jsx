import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

export default function ServiceDetailPage({ program }) {
  return (
    <>
      <PageHero
        eyebrow="Personalized Nutrition Support"
        title={program.title}
        description={program.overview}
        image={program.image}
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="/services"
            className="inline-flex border border-blush/50 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-blush transition-colors hover:bg-blush hover:text-berryDark"
          >
            &larr; All Services
          </a>
          <a
            href={`/contact?service=${program.slug}`}
            className="inline-flex bg-roseAccent px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-berry"
          >
            Book a Consultation
          </a>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              What to expect
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-berry">
              A plan made for real life
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/75">
              Nutrition with Care focuses on familiar foods, easy-to-follow planning, and sustainable habits.
              Your guidance is tailored to your preferences and daily routine.
            </p>
          </div>
          </Reveal>
          <Reveal delay={100}>
          <ul className="space-y-3">
            {program.highlights.map((highlight, index) => (
              <li
                key={highlight}
                className="flex gap-3 border-b border-berry/10 py-3 text-sm leading-relaxed text-ink/80"
              >
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blushDark text-xs font-semibold text-olive">
                  {index + 1}
                </span>
                {highlight}
              </li>
            ))}
          </ul>
          </Reveal>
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
