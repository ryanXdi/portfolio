import React, { useState } from 'react'
import { motion } from 'framer-motion'
import hospital1 from '../assets/img/MFU_Hospital_1.png'
import hospital2 from '../assets/img/MFU_Hospital_2.png'
import hospital3 from '../assets/img/MFU_Hospital_3.png'
import hospital4 from '../assets/img/MFU_Hospital_4.png'
import hospital5 from '../assets/img/MFU_Hospital_5.png'
import hospital6 from '../assets/img/MFU_Hospital_6.png'
import hospital7 from '../assets/img/MFU_Hospital_7.png'
import hospital8 from '../assets/img/MFU_Hospital_8.png'
import rag1 from '../assets/img/Rag_1.png'
import rag2 from '../assets/img/Rag_2.png'
import rag3 from '../assets/img/Rag_3.png'
import rag4 from '../assets/img/Rag_4.png'
import rag5 from '../assets/img/Rag_5.png'
import rag6 from '../assets/img/Rag_6.png'
import rag7 from '../assets/img/Rag_7.png'
import rag8 from '../assets/img/Rag_8.png'
import rag9 from '../assets/img/Rag_9.png'
import todo1 from '../assets/img/My_to_do_1.png'
import todo2 from '../assets/img/My_to_do_2.png'
import todo3 from '../assets/img/My_to_do_3.png'
import todo4 from '../assets/img/My_to_do_4.png'
import todo5 from '../assets/img/My_to_do_5.png'
import todo6 from '../assets/img/My_to_do_6.png'
import todo7 from '../assets/img/My_to_do_7.png'
import todo8 from '../assets/img/My_to_do_8.png'
import todo9 from '../assets/img/My_to_do_9.png'

const hospitalScreenshots = [hospital1, hospital2, hospital3, hospital4, hospital5, hospital6, hospital7, hospital8]
const ragScreenshots = [rag1, rag2, rag3, rag4, rag5, rag6, rag7, rag8, rag9]
const todoScreenshots = [todo1, todo2, todo3, todo4, todo5, todo6, todo7, todo8, todo9]

const projects = [
  {
    title: 'AI Lifestyle Assistant',
    description: 'A cross-platform mobile application that provides personalized fitness and nutrition guidance through an AI-powered assistant. I developed the Flutter interface, integrated authentication, and connected the mobile experience with a Python-based RAG system.',
    mobileDescription: 'A cross-platform mobile application that provides personalized fitness and nutrition guidance through an AI-powered assistant.',
    tags: ['Flutter', 'Python', 'Firebase', 'RAG'],
    type: 'Senior Project',
    link: null,
    sourceCode: 'https://github.com/ryanXdi/RAG-Agent-for-Lifestyle-Improvement',
    preview: 'wellness',
  },
  {
    title: 'MFU Smart Hospital',
    description: 'A responsive hospital appointment management system designed for patients and administrators. I developed frontend interfaces for authentication, appointment scheduling, multilingual support, and role-based workflows, with Strapi used for backend content and data management.',
    mobileDescription: 'A responsive hospital appointment management system designed for patients and administrators.',
    tags: ['Angular', 'TypeScript', 'Strapi', 'Responsive UI'],
    type: 'Third Year Project',
    link: null,
    sourceCode: 'https://github.com/ryanXdi/mfu-smart-hospital',
    preview: 'hospital',
  },
  {
    title: 'My To Dos',
    description: 'A cross-platform task management application built with Flutter. It allows users to create, update, complete, and manage daily tasks through a simple mobile interface, using state management to keep the application responsive and organized.',
    mobileDescription: 'A cross-platform task management application built with Flutter.',
    tags: ['Flutter', 'Dart', 'State Management', 'Mobile UI'],
    type: 'Second Year Project',
    link: null,
    sourceCode: 'https://github.com/ryanXdi/MyToDos',
    preview: 'todos',
  },
]

