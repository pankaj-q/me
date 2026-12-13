import { MotionConfig } from 'framer-motion'
import { ExperienceSection } from './components/ExperienceSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { IntroVideo } from './components/IntroVideo'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SoundProvider } from './lib/sound'
import { ThemeProvider } from './lib/theme'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SoundProvider>
          <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-200">
            <Navbar />
            <main>
              <Hero />
              <IntroVideo />
              <ProjectsSection />
              <ExperienceSection />
            </main>
            <Footer />
          </div>
        </SoundProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}

export default App
