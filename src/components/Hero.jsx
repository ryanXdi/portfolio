import React from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col bg-[#080808] px-6 py-6 md:h-screen md:px-16 md:py-8">

      <nav className="flex justify-between items-center">
        <span className="font-mono text-lg text-[#7f8c8d] tracking-widest">MSP.DEV</span>
        <div className="flex gap-4 md:gap-8">
          {['Work', 'Skills', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="font-mono text-base md:text-lg text-[#7f8c8d] hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </div>
      </nav>

      <div className="flex-1 flex flex-col justify-center py-14">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>

          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block w-7 h-px bg-[#60A5FA]" />
            <span className="font-mono text-sm md:text-[21px] text-[#60A5FA] tracking-[0.2em] uppercase">Software Engineer</span>
          </div>

          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(76px, 16vw, 168px)', lineHeight: 0.88, letterSpacing: '0.03em', color: '#ffffff', marginBottom: '28px' }}>
            Min Swan<br />
            <span style={{ color: '#484848' }}>Pyae</span>
          </h1>

          <div className="w-full h-px bg-[#7f8c8d] my-7" />

          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end md:gap-10">
            <p className="text-base md:text-xl text-[#7f8c8d] max-w-sm leading-relaxed font-light italic">
              Full-stack developer with a focus on <span className="whitespace-nowrap">AI-powered</span> systems. Turning ideas into practical, user-focused digital experiences.
            </p>
            <div className="flex flex-col items-start gap-4 md:items-end md:gap-5">
              <a href="#work" className="bg-[#f0f0ee] text-[#080808] font-mono text-base md:text-lg font-medium px-6 md:px-7 py-3 hover:bg-[#7f8c8d] transition-colors">
                View Projects →
              </a>
              <div className="flex items-center gap-2 font-mono text-sm md:text-[18px] text-[#7f8c8d]">
                <span className="w-[5px] h-[5px] rounded-full bg-[#60A5FA]" />
                Available for work
              </div>
            </div>
          </div>

        </motion.div>
      </div>

      <div className="flex justify-between items-center pt-6 border-t border-[#1a1a1a]">
        <span className="font-mono text-sm md:text-[18px] text-[#7f8c8d]">Bangkok, Thailand</span>
        <span className="font-mono text-sm md:text-[18px] text-[#7f8c8d]">© 2026</span>
      </div>

    </section>
  )
}
