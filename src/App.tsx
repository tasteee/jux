import { useLenis } from './lib/useLenis'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Philosophy } from './components/Philosophy'
import { Services } from './components/Services'
import { About } from './components/About'
import { Gallery } from './components/Gallery'
import { Testimonials } from './components/Testimonials'
import { Booking } from './components/Booking'
import { Footer } from './components/Footer'

function App() {
  useLenis()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Philosophy />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </>
  )
}

export default App
