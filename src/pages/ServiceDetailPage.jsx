import { ArrowRight, Check, Clock3, HeartHandshake, Leaf, Utensils } from 'lucide-react';
import { PROGRAMS } from '../data/nutritionData';
import Reveal from '../components/Reveal';

const APPROACH_ICONS = [Utensils, Leaf, HeartHandshake];

const SERVICE_CONTENT = {
  'weight-loss': {
    overviewTitle: 'Build sustainable weight-management habits',
    overview:
      'Work on balanced portions, satisfying meals, and routines that fit your day. The focus is on steady, sustainable changes rather than restrictive rules or quick fixes.',
    approachTitle: 'A balanced approach to weight goals',
    focus: [
      {
        title: 'Balanced meal structure',
        text: 'Explore meal combinations and portions that feel satisfying and practical for your schedule.',
      },
      {
        title: 'Flexible food choices',
        text: 'Build a routine around familiar foods and preferences instead of rigid meal rules.',
      },
      {
        title: 'Steady habit-building',
        text: 'Review routines and make manageable adjustments as your needs and progress change.',
      },
    ],
    conversation:
      'Discuss your weight goals, current routine, and the everyday changes that feel realistic for you.',
  },
  'weight-gain': {
    overviewTitle: 'Create a nourishing routine for weight-gain goals',
    overview:
      'Plan consistent meals and nourishing additions that work with your appetite, food preferences, and daily schedule. Guidance is personalized to your needs and adjusted as your routine develops.',
    approachTitle: 'Support for consistent, nourishing meals',
    focus: [
      {
        title: 'Consistent meal rhythm',
        text: 'Find practical ways to organize meals and snacks around your day.',
      },
      {
        title: 'Nourishing additions',
        text: 'Explore energy-rich food options using ingredients and meals that suit your preferences.',
      },
      {
        title: 'Routine check-ins',
        text: 'Review what is manageable and adapt your plan as your appetite or schedule changes.',
      },
    ],
    conversation:
      'Talk through your weight-gain goals, meal routine, appetite, and the kind of support that may suit you.',
  },
  'pcos-pmos': {
    overviewTitle: 'Build supportive routines alongside your care plan',
    overview:
      'Explore flexible meal and lifestyle habits that support everyday wellbeing alongside PCOS/PMOS care. Nutrition guidance can be shaped around your preferences and coordinated with recommendations from your healthcare professional.',
    approachTitle: 'Everyday nutrition support for PCOS/PMOS',
    focus: [
      {
        title: 'Flexible meal patterns',
        text: 'Develop a realistic eating routine that reflects your schedule and food preferences.',
      },
      {
        title: 'Practical food choices',
        text: 'Use familiar foods to make balanced meals easier to plan and maintain.',
      },
      {
        title: 'Care-team coordination',
        text: 'Keep nutrition guidance aligned with advice from your clinician and wider care team.',
      },
    ],
    conversation:
      'Share your goals and any nutrition guidance from your healthcare professional so your support can complement your care.',
  },
  'thyroid-nutrition': {
    overviewTitle: 'Make everyday nutrition feel more manageable',
    overview:
      'Build practical meal-planning and routine strategies around your preferences and clinician’s advice. Nutrition support is intended to complement thyroid care, not replace medical treatment or medication guidance.',
    approachTitle: 'Practical support alongside thyroid care',
    focus: [
      {
        title: 'Routine-friendly planning',
        text: 'Create meal ideas and planning habits that fit around your day-to-day schedule.',
      },
      {
        title: 'Personal food preferences',
        text: 'Shape balanced meals around familiar ingredients and choices you enjoy.',
      },
      {
        title: 'Clinician-aligned guidance',
        text: 'Keep your nutrition plan consistent with recommendations from your healthcare professional.',
      },
    ],
    conversation:
      'Discuss your food routine and goals, and bring any relevant recommendations from your clinician into the conversation.',
  },
  'diabetes-nutrition': {
    overviewTitle: 'Make everyday food choices easier to navigate',
    overview:
      'Work on meal structure and familiar food choices in a way that fits your lifestyle and your clinician’s diabetes-care plan. Guidance is individualized and does not replace medical advice or treatment.',
    approachTitle: 'Meal planning that fits your diabetes-care routine',
    focus: [
      {
        title: 'Structured meal planning',
        text: 'Organize everyday meals around your schedule and your care team’s recommendations.',
      },
      {
        title: 'Balanced familiar foods',
        text: 'Explore practical combinations using familiar ingredients and preferred meals.',
      },
      {
        title: 'Coordinated support',
        text: 'Keep nutrition planning connected to your clinician-led diabetes-care plan.',
      },
    ],
    conversation:
      'Share your current routine and clinician guidance so nutrition support can complement your diabetes-care plan.',
  },
  'healthy-lifestyle': {
    overviewTitle: 'Build balanced habits that fit your everyday life',
    overview:
      'Create a flexible approach to meals, planning, and daily routines that supports general wellbeing. Start with small, practical changes that feel realistic to continue.',
    approachTitle: 'Simple foundations for everyday wellbeing',
    focus: [
      {
        title: 'Balanced everyday meals',
        text: 'Explore nourishing meal ideas that work with familiar foods and your preferences.',
      },
      {
        title: 'Practical routines',
        text: 'Make meal planning and consistent habits easier to fit into your schedule.',
      },
      {
        title: 'Sustainable changes',
        text: 'Focus on manageable adjustments that can become part of your everyday routine.',
      },
    ],
    conversation:
      'Talk about the habits you want to build, your day-to-day schedule, and where you would like to start.',
  },
};

