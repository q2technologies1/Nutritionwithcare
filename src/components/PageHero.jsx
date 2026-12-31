export default function PageHero({
  title,
  image,
}) {
  return (
    <section className="relative isolate flex min-h-[300px] items-center justify-center overflow-hidden text-center text-blush sm:min-h-[380px]">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover scale-[1.03]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-berryDark/95 via-berryDark/78 to-berryDark/25" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-berryDark/60 to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
        <div className="hero-enter mx-auto max-w-4xl">
          <h1 className="text-xl font-semibold leading-[1.15] sm:text-2xl lg:text-3xl">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
