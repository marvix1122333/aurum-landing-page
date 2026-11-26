import { SmoothScroll } from './components/layout/SmoothScroll'
import { Header } from './components/layout/Header'
import { Hero } from './sections/Hero'
import { Ticker } from './sections/Ticker'

function App() {
  return (
    <SmoothScroll>
      <Header />
      <main id="main-content">
        <Hero />
        <Ticker />
      </main>
    </SmoothScroll>
  )
}

export default App
