export default function NotFoundPage() {
  return (
    <section className="relative isolate grid min-h-[70vh] place-items-center overflow-hidden px-4 py-20 text-center text-blush">
      <img
        src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1800&q=85"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-berryDark/85" />
      <div className="hero-enter">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-petal">404</p>
        <h1 className="mt-3 text-5xl font-semibold sm:text-7xl">Page not found</h1>
        <p className="mt-4 text-sm text-blush/80">The page you’re looking for doesn’t exist.</p>
        <a
          href="/"
          className="mt-7 inline-flex bg-roseAccent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-berry"
        >
          Return Home
        </a>
      </div>
    </section>
  );
}
