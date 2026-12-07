import { useId, type ReactNode } from 'react'
import { brands, materialGroups } from '../../data/watches'
import {
  ALL,
  priceBands,
  selectWatches,
  sorts,
  type CollectionFilters,
  type SortId,
} from '../../lib/collectionFilters'

type FilterControlsProps = {
  filters: CollectionFilters
  update: (patch: Partial<CollectionFilters>) => void
  /** `bar` is the compact sticky strip; `sheet` is the roomier touch layout. */
  variant: 'bar' | 'sheet'
}

const prices = priceBands.map((band) => ({
  value: band.id,
  label: band.label,
}))

/**
 * The ways to narrow the catalogue — house, material, price and offers, plus
 * sort — rendered either as the sticky desktop strip with native selects or as
 * touch-sized chips inside the mobile sheet. Both share the same state, so the
 * two never drift apart.
 *
 * Every surface and popup is explicitly dark: `color-scheme: dark` plus the
 * global option styling in index.css keeps native menus from flashing white.
 */
export function FilterControls({ filters, update, variant }: FilterControlsProps) {
  if (variant === 'sheet') {
    return (
      <div className="flex flex-col gap-7">
        <ChipGroup
          legend="House"
          value={filters.brand}
          options={[ALL, ...brands].map((brand) => ({
            value: brand,
            label: brand === ALL ? 'All houses' : brand,
          }))}
          onChange={(brand) => update({ brand })}
        />
        <ChipGroup
          legend="Material"
          value={filters.material}
          options={[ALL, ...materialGroups].map((group) => ({
            value: group,
            label: group === ALL ? 'All materials' : group,
          }))}
          onChange={(material) => update({ material })}
        />
        <ChipGroup
          legend="Price"
          value={filters.price}
          options={[
            { value: 'any', label: 'Any price' },
            ...priceBands.map((band) => ({ value: band.id, label: band.short })),
          ]}
          onChange={(price) => update({ price: price as CollectionFilters['price'] })}
        />

        <div className="border-t border-border pt-6">
          <OfferSwitch filters={filters} update={update} variant="sheet" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
      <SelectField
        label="House"
        value={filters.brand}
        onChange={(brand) => update({ brand })}
        className="w-[8.5rem]"
      >
        <option value={ALL}>All houses</option>
        {brands.map((brand) => (
          <option key={brand} value={brand}>
            {brand}
          </option>
        ))}
      </SelectField>

      <SelectField
        label="Material"
        value={filters.material}
        onChange={(material) => update({ material })}
        className="w-[10.5rem]"
      >
        <option value={ALL}>All materials</option>
        {materialGroups.map((group) => (
          <option key={group} value={group}>
            {group}
          </option>
        ))}
      </SelectField>

      <SelectField
        label="Price"
        value={filters.price}
        onChange={(price) => update({ price: price as CollectionFilters['price'] })}
        className="w-[10.75rem]"
      >
        <option value="any">Any price</option>
        {prices.map((price) => (
          <option key={price.value} value={price.value}>
            {price.label}
          </option>
        ))}
      </SelectField>

      <SelectField
        label="Sort"
        value={filters.sort}
        onChange={(sort) => update({ sort: sort as SortId })}
        className="w-[10.5rem]"
      >
        {sorts.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </SelectField>

      <div className="ml-auto border-l border-border pl-5">
        <OfferSwitch filters={filters} update={update} variant="bar" />
      </div>
    </div>
  )
}

/**
 * A small label above a native select, so the control stays keyboard-native
 * while wearing the house's hairline surface and warm dark popup.
 */
export function SelectField({
  label,
  value,
  onChange,
  className = '',
  children,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  className?: string
  children: ReactNode
}) {
  const id = useId()

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label
        htmlFor={id}
        className="font-body text-[0.5rem] tracking-[0.3em] text-gold/90 uppercase"
      >
        {label}
      </label>
      <span className="relative block">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 w-full appearance-none border border-border bg-background-alt pr-9 pl-3 font-body text-[0.6875rem] tracking-[0.1em] text-ink uppercase transition-colors duration-300 [color-scheme:dark] hover:border-gold/60 focus-visible:border-gold/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {children}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className="pointer-events-none absolute top-1/2 right-3 h-3 w-3 -translate-y-1/2 text-gold"
        >
          <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </span>
    </div>
  )
}

function ChipGroup({
  legend,
  value,
  options,
  onChange,
}: {
  legend: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
}) {
  return (
    <fieldset>
      <legend className="font-body text-[0.5625rem] tracking-[0.28em] text-gold uppercase">
        {legend}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = option.value === value
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.value)}
              className={`flex min-h-11 items-center border px-4 font-body text-[0.6875rem] tracking-[0.12em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                selected
                  ? 'border-gold/70 bg-gold/12 text-ink'
                  : 'border-border bg-background-alt/60 text-ink-muted hover:border-gold/40 hover:text-ink'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function OfferSwitch({
  filters,
  update,
  variant,
}: {
  filters: CollectionFilters
  update: (patch: Partial<CollectionFilters>) => void
  variant: 'bar' | 'sheet'
}) {
  const offerCount = selectWatches({ ...filters, offer: true }).length

  return (
    <div className={variant === 'bar' ? 'flex flex-col gap-2' : 'flex flex-col gap-3'}>
      {variant === 'bar' && (
        <span className="font-body text-[0.5rem] tracking-[0.3em] text-gold/90 uppercase">
          Offer
        </span>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={filters.offer}
        onClick={() => update({ offer: !filters.offer })}
        className={`group flex min-h-11 items-center gap-3 border px-3 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
          filters.offer
            ? 'border-gold/60 bg-gold/10'
            : 'border-border bg-background-alt/60 hover:border-gold/40'
        } ${variant === 'sheet' ? 'w-full px-4 py-3' : ''}`}
      >
        <span
          aria-hidden="true"
          className={`relative block h-6 w-11 shrink-0 border transition-colors duration-300 ${
            filters.offer ? 'border-gold/70 bg-gold/25' : 'border-border bg-background'
          }`}
        >
          <span
            className={`absolute top-1/2 left-[0.2rem] block h-3.5 w-3.5 -translate-y-1/2 transition-transform duration-300 ease-out ${
              filters.offer ? 'translate-x-5 bg-gold' : 'bg-ink-muted'
            }`}
          />
        </span>
        <span className="flex flex-col gap-0.5">
          <span
            className={`font-body text-[0.6875rem] tracking-[0.14em] uppercase transition-colors duration-300 ${
              filters.offer ? 'text-ink' : 'text-ink-muted'
            }`}
          >
            On offer
          </span>
          <span className="font-body text-[0.625rem] text-ink-muted/80">
            {offerCount} reduced {offerCount === 1 ? 'piece' : 'pieces'}
          </span>
        </span>
      </button>
    </div>
  )
}
