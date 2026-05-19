import React from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="px-16 py-24 bg-[#080808]">

      <div className="flex items-center gap-3 mb-16">
        <span className="inline-block w-7 h-px bg-[#60A5FA]" />
        <span className="font-mono text-[18px] text-[#60A5FA] tracking-[0.2em] uppercase">Contact</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-end border-t border-[#1e1e1e] pt-16"
      >
        <div className="flex flex-col gap-6">
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(48px, 8vw, 100px)', lineHeight: 0.9, color: '#ffffff' }}>
            Let's work<br />together.
          </h2>
          <a
            href="mailto:minswanpyae7@gmail.com"
            className="font-mono text-xl text-[#7f8c8d] hover:text-white transition-colors"
          >
            minswanpyae7@gmail.com
          </a>
        </div>

        <div className="flex flex-col items-end gap-4 font-mono text-[18px] text-[#7f8c8d]">
          <a href="https://github.com/ryanXdi" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub →</a>
          <a href="tel:0953531786" className="hover:text-white transition-colors">095-353-1786</a>
        </div>
      </motion.div>

    </section>
  )
}