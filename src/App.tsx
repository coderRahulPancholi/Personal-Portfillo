import AboutSkills from './components/AboutSkills'
import ContactBanner from './components/ContactBanner'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import SocialProof from './components/SocialProof'
import StatsBar from './components/StatsBar'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl overflow-x-clip px-5">
        <Hero />
        <StatsBar />
        <AboutSkills />
        <Experience />
        <Projects />
        <SocialProof />
        <ContactBanner />
        <Footer />
      </main>
    </>
  )
}
