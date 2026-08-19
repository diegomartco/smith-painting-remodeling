import './App.css'
import TopBar from './components/TopBar'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Process from './components/Process'
import About from './components/About'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <TopBar />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Gallery />
        <Process />
        <About />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
