import { useEffect, useState } from 'react';
import { PROGRAMS, WHATSAPP_NUMBER } from '../data/nutritionData';

export default function BookingSection({ selectedProgram, onWhatsApp }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: PROGRAMS[0].title,
    date: '',
    notes: '',
  });
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (selectedProgram) {
      setForm((prev) => ({ ...prev, service: selectedProgram }));
    }
  }, [selectedProgram]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback(
      `Thank you, ${form.name.trim()}! Your request for "${form.service}" has been recorded.`
    );

    if (WHATSAPP_NUMBER) {
      const msg = `Hi Nutrition with Care!\nName: ${form.name.trim()}\nPhone: ${form.phone.trim()}\nService: ${form.service}\nPreferred Date: ${form.date || 'Flexible'}\nNotes: ${form.notes.trim() || 'None'}`;
      onWhatsApp(msg);
    }

    setForm({
      name: '',
      phone: '',
      service: PROGRAMS[0].title,
      date: '',
      notes: '',
    });
  };

  return (
    <section id="book" className="py-16 sm:py-24 bg-blushDark/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-berry/15 shadow-sm overflow-hidden">
          <div className="lg:col-span-5 bg-berry text-blush p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="font-script text-3xl text-petal">Let’s Connect</span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl leading-snug">
                Transform Your Health Naturally
              </h2>
              <p className="mt-4 text-sm text-blush/80 leading-relaxed">
                Share your goals and preferred time. Our team will reach out to discuss personalized
                nutrition and lifestyle guidance.
              </p>
            </div>
            <div className="mt-10 pt-6 border-t border-blush/20 text-xs uppercase tracking-[0.18em] text-petal">
              Nutrition with Care &nbsp;•&nbsp; Nourish. Balance. Thrive.
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 p-8 sm:p-10 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/70 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full border border-berry/20 bg-blush/40 px-4 py-2.5 text-sm focus:outline-none focus:border-berry"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/70 mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Your phone number"
                  className="w-full border border-berry/20 bg-blush/40 px-4 py-2.5 text-sm focus:outline-none focus:border-berry"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/70 mb-1.5">
                  Service Interest
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full border border-berry/20 bg-blush/40 px-4 py-2.5 text-sm focus:outline-none focus:border-berry"
                >
                  {PROGRAMS.map((p) => (
                    <option key={p.number} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/70 mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full border border-berry/20 bg-blush/40 px-4 py-2.5 text-sm focus:outline-none focus:border-berry"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/70 mb-1.5">
                Tell Us About Your Goals
              </label>
              <textarea
                rows="3"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Dietary preferences, schedule, or questions..."
                className="w-full border border-berry/20 bg-blush/40 px-4 py-2.5 text-sm focus:outline-none focus:border-berry"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-berry hover:bg-berryDark text-white text-xs uppercase tracking-[0.2em] py-3.5 transition-colors"
            >
              Send Consultation Request
            </button>

            {feedback && (
              <p className="text-sm text-olive font-medium text-center pt-1">{feedback}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
