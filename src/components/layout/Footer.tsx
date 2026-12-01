import { Link } from 'react-router'
import { watchesByPrice } from '../../data/watches'

const maison = [
  { label: 'Heritage', to: '/#heritage' },
  { label: 'Craftsmanship', to: '/#craftsmanship' },
  { label: 'Ateliers', to: '/#technical' },
  { label: 'Careers', to: '/#contact' },
]

const contact = [
  { label: 'Boutiques', to: '/#contact' },
  { label: 'Authorized dealer', to: '/#contact' },
  { label: 'Service center', to: '/#contact' },
  { label: 'Press', to: '/#contact' },
]

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border bg-background-alt pt-[clamp(3.5rem,6vw,6rem)] pb-[clamp(2rem,3vw,3rem)]"
    >
      <div className="container-site">
        <div className="grid gap-[clamp(2.5rem,4vw,4rem)] md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" aria-label="AURUM — home" className="inline-flex flex-col">
              <img
                src="/icons/aurum-mark.svg"
                alt=""
                width={120}
                height={120}
                className="h-[clamp(4.5rem,7vw,7.5rem)] w-auto"
              />
              <span className="mt-3 font-body text-[clamp(1.5rem,2.2vw,2.5rem)] leading-none font-light tracking-[0.22em] text-gold">
                AURUM
              </span>
            </Link>

            <p className="mt-6 font-serif text-[clamp(1rem,1.2vw,1.25rem)] leading-relaxed text-ink-muted italic">
              Precision Beyond Time
              <br />
              Since 1887
            </p>
          </div>

          <FooterColumn
            title="Collection"
            links={[
              ...watchesByPrice.slice(0, 4).map((watch) => ({
                label: watch.name,
                to: `/watch/${watch.slug}`,
              })),
              { label: 'View all pieces', to: '/collection' },
            ]}
          />
          <FooterColumn title="Maison" links={maison} />
          <FooterColumn title="Contact" links={contact} />
        </div>

        <div className="mt-[clamp(2.5rem,4vw,4rem)] flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-[0.8125rem] text-ink-muted">
            © 2026 AURUM Horlogerie SA · All Rights Reserved
          </p>
          <p className="font-body text-[0.8125rem] text-ink-muted">Made by Marvix</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { label: string; to: string }[]
}) {
  return (
    <div>
      <h2 className="font-serif text-[clamp(1.125rem,1.3vw,1.375rem)] tracking-[0.08em] text-gold">
        {title}
      </h2>
      <ul className="mt-[clamp(1rem,1.6vw,1.5rem)] space-y-1">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="inline-flex min-h-11 items-center font-body text-[clamp(0.875rem,1vw,1rem)] text-ink-muted transition-colors duration-300 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
