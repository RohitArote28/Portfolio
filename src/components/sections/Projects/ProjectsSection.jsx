import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useTransform, useSpring, useMotionValue, useScroll } from 'framer-motion'
import VideoCard from '../../ui/VideoCard/VideoCard'
import Tag from '../../ui/Tag/Tag'
import CaseStudyButton from '../../ui/Button/CaseStudyButton'
import { PROJECTS } from '../../../constants/data'

import ScrollReveal from '../../ui/ScrollReveal/ScrollReveal'

/* ── Shared reveal transition ── */
const revealVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }
  })
}

/* ── Project text block ── */
function ProjectText({ project, fromLeft }) {
  return (
    <div
      className={`flex flex-col gap-6 justify-center w-full px-2 md:px-0 ${fromLeft ? 'md:pr-8 xl:pr-16' : 'md:pl-8 xl:pl-16'}`}
    >
      <div className="flex flex-col gap-3">
        {/* Tags */}
        {project.tags.length > 0 && (
          <motion.p
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            custom={0}
            viewport={{ once: true, margin: '-10% 0px' }}
            className="text-[10.5px] font-semibold tracking-[0.15em] uppercase text-content-primary/40 leading-none mb-1"
          >
            {project.tags.join(' \u00B7 ')}
          </motion.p>
        )}

        {/* Project Title — fade + rise reveal */}
        <motion.h2
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          custom={0.1}
          viewport={{ once: true, margin: '-10% 0px' }}
          className="font-serif text-[2.8rem] md:text-[3.5rem] leading-[1.1] font-normal text-content-primary tracking-normal w-fit"
        >
          <Link to={project.caseStudy} className="relative inline-block group cursor-pointer w-fit pb-1">
            <span className="relative z-10">{project.title}</span>
            {/* Smooth left-to-right animated underline */}
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-content-primary/80 transition-all duration-500 ease-[0.16,1,0.3,1] group-hover:w-full"></span>
          </Link>
        </motion.h2>
      </div>

      {/* Description */}
      <motion.p
        variants={revealVariants}
        initial="hidden"
        whileInView="visible"
        custom={0.35}
        viewport={{ once: true, margin: '-10% 0px' }}
        className="text-[16px] md:text-[18px] leading-[1.65] tracking-[0.022em] text-content-primary/70 font-normal max-w-[480px]"
      >
        {project.description}
      </motion.p>

      {/* CTA */}
      <motion.div
        variants={revealVariants}
        initial="hidden"
        whileInView="visible"
        custom={0.5}
        viewport={{ once: true, margin: '-10% 0px' }}
        className="mt-2"
      >
        <CaseStudyButton href={project.caseStudy} label="View case study" />
      </motion.div>
    </div>
  )
}

