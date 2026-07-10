import { useLenis } from './hooks/useLenis'
import { ScrollProgress } from './components/ScrollProgress'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { MarqueeBand } from './components/MarqueeBand'
import { FeaturedWork } from './components/FeaturedWork'
import { Benchmarks } from './components/Benchmarks'
import { ProjectGrid } from './components/ProjectGrid'
import { ExperienceSection } from './components/ExperienceSection'
import { About } from './components/About'
import { Life } from './components/Life'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  useLenis()

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="content" tabIndex={-1}>
        <Hero />
        <MarqueeBand />
        <FeaturedWork />
        <Benchmarks />
        <ProjectGrid />
        <ExperienceSection />
        <About />
        <Life />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
