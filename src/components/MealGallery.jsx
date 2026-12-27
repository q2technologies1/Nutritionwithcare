import { useState } from 'react';
import { MEAL_GALLERY } from '../data/nutritionData';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'breakfast', label: 'Breakfast' },
  { key: 'bowls', label: 'Bowls' },
  { key: 'snacks', label: 'Snacks' },
];

export default function MealGallery({ onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const items =
    activeFilter === 'all'
      ? MEAL_GALLERY
      : MEAL_GALLERY.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-blush border-b border-berry/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-roseAccent font-semibold">
              Lookbook
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-berry">
              Wholesome Meal Inspiration
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.16em] border transition-colors ${
                    isActive
                      ? 'bg-berry text-white border-berry'
                      : 'border-berry/20 text-ink hover:border-berry'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item)}
              className="group cursor-pointer bg-white p-3 border border-berry/10"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="mt-3 font-serif text-lg text-berry">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
