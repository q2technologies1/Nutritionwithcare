import { Heart, Droplets, ClipboardList, Clock, Users, Check } from 'lucide-react';

const REASONS = [
  {
    icon: Heart,
    color: 'text-roseAccent',
    title: 'Compassionate Guidance',
    text: 'Zero guilt around food—just calm, supportive structure.',
  },
  {
    icon: Droplets,
    color: 'text-olive',
    title: 'Whole-Food Focus',
    text: 'Emphasis on seasonal produce, protein, and fiber.',
  },
  {
    icon: ClipboardList,
    color: 'text-roseAccent',
    title: 'Clear Weekly Plans',
    text: 'Easy-to-follow meal templates tailored to your week.',
  },
  {
    icon: Clock,
    color: 'text-olive',
    title: 'Flexible Timing',
    text: 'Meal suggestions designed for busy work or study days.',
  },
  {
    icon: Users,
    color: 'text-roseAccent',
    title: '1-on-1 Attention',
    text: 'Personal follow-ups to refine goals at your pace.',
  },
  {
    icon: Check,
    color: 'text-olive',
    title: 'Lasting Habits',
    text: 'Tools to stay consistent long after your plan ends.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-blush border-b border-berry/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] uppercase tracking-[0.25em] text-olive font-semibold">
            How We Work
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-berry">
            Why Nutrition With Care
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 text-center">
          {REASONS.map(({ icon: Icon, color, title, text }) => (
            <div key={title}>
              <div
                className={`w-12 h-12 mx-auto rounded-full bg-blushDark flex items-center justify-center mb-4 ${color}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl text-berry">{title}</h3>
              <p className="mt-2 text-xs sm:text-sm text-ink/75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
