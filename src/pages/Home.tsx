import { Collection } from '../sections/Collection'
import { Collection2026 } from '../sections/Collection2026'
import { ArtOfMovement } from '../sections/ArtOfMovement'
import { TechnicalExcellence } from '../sections/TechnicalExcellence'
import { Quote } from '../sections/Quote'
import { Hero } from '../sections/Hero'
import { Ticker } from '../sections/Ticker'

/** Landing page: hero, ticker, collections, craftsmanship, stats and quote. */
export function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Collection />
      <Collection2026 />
      <ArtOfMovement />
      <TechnicalExcellence />
      <Quote />
    </>
  )
}
