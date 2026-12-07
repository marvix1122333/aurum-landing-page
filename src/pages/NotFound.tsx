import { Link } from 'react-router'

/** Styled 404 for unknown routes and unknown watch slugs. */
export function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative overflow-hidden bg-background"
    >
      <div className="container-site flex min-h-[70svh] flex-col justify-center py-[clamp(4rem,8vw,8rem)]">
        <p className="flex items-center gap-4 font-body text-[0.6875rem] tracking-[0.28em] text-gold uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-gold" />
          404 · Out of time
        </p>

        <h1
          id="not-found-heading"
          className="mt-[clamp(1.5rem,2.4vw,2.5rem)] max-w-[16ch] font-serif text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.95] font-medium tracking-[0.02em] text-ink"
        >
          Lost in <em className="text-gold italic">time</em>
        </h1>

        <p className="mt-[clamp(1.25rem,2vw,2rem)] max-w-[44ch] font-body text-[clamp(0.9375rem,1.05vw,1.0625rem)] leading-relaxed text-ink-muted">
          The page you were looking for has slipped out of the case. The collection is still
          exactly where you left it.
        </p>

        <div className="mt-[clamp(2.5rem,4vw,3.5rem)] flex flex-wrap items-center gap-x-10 gap-y-4">
          <Link
            to="/"
            className="group relative inline-flex min-h-11 items-center font-body text-[0.8125rem] tracking-[0.16em] text-ink uppercase transition-[color,font-weight] duration-300 hover:font-bold hover:text-gold focus-visible:font-bold motion-reduce:transition-none"
          >
            Return home
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
          </Link>
          <Link
            to="/collection"
            className="group relative inline-flex min-h-11 items-center font-body text-[0.8125rem] tracking-[0.16em] text-ink-muted uppercase transition-[color,font-weight] duration-300 hover:font-bold hover:text-gold focus-visible:font-bold motion-reduce:transition-none"
          >
            View collection
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
