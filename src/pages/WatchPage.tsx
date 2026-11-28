import { Link, useParams } from 'react-router'
import { formatPrice, getWatch } from '../data/watches'
import { NotFound } from './NotFound'

/** Product page for one piece. */
export function WatchPage() {
  const { slug } = useParams()
  const watch = getWatch(slug)

  if (!watch) return <NotFound />

  const specs = [
    { label: 'Case', value: watch.specs.case },
    { label: 'Movement', value: watch.specs.movement },
    { label: 'Water resistance', value: watch.specs.waterResistance },
    { label: 'Power reserve', value: watch.specs.powerReserve },
  ]

  return (
    <section
      aria-labelledby="watch-heading"
      className="bg-background pt-[clamp(2.5rem,4vw,4.5rem)] pb-[clamp(4.5rem,7vw,7.5rem)]"
    >
      <div className="container-site">
        <Link
          to="/collection"
          className="group inline-flex items-center gap-3 font-body text-[0.6875rem] tracking-[0.26em] text-ink-muted uppercase transition-colors duration-300 hover:text-gold"
        >
          <span
            aria-hidden="true"
            className="h-px w-8 origin-left bg-gold transition-transform duration-300 ease-out group-hover:scale-x-125"
          />
          Collection
        </Link>

        <div className="mt-[clamp(2rem,3.4vw,3.75rem)] grid items-center gap-[clamp(2rem,4.5vw,5rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="relative border border-border bg-surface-card">
            <img
              src={watch.image}
              alt={`${watch.name} in ${watch.finish}`}
              width={840}
              height={560}
              className="aspect-[3/2] w-full object-cover"
            />
          </div>

          <div>
            <p className="flex items-center gap-4 font-body text-[0.6875rem] tracking-[0.26em] text-gold uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              {watch.brand} · Swiss made
            </p>

            <h1
              id="watch-heading"
              className="mt-[clamp(1rem,1.6vw,1.5rem)] font-serif text-[clamp(2.5rem,4.4vw,4.25rem)] leading-[1.02] font-medium tracking-[0.06em] text-ink"
            >
              {watch.name}
            </h1>

            <p className="mt-[clamp(0.75rem,1.2vw,1.125rem)] font-body text-[0.75rem] tracking-[0.26em] text-ink-muted uppercase">
              REF. {watch.ref} · {watch.finish}
            </p>

            <p className="mt-[clamp(1.25rem,2vw,2rem)] font-serif text-[clamp(1.75rem,2.6vw,2.75rem)] leading-none tracking-[0.06em] text-gold">
              {formatPrice(watch.price)}
            </p>

            <p className="mt-[clamp(1.5rem,2.2vw,2.25rem)] max-w-[46ch] font-body text-[clamp(0.9375rem,1.05vw,1.0625rem)] leading-relaxed text-ink-muted">
              {watch.description}
            </p>

            <dl className="mt-[clamp(2rem,3vw,3rem)] border-t border-border">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-6 border-b border-border py-[clamp(0.75rem,1.1vw,1rem)]"
                >
                  <dt className="font-body text-[0.6875rem] tracking-[0.22em] text-ink-muted uppercase">
                    {spec.label}
                  </dt>
                  <dd className="text-right font-body text-[0.875rem] text-ink">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
