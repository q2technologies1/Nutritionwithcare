export default function NotFoundPage() {
  return (
    <section className="grid min-h-[60vh] place-items-center bg-blush px-4 py-20 text-center">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-berry">Page not found</h1>
        <p className="mt-3 text-sm text-ink/70">The page you’re looking for doesn’t exist.</p>
        <a
          href="/"
          className="mt-7 inline-flex bg-berryDark px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-berry"
        >
          Return Home
        </a>
      </div>
    </section>
  );
}
