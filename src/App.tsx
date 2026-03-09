import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="bg-slate-950 min-h-screen selection:bg-primary/30 selection:text-primary">
      {/* Optional: Add a simple navigation header here if desired */}
      <main className="flex flex-col">
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default App