export default function ServiceDetailPage({ program }) {
  const serviceContent = SERVICE_CONTENT[program.slug];

  return (
    <>
      <section className="relative isolate flex min-h-[400px] items-center overflow-hidden text-blush sm:min-h-[460px]">
        <img
          src={program.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-berryDark/95 via-berryDark/80 to-berryDark/35" />
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
          <div className="hero-enter max-w-3xl">
            <a
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-petal transition-colors hover:text-white"
            >
              <span aria-hidden="true">&larr;</span> All services
            </a>
            <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.25em] text-petal">
              Personalized nutrition support · {program.number}
            </p>
            <h1 className="mt-3 font-serif text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
              {program.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-blush/85 sm:text-base">
              {program.overview}
            </p>
            <a
              href={`/contact?service=${program.slug}`}
              className="mt-8 inline-flex items-center gap-3 bg-roseAccent px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-petal hover:text-berryDark"
            >
              Book a consultation
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-berry/10 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-berry/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          {[
            ['01', 'Personalized to you'],
            ['02', 'Practical for daily life'],
            ['03', 'Focused on sustainable habits'],
          ].map(([number, label]) => (
            <div key={number} className="flex items-center gap-4 py-5 sm:justify-center sm:py-6">
              <span className="font-serif text-xl text-roseAccent">{number}</span>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-berry">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-blush px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-8 lg:gap-14">
          <aside className="sticky top-20 z-30 order-first md:top-28 md:order-last md:col-span-4 md:self-start">
            <nav
              aria-label="Explore services"
              className="border border-berry/10 bg-white/95 p-3 shadow-sm backdrop-blur sm:p-4 md:bg-white md:p-5 lg:p-6"
            >
              <div className="flex items-center justify-between px-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                  Explore services
                </p>
                <span className="text-[9px] font-medium uppercase tracking-[0.12em] text-ink/50 md:hidden">
                  Swipe to explore &rarr;
                </span>
              </div>
              <ul className="no-scrollbar mt-3 flex gap-2 overflow-x-auto md:mt-4 md:block md:divide-y md:divide-berry/10">
                {PROGRAMS.map((item) => {
                  const isCurrent = item.slug === program.slug;

                  return (
                    <li key={item.slug} className="shrink-0 md:shrink">
                      <a
                        href={`/services/${item.slug}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-2 text-[11px] transition-colors md:justify-between md:gap-3 md:rounded-none md:border-0 md:px-0 md:py-3 md:text-sm ${
                          isCurrent
                            ? 'border-berry/15 bg-blushDark font-semibold text-berry md:bg-transparent'
                            : 'border-berry/10 text-ink/70 hover:text-roseAccent'
                        }`}
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="hidden h-4 w-4 shrink-0 md:block" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-5 hidden bg-blushDark p-6 md:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                Ready to begin?
              </p>
              <h2 className="mt-3 font-serif text-xl font-semibold text-berry">
                Let’s talk about your goals.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                Ask about this service and the available support options.
              </p>
              <a
                href={`/contact?service=${program.slug}`}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-berry px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-berryDark"
              >
                Contact us <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </aside>

          <div className="order-last space-y-14 md:order-first md:col-span-8">
            <Reveal>
              <section id="overview" className="scroll-mt-28">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-olive">
                  {program.title} guidance
                </p>
                <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight text-berry sm:text-4xl">
                  {serviceContent.overviewTitle}
                </h2>
                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink/75 sm:text-base">
                  {serviceContent.overview}
                </p>
              </section>
            </Reveal>

            <section id="support" className="scroll-mt-28">
              <Reveal>
                <div className="mb-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-olive">
                    Your support
                  </p>
                  <h2 className="mt-3 font-serif text-2xl font-semibold text-berry sm:text-3xl">
                    What your plan can include
                  </h2>
                </div>
              </Reveal>
              <div className="grid gap-3 sm:grid-cols-2">
                {program.highlights.map((highlight, index) => (
                  <Reveal key={highlight} delay={index * 75}>
                    <div className="flex h-full gap-3 border border-berry/10 bg-white p-5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blushDark text-olive">
                        <Check className="h-4 w-4" />
                      </span>
                      <p className="text-sm leading-relaxed text-ink/75">{highlight}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            <section id="approach" className="scroll-mt-28">
              <Reveal>
                <div className="mb-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-olive">
                    Personalized approach
                  </p>
                  <h2 className="mt-3 font-serif text-2xl font-semibold text-berry sm:text-3xl">
                    {serviceContent.approachTitle}
                  </h2>
                </div>
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-3">
                {serviceContent.focus.map(({ title, text }, index) => {
                  const Icon = APPROACH_ICONS[index];

                  return (
                  <Reveal key={title} delay={index * 80}>
                    <article className="h-full border-t-2 border-roseAccent bg-white p-5">
                      <Icon className="h-5 w-5 text-olive" />
                      <h3 className="mt-4 text-sm font-semibold text-berry">{title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-ink/70">{text}</p>
                    </article>
                  </Reveal>
                  );
                })}
              </div>
            </section>

            <Reveal>
              <section className="bg-berryDark p-7 text-blush sm:p-9">
                <div className="flex items-start gap-4">
                  <Clock3 className="mt-1 h-5 w-5 shrink-0 text-petal" />
                  <div>
                    <h2 className="font-serif text-2xl font-semibold">
                      Start with a conversation
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blush/75">
                      {serviceContent.conversation}
                    </p>
                    <a
                      href={`/contact?service=${program.slug}`}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-petal hover:text-white"
                    >
                      Get in touch <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </section>
            </Reveal>
          </div>

        </div>
      </section>

      <section className="border-t border-berry/10 bg-white px-4 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-start gap-3 text-xs leading-relaxed text-ink/65 sm:text-sm">
          <span className="font-semibold text-olive">Note</span>
          <p>
            Nutrition guidance is educational and supportive; it does not diagnose, treat, or
            replace advice from a qualified healthcare professional. For medical conditions,
            medication, or treatment decisions, continue to consult your clinician.
          </p>
        </div>
      </section>
    </>
  );
}
