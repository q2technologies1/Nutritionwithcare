import FounderSection from '../components/FounderSection';
import WhyChooseUs from '../components/WhyChooseUs';

const HIGHLIGHTS = [
  { value: '4+', label: 'Years in nutrition & lifestyle management' },
  { value: '300+', label: 'Clients supported on their wellness journeys' },
  { value: 'Certified', label: 'Nutrition professionals' },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-berryDark py-16 text-blush sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-petal">
            About fitt_ora
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
            Nourish. Balance. Thrive.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-blush/80 sm:text-base">
            We make personalized nutrition and lifestyle guidance practical—with familiar foods,
            sustainable habits, and support shaped around everyday life.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-3 sm:px-8">
          {HIGHLIGHTS.map(({ value, label }) => (
            <div key={label} className="border-l-2 border-olive px-5 py-2">
              <p className="text-3xl font-semibold text-berry">{value}</p>
              <p className="mt-1 text-sm text-ink/70">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <FounderSection />
      <WhyChooseUs />

      <section className="bg-blushDark py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="text-2xl font-semibold text-berry">Ready to get started?</h2>
            <p className="mt-2 text-sm text-ink/75">
              Explore personalized support for your nutrition and lifestyle goals.
            </p>
          </div>
          <a
            href="/services"
            className="inline-flex bg-berryDark px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-berry"
          >
            View All Services
          </a>
        </div>
      </section>
    </>
  );
}
