import { ArrowRight, ArrowRightCircle, Check, ClipboardList, HeartHandshake, Sprout } from 'lucide-react';
import { PROGRAMS } from '../data/nutritionData';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const APPROACH = [
  {
    icon: ClipboardList,
    title: 'Understand your needs',
    text: 'We begin with your goals, food preferences, schedule, and relevant health context.',
  },
  {
    icon: Sprout,
    title: 'Create a practical plan',
    text: 'Get flexible nutrition guidance with familiar foods and realistic steps for daily life.',
  },
  {
    icon: HeartHandshake,
    title: 'Support your progress',
    text: 'Review what is working and adjust your approach as your needs and routine change.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Nutrition services for your goals"
        image="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1800&q=85"
      />

      <section className="bg-white px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-olive">
                Personalized nutrition support
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-berry sm:text-4xl">
                Practical plans, built around real life
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/70 sm:text-base">
                Explore support for weight goals, PCOS/PMOS, thyroid, diabetes, and everyday
                wellbeing. Each plan is shaped around your preferences and routine, with an
                emphasis on sustainable habits rather than restrictive rules.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program, index) => (
              <Reveal key={program.slug} delay={(index % 3) * 90}>
                <article className="group flex h-full flex-col items-center px-4 pb-4 text-center">
                  <a
                    href={`/services/${program.slug}`}
                    className="service-image-shape block w-full max-w-[280px] overflow-hidden bg-blushDark transition-transform duration-500 group-hover:scale-[1.03]"
                    aria-label={`Learn about ${program.title}`}
                  >
                    <img
                      src={program.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[1.25/1] w-full object-cover"
                    />
                  </a>

                  <div className="flex flex-1 flex-col items-center">
                    <h3 className="mt-4 max-w-xs text-sm font-semibold uppercase leading-snug tracking-wide text-ink sm:text-base">
                      {program.title}
                    </h3>
                    <a
                      href={`/services/${program.slug}`}
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#79584d] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-berryDark"
                    >
                      Learn More
                      <ArrowRightCircle className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-berry/10 bg-white px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-olive">
                  How it works
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-berry sm:text-4xl">
                  A clear, supportive process
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-relaxed text-ink/70">
                Your plan starts with listening and develops with you—one achievable step at a time.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {APPROACH.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 100}>
                <article className="h-full border border-berry/10 bg-blush p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl text-petal">0{index + 1}</span>
                    <Icon className="h-5 w-5 text-olive" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-berry">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-berryDark px-4 py-14 text-blush sm:px-8 sm:py-16">
        <Reveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-petal">
                Ready to take the next step?
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
                Let’s find the right support for you.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-blush/75">
                Nutrition guidance complements, but does not replace, medical care. For medical
                conditions or treatment decisions, continue to consult your healthcare professional.
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 bg-roseAccent px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-petal hover:text-berryDark"
            >
              Book a consultation
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
