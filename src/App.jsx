import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './components/Hero'
import AboutPage from './Pages/AboutPage'
import ProjectsPage from './Pages/ProjectsPage'
import Skills from './Pages/Skils'
import ContactPage from './Pages/ContactPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div>
       <Navbar />
       <Hero />
       <AboutPage />
       <ProjectsPage />
       <Skills />
       <ContactPage />
       <Footer />
     </div>
       
    </>
  )
}

export default App
