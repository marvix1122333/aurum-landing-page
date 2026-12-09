import { createRoot } from 'react-dom/client'
import type { ReactNode } from 'react'
import './preview.css'
import Hero from '../Hero'
import Ticker from '../Ticker'
import CollectionRow from '../CollectionRow'
import CollectionGrid from '../CollectionGrid'
import Craftsmanship from '../Craftsmanship'
import TechnicalStats from '../TechnicalStats'
import Quote from '../Quote'
import SiteHeader from '../SiteHeader'
import SiteFooter from '../SiteFooter'
import ProductHero from '../ProductHero'
import OrderPanel from '../OrderPanel'
import SHero from '../standalone/Hero.tsx'
import STicker from '../standalone/Ticker.tsx'
import SCollectionRow from '../standalone/CollectionRow.tsx'
import SCollectionGrid from '../standalone/CollectionGrid.tsx'
import SCraftsmanship from '../standalone/Craftsmanship.tsx'
import STechnicalStats from '../standalone/TechnicalStats.tsx'
import SQuote from '../standalone/Quote.tsx'
import SSiteHeader from '../standalone/SiteHeader.tsx'
import SSiteFooter from '../standalone/SiteFooter.tsx'
import SProductHero from '../standalone/ProductHero.tsx'
import SOrderPanel from '../standalone/OrderPanel.tsx'

const sections: Record<string, () => ReactNode> = {
  hero: () => <Hero />,
  ticker: () => <Ticker />,
  row: () => <CollectionRow />,
  grid: () => <CollectionGrid />,
  craft: () => <Craftsmanship />,
  stats: () => <TechnicalStats />,
  quote: () => <Quote />,
  header: () => <SiteHeader />,
  footer: () => <SiteFooter />,
  product: () => <ProductHero />,
  'product-image': () => (
    <ProductHero
      images={[
        { image: { src: '/images/collection/rose-gold-minimalist.webp' }, label: 'Full' },
        { image: { src: '/images/collection/rose-gold-minimalist-detail.webp' }, label: 'Dial' },
        { image: { src: '/images/collection/rose-gold-leather.webp' }, label: 'Bracelet' },
      ]}
    />
  ),
  order: () => <OrderPanel />,
  'standalone-hero': () => <SHero />,
  'standalone-order': () => <SOrderPanel />,
  'standalone-product': () => <SProductHero />,
  'standalone-home': () => (
    <>
      <SSiteHeader />
      <SHero />
      <STicker />
      <SCollectionRow />
      <SCollectionGrid />
      <SCraftsmanship />
      <STechnicalStats />
      <SQuote />
      <SSiteFooter />
    </>
  ),
  home: () => (
    <>
      <SiteHeader />
      <Hero />
      <Ticker />
      <CollectionRow />
      <CollectionGrid />
      <Craftsmanship />
      <TechnicalStats />
      <Quote />
      <SiteFooter />
    </>
  ),
}

const requested = new URLSearchParams(window.location.search).get('section') || 'hero'
const render = sections[requested] || sections.hero

createRoot(document.getElementById('root')!).render(<>{render()}</>)
