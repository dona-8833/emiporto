import React from 'react'
import Navbar from './components/NavBar'
import Hero from './components/Hero'
import About from './components/About'
import Skill from './components/Skill'
import Project from './components/Project'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className='min-h-screen'>
    <Navbar/>
    
      <Hero/>

      <About/>

      <Skill/>

      <Project/>

      <Contact/>

      <Footer/>
    
    </div>
  )
}

export default App