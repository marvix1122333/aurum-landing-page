import { Collection } from '../sections/Collection'
import { Hero } from '../sections/Hero'
import { Ticker } from '../sections/Ticker'

/** Landing page: hero, specifications ticker and the collection row. */
export function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Collection />
    </>
  )
}
