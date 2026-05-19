import React from 'react'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <div className="bg-[#080808]">
      <Hero />
      <Projects />
      <Skills />
      <Contact />
    </div>
  )
}