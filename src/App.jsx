import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Values from './components/Values.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Gallery from './components/Gallery.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Values />
        <Services />
        <About />
        <Gallery />
      </main>
      <Footer />
    </>
  )
}
