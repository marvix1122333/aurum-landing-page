import { SmoothScroll } from './components/layout/SmoothScroll'
import { Header } from './components/layout/Header'
import { Hero } from './sections/Hero'
import { Ticker } from './sections/Ticker'
import { Collection } from './sections/Collection'

function App() {
  return (
    <SmoothScroll>
      <Header />
      <main id="main-content">
        <Hero />
        <Ticker />
        <Collection />
      </main>
    </SmoothScroll>
  )
}

export default App
