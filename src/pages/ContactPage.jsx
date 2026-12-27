import BookingSection from '../components/BookingSection';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
} from '../data/nutritionData';

export default function ContactPage({ selectedProgram, onWhatsApp }) {
  return (
    <>
      <section className="bg-berryDark py-16 text-blush sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-petal">Contact</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
            Let’s plan your next step
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-blush/80 sm:text-base">
            Call, message, or send a consultation request. We’ll connect with you about personalized
            nutrition and lifestyle guidance.
          </p>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-8">
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="border border-berry/10 bg-blush p-6 transition-colors hover:border-berry/30"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-olive">
              Call or WhatsApp
            </span>
            <span className="mt-2 block text-xl font-semibold text-berry">{PHONE_DISPLAY}</span>
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="border border-berry/10 bg-blush p-6 transition-colors hover:border-berry/30"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-olive">
              Instagram
            </span>
            <span className="mt-2 block text-xl font-semibold text-berry">{INSTAGRAM_HANDLE}</span>
          </a>
        </div>
      </section>

      <BookingSection selectedProgram={selectedProgram} onWhatsApp={onWhatsApp} />
    </>
  );
}