function ProjectPreview({ type, onOpenGallery }) {
  if (type === 'wellness') {
    return (
      <button type="button" onClick={onOpenGallery} aria-label="Open RAG Agent screenshot gallery" className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#111] text-left">
        <img src={ragScreenshots[0]} alt="RAG Agent mobile app screen" className="h-[calc(100%-1rem)] max-w-[48%] object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
      </button>
    )
  }

  if (type === 'hospital') {
    return (
      <button type="button" onClick={onOpenGallery} aria-label="Open MFU Smart Hospital screenshot gallery" className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#111] text-left">
        <img src={hospitalScreenshots[0]} alt="MFU Smart Hospital login screen" className="h-[calc(100%-1rem)] w-[97%] object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
      </button>
    )
  }

  if (type === 'todos') {
    return (
      <button type="button" onClick={onOpenGallery} aria-label="Open My To Dos screenshot gallery" className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#111] text-left">
        <img src={todoScreenshots[0]} alt="My To Dos mobile app screen" className="h-[calc(100%-1rem)] max-w-[48%] object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
      </button>
    )
  }

  return (
    <div className="h-full bg-[#f5f0e8] p-4 text-[#24211e]">
      <div className="flex items-center justify-between"><span className="text-sm font-semibold">my to dos</span><span className="rounded-full bg-[#24211e] px-2 py-1 text-[8px] text-[#f5f0e8]">+ Add task</span></div>
      <div className="mt-8 flex gap-2"><div className="h-16 flex-1 rounded-sm bg-[#e3d7c8] p-3"><p className="text-lg font-medium">12</p><p className="text-[8px] opacity-60">All tasks</p></div><div className="h-16 flex-1 rounded-sm bg-[#24211e] p-3 text-[#f5f0e8]"><p className="text-lg font-medium">07</p><p className="text-[8px] opacity-60">Completed</p></div></div>
      <p className="mt-6 text-[9px] uppercase tracking-[0.18em] opacity-50">Today</p>
      <div className="mt-2 space-y-2"><div className="flex items-center gap-2 border-b border-[#ded4c8] pb-2 text-[10px]"><span className="h-3 w-3 rounded-full border border-[#8d7d6c]" /> Review portfolio case study</div><div className="flex items-center gap-2 border-b border-[#ded4c8] pb-2 text-[10px] line-through opacity-50"><span className="h-3 w-3 rounded-full bg-[#8d7d6c]" /> Send project update</div><div className="flex items-center gap-2 text-[10px]"><span className="h-3 w-3 rounded-full border border-[#8d7d6c]" /> Plan tomorrow&apos;s tasks</div></div>
    </div>
  )
}

