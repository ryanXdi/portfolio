import React from 'react'
import { motion } from 'framer-motion'

const skills = [
  {
    category: 'AI & Machine Learning',
    items: ['Retrieval-Augmented Generation (RAG)', 'LLM APIs', 'Prompt Engineering'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Flutter', 'JavaScript', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Python', 'Express', 'REST APIs'],
  },
  {
    category: 'Database & Tools',
    items: ['MongoDB', 'Strapi', 'Git', 'Postman'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-16 md:px-16 md:py-24 bg-[#080808]">

      <div className="flex items-center gap-3 mb-10 md:mb-16">
        <span className="inline-block w-7 h-px bg-[#60A5FA]" />
        <span className="font-mono text-[18px] text-[#60A5FA] tracking-[0.2em] uppercase">Skills</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1e1e1e]">
        {skills.map((skill, idx) => (
          <motion.div
            key={idx}
            className="bg-[#080808] p-5 md:p-8 flex flex-col gap-3 md:gap-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <span className="font-mono text-base md:text-[18px] text-[#7f8c8d] tracking-[0.15em] uppercase">{skill.category}</span>
            <div className="flex flex-wrap gap-2">
              {skill.items.map(item => (
                <span key={item} className="font-mono text-[15px] text-white border border-[#1e1e1e] px-3 py-2 hover:border-[#7f8c8d] transition-colors">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  )
}