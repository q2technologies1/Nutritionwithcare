import FounderSection from '../components/FounderSection';
import WhyChooseUs from '../components/WhyChooseUs';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

const HIGHLIGHTS = [
  { value: '4+', label: 'Years in nutrition & lifestyle management' },
  { value: '400+', label: 'Clients transformed health, sustainably' },
  { value: 'Certified', label: 'Dietitian — personalized nutrition guidance' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Nutrition with Care"
        title="Nourish. Balance. Thrive."
        description="We make personalized nutrition and lifestyle guidance practical—with familiar foods, sustainable habits, and support shaped around everyday life."
        image="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1800&q=85"
      >
        <a
          href="/contact"
          className="mt-8 inline-flex bg-roseAccent px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-berry"
        >
          Start Your Journey
        </a>
      </PageHero>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-3 sm:px-8">
          {HIGHLIGHTS.map(({ value, label }, index) => (
            <Reveal key={label} delay={index * 100}>
              <div className="h-full border-l-2 border-olive px-5 py-2">
                <p className="text-3xl font-semibold text-berry">{value}</p>
                <p className="mt-1 text-sm text-ink/70">{label}</p>
              </div>
            </Reveal>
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