export default function Projects() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [activeScreenshot, setActiveScreenshot] = useState(0)
  const [galleryScreenshots, setGalleryScreenshots] = useState(hospitalScreenshots)
  const [galleryTitle, setGalleryTitle] = useState('MFU Smart Hospital screenshots')
  const [touchStartX, setTouchStartX] = useState(null)

  const openGallery = (screenshots, title) => {
    setActiveScreenshot(0)
    setGalleryScreenshots(screenshots)
    setGalleryTitle(title)
    setGalleryOpen(true)
  }

  const showPreviousScreenshot = () => {
    setActiveScreenshot((current) => (current - 1 + galleryScreenshots.length) % galleryScreenshots.length)
  }

  const showNextScreenshot = () => {
    setActiveScreenshot((current) => (current + 1) % galleryScreenshots.length)
  }

  const handleGalleryTouchStart = (event) => {
    setTouchStartX(event.touches[0].clientX)
  }

  const handleGalleryTouchEnd = (event) => {
    if (touchStartX === null) return

    const swipeDistance = event.changedTouches[0].clientX - touchStartX
    if (Math.abs(swipeDistance) > 50) {
      if (swipeDistance > 0) showPreviousScreenshot()
      else showNextScreenshot()
    }
    setTouchStartX(null)
  }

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
            className="bg-[#080808] p-5 md:p-8 flex flex-col gap-4 hover:bg-[#0f0f0f] transition-colors"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <div className="group relative aspect-[1.45] overflow-hidden border border-[#1e1e1e] bg-[#111] shadow-2xl">
              <div className="absolute left-3 right-3 top-3 z-10 flex items-center gap-1.5 opacity-60"><span className="h-1.5 w-1.5 rounded-full bg-[#ff605c]" /><span className="h-1.5 w-1.5 rounded-full bg-[#ffbd44]" /><span className="h-1.5 w-1.5 rounded-full bg-[#00ca4e]" /></div>
              <div className="h-full pt-6 transition-transform duration-500 group-hover:scale-[1.03]"><ProjectPreview type={project.preview} onOpenGallery={() => project.preview === 'hospital' ? openGallery(hospitalScreenshots, 'MFU Smart Hospital screenshots') : project.preview === 'wellness' ? openGallery(ragScreenshots, 'RAG Agent screenshots') : openGallery(todoScreenshots, 'My To Dos screenshots')} /></div>
              <span className="pointer-events-none absolute bottom-3 right-3 bg-black/75 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/70">{project.preview === 'hospital' ? 'View 8 screens' : 'View 9 screens'}</span>
            </div>
            <span className="font-mono text-[15px] text-[#7f8c8d] tracking-[0.15em] uppercase">{project.type}</span>
            <h3 className="text-white text-2xl font-medium leading-snug">{project.title}</h3>
            <p className="text-[#7f8c8d] text-sm leading-relaxed font-light flex-1 md:text-base">
              <span className="md:hidden">{project.mobileDescription}</span>
              <span className="hidden md:inline">{project.description}</span>
            </p>
            <a
              href={project.sourceCode}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] text-[#60A5FA] hover:text-white transition-colors"
            >
              View Source Code ↗
            </a>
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

      {galleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8" role="dialog" aria-modal="true" aria-label={galleryTitle}>
          <button type="button" onClick={() => setGalleryOpen(false)} className="absolute right-5 top-5 z-10 font-mono text-sm uppercase tracking-[0.12em] text-white/70 hover:text-white">Close ×</button>
          <div className="flex h-full w-full max-w-7xl flex-col items-center justify-center gap-4 pt-8">
            <div className="relative flex min-h-0 w-full flex-1 touch-pan-y items-center justify-center" onTouchStart={handleGalleryTouchStart} onTouchEnd={handleGalleryTouchEnd}>
              <button type="button" onClick={showPreviousScreenshot} aria-label="Previous screenshot" className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/60 font-mono text-xl text-white hover:border-white hover:bg-black">←</button>
              <img src={galleryScreenshots[activeScreenshot]} alt={`${galleryTitle} screen ${activeScreenshot + 1}`} className="max-h-full max-w-[calc(100%-5rem)] object-contain" />
              <button type="button" onClick={showNextScreenshot} aria-label="Next screenshot" className="absolute right-0 z-10 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/60 font-mono text-xl text-white hover:border-white hover:bg-black">→</button>
            </div>
            <div className="flex w-full shrink-0 items-center justify-center gap-2 overflow-x-auto pb-2">
              {galleryScreenshots.map((screenshot, index) => (
                <button type="button" key={screenshot} onClick={() => setActiveScreenshot(index)} aria-label={`Show screenshot ${index + 1}`} className={`h-16 w-24 shrink-0 overflow-hidden border-2 transition-opacity ${activeScreenshot === index ? 'border-white opacity-100' : 'border-transparent opacity-50 hover:opacity-100'}`}>
                  <img src={screenshot} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">Screen {activeScreenshot + 1} of {galleryScreenshots.length}</span>
          </div>
        </div>
      )}

    </section>
  )
}