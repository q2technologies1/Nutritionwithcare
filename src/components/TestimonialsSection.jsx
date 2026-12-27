import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      'Meal planning feels more manageable with small, practical ideas that fit into my everyday routine.',
    name: 'Sample Client 01',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=85',
  },
  {
    quote:
      'I have a clearer idea of how to put together balanced meals without making food feel complicated.',
    name: 'Sample Client 02',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85',
  },
  {
    quote:
      'The suggestions feel flexible and realistic, so building better habits feels much more approachable.',
    name: 'Sample Client 03',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=85',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = TESTIMONIALS[activeIndex];

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="bg-blushDark py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-2xl" aria-live="polite">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-olive">
              Client Stories
            </p>
            <span className="rounded-full border border-olive/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-olive">
              Sample testimonial
            </span>
          </div>
          <span aria-hidden="true" className="mt-8 block text-6xl leading-none text-olive/70">
            “
          </span>
          <p className="mt-3 text-lg leading-relaxed text-ink sm:text-2xl">
            {activeTestimonial.quote}
          </p>
          <p className="mt-7 text-lg font-semibold text-berry">{activeTestimonial.name}</p>
          <p className="mt-1 text-sm text-ink/65">Placeholder review — replace before publishing</p>

          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {TESTIMONIALS.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${testimonial.name}`}
                  aria-pressed={activeIndex === index}
                  className={`h-12 w-12 overflow-hidden rounded-full border-2 transition-opacity ${
                    activeIndex === index
                      ? 'border-berry opacity-100'
                      : 'border-transparent opacity-50 hover:opacity-80'
                  }`}
                >
                  <img src={testimonial.image} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous testimonial"
                className="grid h-11 w-11 place-items-center border border-ink/20 text-ink transition-colors hover:bg-white"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next testimonial"
                className="grid h-11 w-11 place-items-center border border-ink/20 text-ink transition-colors hover:bg-white"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-sm bg-white">
          <img
            src={activeTestimonial.image}
            alt=""
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-opacity duration-300"
          />
        </div>
      </div>
    </section>
  );
}
