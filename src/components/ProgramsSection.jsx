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
              Signature Programs
            </h2>
          </div>
          <p className="text-sm text-ink/75 max-w-md">
            Practical, home-friendly meal guidance designed to fit your culture, schedule, and
            preferences.
          </p>
        </div>

        <div className="divide-y divide-berry/10">
          {PROGRAMS.map((program) => (
            <div
              key={program.number}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center group"
            >
              <span className="font-serif italic text-2xl text-roseAccent md:col-span-1">
                {program.number}
              </span>
              <div className="md:col-span-3 overflow-hidden bg-blushDark aspect-[16/10]">
                <img
                  src={program.image}
                  alt={program.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="md:col-span-6">
                <h3 className="font-serif text-2xl text-berry">{program.title}</h3>
                <div
                  className={`w-12 h-[2px] my-2.5 ${
                    program.accent === 'olive' ? 'bg-olive' : 'bg-roseAccent'
                  }`}
                />
                <p className="text-sm text-ink/80 leading-relaxed">{program.description}</p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <button
                  onClick={() => onSelectProgram(program.title)}
                  className="text-xs uppercase tracking-[0.18em] text-berry hover:text-roseAccent border-b border-berry/30 pb-1 transition-colors"
                >
                  Inquire &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
