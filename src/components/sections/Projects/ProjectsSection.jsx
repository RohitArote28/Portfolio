import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import VideoCard from '../../ui/VideoCard/VideoCard'
import Tag from '../../ui/Tag/Tag'
import CaseStudyButton from '../../ui/Button/CaseStudyButton'
import { PROJECTS } from '../../../constants/data'

/* ── Timeline glowing dot ── */
function TimelineDot() {
  return (
    <div className="relative w-3 h-3 flex items-center justify-center z-10">
      <div className="absolute w-3 h-3 rounded-full bg-accent-purple shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
    </div>
  )
}


import ScrollReveal from '../../ui/ScrollReveal/ScrollReveal'

/* ── Project text block ── */
function ProjectText({ project, fromLeft }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col gap-5 justify-center ${fromLeft ? 'pr-8 xl:pr-16' : 'pl-8 xl:pl-16'}`}
    >
      <h2 className="text-[1.75rem] font-bold text-content-primary tracking-tight">
        <ScrollReveal text={project.title} variant="word" />
      </h2>
      <p className="text-[14px] leading-[1.6] text-content-secondary">
        {project.description}
      </p>

      <div className="flex flex-col gap-6 mt-2">
        <div>
          <CaseStudyButton href={project.caseStudy} label="Case study" />
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => <Tag key={tag}>{tag}</Tag>)}
        </div>
      </div>
    </motion.div>
  )
}


/* ── Project preview block ── */
function ProjectPreview({ project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10"
    >
      <VideoCard
        videoSrc={project.video}
        poster={project.image}
        alt={project.title}
      />
    </motion.div>
  )
}

/* ── Single project row ── */
function ProjectRow({ project, isLast }) {
  const textOnRight = project.align === 'right'

  return (
    <div className="relative group">
      {/* Desktop 3-col grid */}
      <div className="hidden md:grid grid-cols-[1fr_48px_1fr] items-center py-24 relative z-10">

        {/* Left column */}
        <div>
          {textOnRight
            ? <ProjectPreview project={project} />
            : <ProjectText project={project} fromLeft={true} />
          }
        </div>

        {/* Center node */}
        <div className="flex flex-col items-center justify-center h-full relative">
          {/* This blocker hides the global vertical line exactly below the last dot! */}
          {isLast && (
            <div className="absolute top-1/2 h-[1000px] w-4 bg-[#050505] left-1/2 -translate-x-1/2 z-0" />
          )}
          <TimelineDot />
        </div>

        {/* Right column */}
        <div>
          {textOnRight
            ? <ProjectText project={project} fromLeft={false} />
            : <ProjectPreview project={project} />
          }
        </div>
      </div>

      {/* Mobile single-column */}
      <div className="flex flex-col gap-6 pt-0 pb-12 md:hidden relative z-10">
        <ProjectPreview project={project} />
        <ProjectText project={project} fromLeft={false} />
      </div>
    </div>
  )
}

export default function ProjectsSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  })

  // Animate the vertical line drawing down as you scroll
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <section id="projects" ref={containerRef} aria-labelledby="projects-heading" className="pt-6 pb-24 md:py-24 relative overflow-hidden">

      {/* Scattered Tech Grid Background with Travel/Ripple Light Effect */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          maskImage: `
            radial-gradient(ellipse at 20% 15%, black 0%, transparent 20%),
            radial-gradient(ellipse at 85% 45%, black 0%, transparent 25%),
            radial-gradient(ellipse at 25% 75%, black 0%, transparent 25%),
            radial-gradient(ellipse at 75% 90%, black 0%, transparent 20%)
          `,
          WebkitMaskImage: `
            radial-gradient(ellipse at 20% 15%, black 0%, transparent 20%),
            radial-gradient(ellipse at 85% 45%, black 0%, transparent 25%),
            radial-gradient(ellipse at 25% 75%, black 0%, transparent 25%),
            radial-gradient(ellipse at 75% 90%, black 0%, transparent 20%)
          `
        }}
      >
        {/* Inner Masked Grid — Masks everything inside by the 1px grid lines */}
        <div
          className="absolute inset-0"
          style={{
            maskImage: `
              linear-gradient(to right, rgba(255, 255, 255, 1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 1) 1px, transparent 1px)
            `,
            WebkitMaskImage: `
              linear-gradient(to right, rgba(255, 255, 255, 1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 1) 1px, transparent 1px)
            `,
            maskSize: '100px 100px',
            WebkitMaskSize: '100px 100px',
            maskPosition: 'center top',
            WebkitMaskPosition: 'center top',
          }}
        >
          {/* Permanent Purple Grid Lines */}
          <div
            className="absolute inset-0 bg-[#8b5cf6]"
            style={{
              opacity: 0.10
            }}
          />

          {/* Glowing Ripple Travel Waves (confined only to the grid lines) */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Ripple Wave 1 — Golden */}
            <div
              className="absolute top-1/2 left-1/2 rounded-full bg-gradient-to-r from-white via-[#fbbf24] to-transparent blur-[3px]"
              style={{
                width: '800px',
                height: '800px',
                animation: 'rippleGold 10s infinite cubic-bezier(0.16, 1, 0.3, 1)',
                animationDelay: '0s',
              }}
            />
            {/* Ripple Wave 2 — Golden */}
            <div
              className="absolute top-1/2 left-1/2 rounded-full bg-gradient-to-r from-white via-[#fbbf24] to-transparent blur-[3px]"
              style={{
                width: '800px',
                height: '800px',
                animation: 'rippleGold 10s infinite cubic-bezier(0.16, 1, 0.3, 1)',
                animationDelay: '2.5s',
              }}
            />
            {/* Ripple Wave 3 — Golden */}
            <div
              className="absolute top-1/2 left-1/2 rounded-full bg-gradient-to-r from-white via-[#fbbf24] to-transparent blur-[3px]"
              style={{
                width: '800px',
                height: '800px',
                animation: 'rippleGold 10s infinite cubic-bezier(0.16, 1, 0.3, 1)',
                animationDelay: '5s',
              }}
            />
            {/* Ripple Wave 4 — Golden */}
            <div
              className="absolute top-1/2 left-1/2 rounded-full bg-gradient-to-r from-white via-[#fbbf24] to-transparent blur-[3px]"
              style={{
                width: '800px',
                height: '800px',
                animation: 'rippleGold 10s infinite cubic-bezier(0.16, 1, 0.3, 1)',
                animationDelay: '7.5s',
              }}
            />
          </div>
        </div>
      </div>

      {/* Background Lines Wrapper */}
      <div className="absolute top-0 bottom-0 left-0 right-0 pointer-events-none overflow-hidden">
        {/* Global vertical timeline line */}
        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-accent-purple/30 z-0" />

        {/* Animated drawing vertical line */}
        <motion.div
          className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-accent-purple z-0 origin-top"
          style={{ scaleY }}
        />
      </div>

      <div className="container relative z-10">
        {/* Section label — fixes aria-labelledby="projects-heading" */}
        <h2
          id="projects-heading"
          className="sr-only"
        >
          Selected Projects
        </h2>
        <div className="flex flex-col gap-0">
          {PROJECTS.map((project, index) => (
            <ProjectRow key={project.id} project={project} isLast={index === PROJECTS.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
