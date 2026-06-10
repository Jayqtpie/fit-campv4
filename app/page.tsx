import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Intro from '../components/Intro'
import Journey from '../components/Journey'
import Countdown from '../components/Countdown'
import Includes from '../components/Includes'
import Packages from '../components/Packages'
import Results from '../components/Results'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Intro />
      <Journey />
      <Countdown />
      <Includes />
      <Packages />
      <Results />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
