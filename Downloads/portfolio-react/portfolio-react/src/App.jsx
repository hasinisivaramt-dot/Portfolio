import useTheme from './hooks/useTheme'
import Loader from './components/Loader'
import CursorGlow from './components/CursorGlow'
import ParticlesCanvas from './components/ParticlesCanvas'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import GithubSection from './components/GithubSection'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [theme, toggleTheme] = useTheme()

  return (
    <>
      <Loader />
      <CursorGlow />
      <ParticlesCanvas />

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <GithubSection />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
