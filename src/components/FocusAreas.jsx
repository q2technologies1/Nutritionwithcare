import { FOCUS_AREAS } from '../data/nutritionData';

export default function FocusAreas() {
  return (
    <section id="specialties" className="py-16 sm:py-24 bg-blushDark/70 border-b border-berry/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.25em] text-olive font-semibold">
            What We Support
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-berry">
            Nutrition Focus Areas
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {FOCUS_AREAS.map((item) => (
            <div key={item.title} className="group">
              <div className="aspect-[3/4] overflow-hidden bg-blush">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="mt-3 font-serif text-lg text-berry">{item.title}</p>
              <p className="text-xs text-ink/70">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
