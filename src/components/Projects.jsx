import React from 'react'
import { motion } from 'framer-motion'

const projects = [
  {
    title: 'RAG-Agent for Lifestyle Improvement',
    description: 'AI-powered fitness and nutrition recommendation system using Retrieval-Augmented Generation. Built with Flutter, Python backend, and LLM API integration.',
    tags: ['Python', 'Flutter', 'RAG', 'LLM'],
    type: 'Senior Project',
    link: 'https://ai-resume-chat-git-main-ryanxdis-projects.vercel.app/',
  },
  {
    title: 'MFU Smart Hospital',
    description: 'Web-based hospital appointment system with authentication, scheduling, and role-based access control. Backend powered by Strapi.',
    tags: ['React', 'Strapi', 'Node.js'],
    type: 'Third Year Project',
    link: null,
  },
  {
    title: 'My To Dos',
    description: 'Cross-platform task management app built with Flutter. Implemented state management and UI/UX best practices.',
    tags: ['Flutter', 'Dart'],
    type: 'Second Year Project',
    link: null,
  },
]

export default function Projects() {
  return (
    <section id="work" className="px-16 py-24 bg-[#080808]">

      <div className="flex items-center gap-3 mb-16">
        <span className="inline-block w-7 h-px bg-[#60A5FA]" />
        <span className="font-mono text-[18px] text-[#60A5FA] tracking-[0.2em] uppercase">Projects</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1e1e1e]">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            className="bg-[#080808] p-8 flex flex-col gap-4 hover:bg-[#0f0f0f] transition-colors"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <span className="font-mono text-[15px] text-[#7f8c8d] tracking-[0.15em] uppercase">{project.type}</span>
            <h3 className="text-white text-2xl font-medium leading-snug">{project.title}</h3>
            <p className="text-[#7f8c8d] text-xl leading-relaxed font-light flex-1">{project.description}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.tags.map(tag => (
                <span key={tag} className="font-mono text-[11px] text-[#7f8c8d] border border-[#1e1e1e] px-3 py-1">
                  {tag}
                </span>
              ))}
            </div>

            {project.link && ( 
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[13px] text-[#60A5FA] hover:text-white transition-colors mt-2"
              >
                Live Demo →
              </a>
            )}
          </motion.div>
        ))}
      </div>

    </section>
  )
}