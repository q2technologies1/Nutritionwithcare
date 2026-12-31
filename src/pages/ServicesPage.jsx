import { PROGRAMS } from '../data/nutritionData';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we offer"
        title="Personalized guidance for your goals"
        description="Choose a focus area to learn more. Every plan is customized around your lifestyle, preferences, and the guidance of your healthcare professional where relevant."
        image="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1800&q=85"
      />

      <section className="bg-blush py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-12 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {PROGRAMS.map((program, index) => (
            <Reveal key={program.slug} delay={(index % 3) * 100}>
            <article className="group h-full overflow-hidden rounded-sm border border-berry/10 bg-white shadow-[0_16px_40px_rgba(59,21,32,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(59,21,32,0.12)]">
              <a href={`/services/${program.slug}`} className="block overflow-hidden bg-blushDark">
                <img
                  src={program.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[1.4/1] w-full object-cover transition-transform duration-700 group-hover:scale-105"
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
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