/* ── Hover-Tracking Phone Capsule Wrapper ── */
function CursorTrackingPhone({ src, alt, message, className, onLoad, style, chipColorRGB = "16,185,129" }) {
  const containerRef = useRef(null)
  const capsuleRef = useRef(null)
  const rafRef = useRef(null)

  const handleMouseEnter = () => {
    if (capsuleRef.current) capsuleRef.current.style.opacity = '1'
  }

  const handleMouseLeave = () => {
    if (capsuleRef.current) capsuleRef.current.style.opacity = '0'
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }

  const handleMouseMove = (e) => {
    if (!containerRef.current || !capsuleRef.current) return
    const clientX = e.clientX
    const clientY = e.clientY

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      if (!containerRef.current || !capsuleRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = clientX - rect.left
      const y = clientY - rect.top
      capsuleRef.current.style.transform = `translate(calc(${x}px - 50%), calc(${y}px - 100% - 14px))`
    })
  }

  return (
    <div
      ref={containerRef}
      className={`relative group ${className}`}
      style={style}
    >
      <img src={src} alt={alt} onLoad={onLoad} className="w-full h-full object-contain pointer-events-none" />

      {/* Tighter Hitbox (Ignores transparent padding around the phone) */}
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        className="absolute z-20 cursor-crosshair rounded-[2rem] top-[20%] bottom-[20%] left-[20%] right-[20%]"
      />

      {/* Emerald Capsule */}
      <div
        ref={capsuleRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          transform: 'translate(-50%, calc(-100% - 14px))',
          opacity: 0,
          pointerEvents: 'none',
          zIndex: 50,
          transition: 'opacity 0.18s cubic-bezier(0.16,1,0.3,1)',
          whiteSpace: 'nowrap',
          willChange: 'transform, opacity',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            background: `rgb(${chipColorRGB})`,
            color: '#fff',
            fontFamily: '"Courier New", Courier, monospace',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.04em',
            padding: '6px 14px',
            borderRadius: '999px',
            border: '1px solid rgba(255,255,255,0.25)',
            boxShadow: `0 0 6px rgba(255,255,255,0.15), 0 4px 18px rgba(${chipColorRGB},0.25), 0 1px 3px rgba(0,0,0,0.3)`,
          }}
        >
          {message}
        </span>
      </div>
    </div>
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

  const isImageOnly = !project.video;

  const [stackOrder, setStackOrder] = useState([
    project.image,
    project.image2,
    project.image3
  ]);

  const cycleStack = () => {
    setStackOrder(prev => [prev[1], prev[2], prev[0]]);
  };

  // Alternate the primary mock image if an alternate exists (e.g. Synapse mock 1 swap)
  const [primaryImageSource, setPrimaryImageSource] = useState(project.image);

  useEffect(() => {
    if (!project.image1Alt) return;
    const swapTimer = setInterval(() => {
      setPrimaryImageSource(prev => prev === project.image ? project.image1Alt : project.image);
    }, 10000); // 10 second alternate
    return () => clearInterval(swapTimer);
  }, [project.image, project.image1Alt]);

  // Safety fallback for loading progression when there's no video event
  useEffect(() => {
    if (isImageOnly && shouldLoadVideo && onLoadComplete) {
      const timer = setTimeout(() => onLoadComplete(), 300);
      return () => clearTimeout(timer);
    }
  }, [isImageOnly, shouldLoadVideo, onLoadComplete]);

  // Auto-cycle the 3-image stack every 15 seconds
  useEffect(() => {
    if (!project.image3) return;
    const timer = setInterval(() => {
      setStackOrder(prev => [prev[1], prev[2], prev[0]]);
    }, 15000);
    return () => clearInterval(timer);
  }, [project.image3, stackOrder]);

  return (
    <div
      className="relative z-10 w-full flex items-center justify-center p-4"
      style={isImageOnly ? { perspective: 1200 } : {}}
    >
      <motion.div
        ref={ref}
        onMouseMove={isImageOnly ? undefined : handleMouseMove}
        onMouseLeave={isImageOnly ? undefined : handleMouseLeave}
        style={isImageOnly ? {
          rotateX: rotateX,
          rotateY: rotateY,
          transformStyle: "preserve-3d"
        } : {}}
        className={`relative mx-auto ${isImageOnly && !(project.image2 && !project.image3)
          ? 'w-full animate-float will-change-transform'
          : (!isImageOnly ? 'w-full rounded-2xl' : 'w-full')
          }`}
      >
        {isImageOnly ? (
          project.image3 ? (
            /* 3-Image Stack (Microsoft Layout - Animated) */
            <div
              className="relative w-full aspect-[4/3] md:aspect-square lg:aspect-[4/3] block md:scale-110 origin-center -ml-[5%] cursor-pointer"
              onClick={cycleStack}
            >
              {stackOrder.map((src, index) => {
                let posClass = '';
                let zIndex = 0;

                // Define the 3 predefined structural positions (0: Back Right, 1: Back Left, 2: Front Center)
                if (index === 0) {
                  // Back Right Wing
                  posClass = "right-[-2%] top-[5%] w-[65%] shadow-[0_20px_40px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.6)] ring-black/5 dark:ring-content-primary/10 rotate-[4deg]";
                  zIndex = 0;
                } else if (index === 1) {
                  // Back Left Wing
                  posClass = "left-[0%] top-[15%] w-[65%] shadow-[0_25px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_25px_50px_rgba(0,0,0,0.8)] ring-black/5 dark:ring-content-primary/10 -rotate-[4deg]";
                  zIndex = 10;
                } else {
                  // Hero Front Center
                  posClass = "left-[10%] bottom-[5%] w-[80%] shadow-[0_35px_75px_rgba(0,0,0,0.2)] dark:shadow-[0_35px_75px_rgba(0,0,0,0.95)] ring-black/10 dark:ring-content-primary/20";
                  zIndex = 20;
                }

                return (
                  <motion.img
                    layout
                    key={src}
                    src={src}
                    alt={`${project.title} layered view ${index}`}
                    style={{ zIndex }}
                    className={`absolute ${posClass} h-auto rounded-xl md:rounded-2xl ring-1 object-contain`}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    onLoad={index === 0 ? () => onLoadComplete && onLoadComplete() : undefined}
                  />
                );
              })}
            </div>
          ) : project.image2 ? (
            /* 2-Image Tuple Layout (Phones Reference) */
            <div className="flex items-center justify-center w-full md:w-[120%] max-md:-ml-[2%] md:-ml-[10%] relative">
              {/* Left Phone (Mock 1) - Positioned higher */}
              <CursorTrackingPhone
                src={primaryImageSource}
                alt={project.title}
                message="Jam with your friends"
                chipColorRGB="14,165,233"
                className="w-[65%] h-auto drop-shadow-[0_24px_54px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_24px_54px_rgba(0,0,0,0.8)] z-10 translate-x-[10%] -translate-y-[10%] animate-float"
                onLoad={() => onLoadComplete && onLoadComplete()}
              />
              {/* Right Phone (Mock 2) - Positioned lower and tucked under */}
              <CursorTrackingPhone
                src={project.image2}
                alt={`${project.title} alternative view`}
                message="AI design playlist"
                chipColorRGB="154,130,214"
                className="w-[65%] h-auto drop-shadow-[0_20px_44px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_20px_44px_rgba(0,0,0,0.7)] z-0 -ml-[35%] translate-y-[5%] animate-float"
                style={{ animationDelay: '-3s' }}
              />
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.title}
              className="w-full md:w-[75%] mx-auto h-auto object-contain drop-shadow-[0_24px_54px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_24px_54px_rgba(0,0,0,0.8)] pointer-events-none"
              onLoad={() => onLoadComplete && onLoadComplete()}
            />
          )
        ) : (
          <VideoCard
            videoSrc={project.video}
            poster={project.image}
            alt={project.title}
            shouldLoadVideo={shouldLoadVideo}
            onLoadComplete={onLoadComplete}
          />
        )}
      </motion.div>
    </div>
  )
}


