import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'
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
          {project.tags.map((tag, i) => <Tag key={tag} index={i}>{tag}</Tag>)}
        </div>
      </div>
    </motion.div>
  )
}


/* ── Project preview block (with 3D Parallax Hover) ── */
function ProjectPreview({ project, shouldLoadVideo, onLoadComplete }) {
  const ref = useRef(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Spring physics for smooth tilt recovery
  const mouseXSpring = useSpring(x, { stiffness: 350, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 350, damping: 30 })

  // Transform mapped coordinates (-0.5 to 0.5) to subtle degree rotations
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [7, -7])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-7, 7])

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    // Map mouse position inside element to a -0.5 to 0.5 scale
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isSynapse = project.id === 'synapse';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 w-full"
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className={
          isSynapse
            ? "w-full relative aspect-[5/6] bg-transparent will-change-transform flex items-center justify-center overflow-visible"
            : "w-full relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 will-change-transform"
        }
      >
        {isSynapse ? (
          <div className="absolute inset-0 w-[142%] h-[196%] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-auto">
            {shouldLoadVideo && (
              <spline-viewer
                loading-anim-type="spinner-small-light"
                url="https://prod.spline.design/EttejZfJNkThjivD/scene.splinecode"
                style={{ width: '100%', height: '100%', display: 'block', background: 'transparent' }}
              />
            )}
          </div>
        ) : (
          <VideoCard
            videoSrc={project.video}
            poster={project.image}
            alt={project.title}
            shouldLoadVideo={shouldLoadVideo}
            onLoadComplete={onLoadComplete}
          />
        )}

        {/* Inner dynamic gloss layer to sell the 3D effect */}
        {!isSynapse && (
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent mix-blend-overlay pointer-events-none z-20" />
        )}
      </motion.div>
    </motion.div>
  )
}


/* ── Single project row ── */
function ProjectRow({ project, isLast, shouldLoadVideo, onLoadComplete }) {
  const textOnRight = project.align === 'right'

  return (
    <div className="relative group">
      {/* Desktop 3-col grid */}
      <div className="hidden md:grid grid-cols-[1fr_48px_1fr] items-center py-24 relative z-10">

        {/* Left column */}
        <div>
          {textOnRight
            ? <ProjectPreview project={project} shouldLoadVideo={shouldLoadVideo} onLoadComplete={onLoadComplete} />
            : <ProjectText project={project} fromLeft={true} />
          }
        </div>

        {/* Center node */}
        <div className="flex flex-col items-center justify-center h-full relative">
          {/* This blocker hides the global vertical line exactly below the last dot! */}
          {isLast && (
            <div className="absolute top-1/2 h-[1000px] w-4 bg-background-default left-1/2 -translate-x-1/2 z-0" />
          )}
          <TimelineDot />
        </div>

        {/* Right column */}
        <div>
          {textOnRight
            ? <ProjectText project={project} fromLeft={false} />
            : <ProjectPreview project={project} shouldLoadVideo={shouldLoadVideo} onLoadComplete={onLoadComplete} />
          }
        </div>
      </div>

      {/* Mobile single-column */}
      <div className="flex flex-col gap-6 pt-0 pb-12 md:hidden relative z-10">
        <ProjectPreview project={project} shouldLoadVideo={shouldLoadVideo} onLoadComplete={onLoadComplete} />
        <ProjectText project={project} fromLeft={false} />
      </div>
    </div>
  )
}

export default function ProjectsSection() {
  const containerRef = useRef(null)
  const [activeLoadIndex, setActiveLoadIndex] = useState(0)

  const handleVideoLoaded = (index) => {
    if (index === activeLoadIndex) {
      setActiveLoadIndex(prev => prev + 1)
    }
  }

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

      {/* Scattered Tech Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(139, 92, 246, 0.30) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(139, 92, 246, 0.30) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
          backgroundPosition: 'center top',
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
      />

      {/* Background Lines Wrapper */}
      <div className="absolute top-0 bottom-0 left-0 right-0 pointer-events-none overflow-hidden">
        {/* Global vertical timeline line */}
        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-accent-purple/50 z-0" />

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
            <ProjectRow
              key={project.id}
              project={project}
              isLast={index === PROJECTS.length - 1}
              shouldLoadVideo={index <= activeLoadIndex}
              onLoadComplete={() => handleVideoLoaded(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
