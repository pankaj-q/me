import { MotionConfig } from 'framer-motion'
import { ExperienceSection } from './components/ExperienceSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { IntroVideo } from './components/IntroVideo'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SoundProvider } from './lib/sound'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <div className="min-h-screen bg-white text-[var(--ink)]">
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
    </MotionConfig>
  )
}

export default App
