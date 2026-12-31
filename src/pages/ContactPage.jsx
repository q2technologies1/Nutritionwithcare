import BookingSection from '../components/BookingSection';
import Reveal from '../components/Reveal';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  WHATSAPP_NUMBER,
} from '../data/nutritionData';
import { Instagram, MessageCircle, Phone, Clock3 } from 'lucide-react';

export default function ContactPage({ selectedProgram, onWhatsApp }) {
  return (
    <>
      <section className="relative isolate flex min-h-[380px] items-center justify-center overflow-hidden px-4 py-16 text-center text-white sm:min-h-[460px] sm:px-8">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=85"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[#bd7658]/75" />
        <div className="hero-enter mx-auto w-full max-w-6xl">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span className="h-px flex-1 bg-white/90" aria-hidden="true" />
            <h1 className="shrink-0 font-serif text-xl font-medium leading-tight sm:text-2xl lg:text-3xl">
              We’re Here to Help.
            </h1>
            <span className="h-px flex-1 bg-white/90" aria-hidden="true" />
          </div>
          <p className="mx-auto mt-6 max-w-4xl text-xs leading-relaxed text-white/95 sm:mt-8 sm:text-sm lg:text-base">
            Have a question about our services, need help with a consultation, or want to learn more
            about Nutrition with Care? We’d love to hear from you.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="mb-10 max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-olive">
                We’re here to help
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-berry sm:text-4xl">
                Have a question or want to begin a plan?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/70 sm:text-base">
                Whether you are exploring a nutrition package or need help with an existing consultation,
                our team is ready to guide you. Reach out by phone, WhatsApp, or Instagram.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex h-full min-h-48 flex-col border border-berry/10 bg-blush p-7 transition-all duration-300 hover:-translate-y-1 hover:border-berry/30 hover:shadow-[0_16px_40px_rgba(59,21,32,0.08)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-berry text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive">Phone number</p>
                <p className="mt-2 text-lg font-semibold text-berry">{PHONE_DISPLAY}</p>
              </a>
            </Reveal>
            <Reveal delay={100}>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Nutrition with Care! I would like to discuss a consultation.')}`}
                target="_blank"
                rel="noreferrer"
                className="flex h-full min-h-48 flex-col border border-berry/10 bg-blush p-7 transition-all duration-300 hover:-translate-y-1 hover:border-berry/30 hover:shadow-[0_16px_40px_rgba(59,21,32,0.08)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-olive text-white">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive">WhatsApp</p>
                <p className="mt-2 text-lg font-semibold text-berry">Send a message</p>
              </a>
            </Reveal>
            <Reveal delay={200}>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="flex h-full min-h-48 flex-col border border-berry/10 bg-blush p-7 transition-all duration-300 hover:-translate-y-1 hover:border-berry/30 hover:shadow-[0_16px_40px_rgba(59,21,32,0.08)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-roseAccent text-white">
                  <Instagram className="h-5 w-5" />
                </div>
                <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive">Instagram</p>
                <p className="mt-2 text-lg font-semibold text-berry">{INSTAGRAM_HANDLE}</p>
              </a>
            </Reveal>
            <Reveal delay={300}>
              <div className="flex h-full min-h-48 flex-col border border-berry/10 bg-blush p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-berryDark text-white">
                  <Clock3 className="h-5 w-5" />
                </div>
                <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-olive">Consultation</p>
                <p className="mt-2 text-lg font-semibold text-berry">By appointment</p>
                <p className="mt-2 text-xs text-ink/60">Phone and WhatsApp support</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-blush py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-olive">
                Get in touch with our team
              </p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-berry sm:text-5xl">
                Get in Touch With Our Team.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/70 sm:text-base">
                Whether you are exploring a nutrition package or need help with an existing consultation,
                our team is ready to help. Reach out using the contact details above or complete our
                inquiry form, and we will get back to you as soon as possible.
              </p>
              <a
                href="/packages"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-roseAccent px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-berry"
              >
                View Packages
                <span aria-hidden="true" className="text-lg">▦</span>
              </a>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={100}>
            <div className="overflow-hidden rounded-xl bg-berryDark shadow-[0_20px_50px_rgba(59,21,32,0.12)]">
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85"
                alt="Nutrition consultation team"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="mb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-olive">
                Send an inquiry
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-berry sm:text-4xl">
                Tell us how we can help
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <BookingSection selectedProgram={selectedProgram} onWhatsApp={onWhatsApp} />
          </Reveal>
        </div>
      </section>

      <section className="bg-berryDark py-16 text-blush">
        <Reveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-4 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-petal">
                Ready to begin?
              </p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Take the first step toward better wellbeing.
              </h2>
            </div>
            <a
              href="/packages"
              className="inline-flex shrink-0 border border-petal px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-petal transition-colors hover:bg-petal hover:text-berryDark"
            >
              View Packages
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
