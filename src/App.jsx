import Header from './components/Header'
import Hero from './components/Hero'
import Contact from './components/Contact'
import Gallery from './components/Gallery'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Contact />
        <Gallery />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
