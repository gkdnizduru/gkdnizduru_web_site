import { MotionConfig } from 'framer-motion'
import { CertModal } from './components/CertModal'
import { Cursor } from './components/Cursor'
import { Loader } from './components/Loader'
import { Nav } from './components/Nav'
import { ProjectModal } from './components/ProjectModal'
import { LanguageProvider } from './i18n/LanguageContext'
import { OverlayProvider } from './lib/overlay'
import { ThemeProvider } from './lib/theme'
import { About } from './sections/About'
import { Certificates } from './sections/Certificates'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Impact } from './sections/Impact'
import { Journey } from './sections/Journey'
import { Pillars } from './sections/Pillars'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <OverlayProvider>
            <Loader />
            <Cursor />
            <Nav />
            <main id="main">
              <Hero />
              <Pillars />
              <About />
              <Journey />
              <Projects />
              <Skills />
              <Certificates />
              <Impact />
              <Contact />
            </main>
            <ProjectModal />
            <CertModal />
          </OverlayProvider>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
