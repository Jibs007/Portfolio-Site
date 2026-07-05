import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import DepthMeter from './components/DepthMeter'

export default function App() {
  return (
    <div className="ocean-bg relative font-geist">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
      <DepthMeter />
    </div>
  )
}
