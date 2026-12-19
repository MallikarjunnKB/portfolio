import { Header } from './layout/Header/Header'
import { Footer } from './layout/Footer/Footer'
import { Hero } from './sections/Hero/Hero'
import { About } from './sections/About/About'
import { Services } from './sections/Services/Services'
import { Projects } from './sections/Projects/Projects'
import { Skills } from './sections/Skills/Skills'
import { Contact } from './sections/Contact/Contact'

export default function App() {
  return (
    <>
      <title>Mallikarjun K Basavanagowdra | React and AI chatbot developer</title>
      <meta
        name="description"
        content="React and Next.js developer building AI chatbots and RAG apps with Python, LangChain and LangGraph."
      />
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}