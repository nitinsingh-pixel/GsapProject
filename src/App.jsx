import React from 'react'
import Navbar from './components/Navbar'
import Main from './pages/Main'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

const App = () => {
  return (
   <div className="overflow-hidden">
      <Navbar/>
     <Main/>
     <Skills/>
     <Projects/>
     <Contact/>
    </div>
  )
}

export default App