/* ── Single project row ── */
function ProjectRow({ project, shouldLoadVideo, onLoadComplete, index }) {
  return (
    <div className="relative group md:min-h-[70vh] flex flex-col justify-center">

      {/* Desktop 2-col grid */}
      <div className="hidden md:grid grid-cols-2 gap-16 items-center w-full relative z-10 py-10">

        {/* Left — video slides in from left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ delay: index * 0.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <ProjectPreview project={project} shouldLoadVideo={shouldLoadVideo} onLoadComplete={onLoadComplete} />
        </motion.div>

        {/* Right — text slides in from right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ delay: index * 0.05 + 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <ProjectText project={project} fromLeft={false} />
        </motion.div>

      </div>

      {/* Mobile single-column */}
      <div className="flex flex-col gap-6 py-12 md:hidden relative z-10">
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

  return (
    <section id="projects" ref={containerRef} aria-labelledby="projects-heading" className="pt-6 pb-24 md:py-24 relative overflow-hidden">

      <div className="container relative z-10">
        {/* Section label — fixes aria-labelledby="projects-heading" */}
        <h2
          id="projects-heading"
          className="sr-only"
        >
          Selected Projects
        </h2>
        <div className="flex flex-col gap-0 md:gap-[15vh]">
          {PROJECTS.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              shouldLoadVideo={index <= activeLoadIndex}
              onLoadComplete={() => handleVideoLoaded(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
