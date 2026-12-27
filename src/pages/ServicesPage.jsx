import { PROGRAMS } from '../data/nutritionData';

export default function ServicesPage() {
  return (
    <>
      <section className="bg-berryDark py-16 text-blush sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-petal">
            Services
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
            Personalized guidance for your goals
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-blush/80 sm:text-base">
            Choose a focus area to learn more. Every plan is customized around your lifestyle,
            preferences, and the guidance of your healthcare professional where relevant.
          </p>
        </div>
      </section>

      <section className="bg-blush py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-12 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <article key={program.slug} className="group">
              <a href={`/services/${program.slug}`} className="block overflow-hidden bg-blushDark">
                <img
                  src={program.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[1.4/1] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
              <div className="border border-berry/10 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-olive">
                  Service {program.number}
                </p>
                <h2 className="mt-3 text-xl font-semibold text-berry">
                  <a href={`/services/${program.slug}`} className="hover:text-roseAccent">
                    {program.title}
                  </a>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{program.description}</p>
                <a
                  href={`/services/${program.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-berry hover:text-roseAccent"
                >
                  Learn More <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
