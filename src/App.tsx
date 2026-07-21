import { portfolio } from './data/portfolio'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Header name={portfolio.name} nav={portfolio.nav} />
      <main>
        <Hero name={portfolio.name} title={portfolio.title} />
        <About bio={portfolio.bio} />
        <Skills skills={portfolio.skills} />
        <Projects projects={portfolio.projects} />
        <Contact email={portfolio.email} social={portfolio.social} />
      </main>
      <Footer name={portfolio.name} />
    </div>
  )
}

export default App
