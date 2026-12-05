import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CartProvider } from './lib/cart'
import { ArtDefs } from './art'
import { initScroll } from './lib/scroll'
import Header from './sections/Header'
import Hero from './sections/Hero'
import Brewing from './sections/Brewing'
import Serving from './sections/Serving'
import Table from './sections/Table'
import HouseRules from './sections/HouseRules'
import Counter from './sections/Counter'
import DunkTest from './sections/DunkTest'
import Visit from './sections/Visit'
import { ClosingBanner, Footer, Regulars } from './sections/Closing'

export default function App() {
  useEffect(() => {
    const stop = initScroll()
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    const t = window.setTimeout(refresh, 600)
    window.addEventListener('load', refresh)
    return () => { stop(); window.clearTimeout(t); window.removeEventListener('load', refresh) }
  }, [])

  return (
    <CartProvider>
      <ArtDefs />
      <Header />
      <main>
        <Hero />
        <Brewing />
        <Serving />
        <Table />
        <HouseRules />
        <Counter />
        <DunkTest />
        <Visit />
        <Regulars />
        <ClosingBanner />
      </main>
      <Footer />
    </CartProvider>
  )
}
