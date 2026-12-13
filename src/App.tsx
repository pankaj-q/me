import { MotionConfig } from 'framer-motion'
import { useState } from 'react'
import { ExperienceSection } from './components/ExperienceSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { IntroVideo } from './components/IntroVideo'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { ResumeModal } from './components/ResumeModal'
import { SoundProvider } from './lib/sound'
import { ThemeProvider } from './lib/theme'

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SoundProvider>
          <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-200">
            <Navbar onOpenResume={() => setResumeOpen(true)} />
            <main>
              <Hero onOpenResume={() => setResumeOpen(true)} />
              <IntroVideo />
              <ProjectsSection />
              <ExperienceSection onOpenResume={() => setResumeOpen(true)} />
            </main>
            <Footer onOpenResume={() => setResumeOpen(true)} />
            <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
          </div>
        </SoundProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}

export default App
