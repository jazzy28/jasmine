import { useTheme } from './hooks/useTheme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Skills from './components/Skills'
import Honours from './components/Honours'
import BeyondWork from './components/BeyondWork'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-dark-bg dark:text-dark-text transition-colors duration-300">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Story />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Honours />
        <BeyondWork />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
