export default function PageHero({
  title,
  image,
}) {
  return (
    <section className="relative isolate flex min-h-[440px] items-end overflow-hidden text-blush sm:min-h-[520px]">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover scale-[1.03]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-berryDark/95 via-berryDark/78 to-berryDark/25" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-berryDark/60 to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
        <div className="hero-enter max-w-3xl">
          <h1 className="text-4xl font-semibold leading-[1.08] sm:text-6xl">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
