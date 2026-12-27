import { PROGRAMS } from '../data/nutritionData';

export default function ProgramsSection({ onSelectProgram }) {
  return (
    <section id="programs" className="py-16 sm:py-24 bg-blush border-b border-berry/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-berry/15">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-olive font-semibold">
              Tailored Plans
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-berry">
              Nutrition &amp; Lifestyle Services
            </h2>
          </div>
          <p className="text-sm text-ink/75 max-w-md">
            Personalized guidance for weight management, PCOS/PMOS, thyroid, diabetes, and everyday
            wellness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-10">
          {PROGRAMS.map((program) => (
            <article
              key={program.number}
              className="group"
            >
              <div className="overflow-hidden rounded-sm bg-blushDark aspect-[1.4/1]">
                <img
                  src={program.image}
                  alt={program.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="relative mx-4 -mt-12 min-h-[17rem] rounded-sm border border-berry/10 bg-white px-6 py-7 text-center shadow-lg shadow-ink/5 sm:px-8">
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                    program.accent === 'olive' ? 'text-olive' : 'text-roseAccent'
                  }`}
                >
                  {program.number} <span className="mx-1.5 text-ink/40">•</span> Nutrition Program
                </p>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-berry">
                  {program.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  {program.description}
                </p>
                <button
                  onClick={() => onSelectProgram(program.title)}
                  className="mt-6 inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-berryDark px-7 text-sm font-semibold text-white transition-colors hover:bg-berry"
                >
                  Book Now <span aria-hidden="true">&rarr;</span>
                </button>
                <a
                  href={`/services/${program.slug}`}
                  className="mt-4 block text-xs font-semibold uppercase tracking-[0.16em] text-berry underline decoration-berry/30 underline-offset-4 hover:text-roseAccent"
                >
                  View Service Details
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
