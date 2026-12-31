import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const PACKAGES = [
  {
    name: 'Initial Consultation',
    duration: 'One-time session',
    price: 'Consult for pricing',
    featured: false,
    description: 'A focused starting point to understand your goals, routine, and nutrition needs.',
    features: [
      'Detailed health and lifestyle assessment',
      'Goal and habit discussion',
      'Personalized nutrition recommendations',
      'Simple starting action plan',
    ],
  },
  {
    name: 'Transformation Plan',
    duration: 'Recommended 4-week journey',
    price: 'Popular choice',
    featured: true,
    description: 'Structured support to build practical habits and make steady, sustainable progress.',
    features: [
      'Personalized meal planning',
      'Weekly progress and review',
      'WhatsApp guidance and check-ins',
      'Plan adjustments as needed',
      'Ongoing habit-building support',
    ],
  },
  {
    name: 'Complete Wellness',
    duration: 'Ongoing lifestyle support',
    price: 'Custom plan',
    featured: false,
    description: 'A comprehensive plan for clients seeking consistent guidance and long-term results.',
    features: [
      'Complete nutrition and lifestyle assessment',
      'Customized meal and routine plan',
      'Regular one-to-one consultations',
      'Continuous progress monitoring',
      'Personalized support throughout',
    ],
  },
];

export default function PackagesPage() {
  return (
    <>
      <PageHero
        title="Nutrition Packages"
        image="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1800&q=85"
      />

      <section className="bg-blush py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-olive">
                Choose your support
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-berry sm:text-4xl">
                A plan for every wellness journey
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/70 sm:text-base">
                Packages are tailored around your goals, medical context, schedule, and food preferences.
                Contact us for the latest pricing and availability.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PACKAGES.map((item, index) => (
              <Reveal key={item.name} delay={index * 100}>
                <article
                  className={`relative flex h-full flex-col rounded-sm border p-7 sm:p-8 ${
                    item.featured
                      ? 'border-berry bg-berry text-blush shadow-[0_24px_60px_rgba(59,21,32,0.16)] lg:-translate-y-3'
                      : 'border-berry/10 bg-white text-ink shadow-[0_16px_40px_rgba(59,21,32,0.07)]'
                  }`}
                >
                  {item.featured && (
                    <span className="absolute right-5 top-5 rounded-full bg-petal px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-berry">
                      Most popular
                    </span>
                  )}
                  <p
                    className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                      item.featured ? 'text-petal' : 'text-olive'
                    }`}
                  >
                    {item.duration}
                  </p>
                  <h3
                    className={`mt-4 text-2xl font-semibold ${
                      item.featured ? 'text-white' : 'text-berry'
                    }`}
                  >
                    {item.name}
                  </h3>
                  <p
                    className={`mt-3 text-sm font-semibold ${
                      item.featured ? 'text-petal' : 'text-roseAccent'
                    }`}
                  >
                    {item.price}
                  </p>
                  <p
                    className={`mt-5 text-sm leading-relaxed ${
                      item.featured ? 'text-blush/75' : 'text-ink/70'
                    }`}
                  >
                    {item.description}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {item.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex gap-3 border-t pt-3 text-sm ${
                          item.featured
                            ? 'border-blush/15 text-blush/85'
                            : 'border-berry/10 text-ink/75'
                        }`}
                      >
                        <span className={item.featured ? 'text-petal' : 'text-olive'}>✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/contact"
                    className={`mt-7 inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                      item.featured
                        ? 'bg-petal text-berry hover:bg-white'
                        : 'bg-berryDark text-white hover:bg-berry'
                    }`}
                  >
                    Get package details
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-berryDark py-14 text-blush">
        <Reveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-petal">
                Not sure which package fits?
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
                Let’s find the right starting point together.
              </h2>
            </div>
            <a
              href="/contact"
              className="inline-flex shrink-0 bg-roseAccent px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-petal hover:text-berryDark"
            >
              Contact Nutrition with Care
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
