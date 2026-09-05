import { useCallback, useState } from 'react'
import About from './components/About.jsx'
import Certifications from './components/Certifications.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Loader from './components/Loader.jsx'
import NeuralBackground from './components/NeuralBackground.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'

export default function App() {
  const [booting, setBooting] = useState(true)
  const finishBoot = useCallback(() => setBooting(false), [])

  return (
    <>
      {booting && <Loader onFinish={finishBoot} />}

      <NeuralBackground />
      <div className="grid-overlay pointer-events-none fixed top-0 left-0 -z-20 h-screen w-screen" />

      <Header />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
