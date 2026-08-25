import { useRef, useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { PERSONAL } from '../../../constants/data'

/**
 * Interactive "Peek" Portrait Component
 * Floats a portrait tied to the mouse position via springs
 */
function InteractivePortrait({ name }) {
  const [isHovered, setIsHovered] = useState(false)
  const [mounted, setMounted] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Fluid spring configuration for buttery cursor tracking
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  // Tilt the card based on screen position
  const rotate = useTransform(x, [0, typeof window !== 'undefined' ? window.innerWidth : 1200], [-12, 12])

  useEffect(() => {
    setMounted(true)
    const handleMouseMove = (e) => {
      // Set to current mouse coordinates
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    const handleScroll = () => {
      setIsHovered(false)
    }

    if (isHovered) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('scroll', handleScroll, { passive: true })
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isHovered, mouseX, mouseY])

  return (
    <>
      <span
        onMouseEnter={(e) => {
          // Instantly bind coordinates on enter so it doesn't animate from origin
          mouseX.set(e.clientX)
          mouseY.set(e.clientY)
          setIsHovered(true)
        }}
        onMouseLeave={() => setIsHovered(false)}
        className="relative inline-block font-medium cursor-crosshair group pb-1"
      >
        <span className="relative z-[60] text-content-primary transition-all duration-300 group-hover:text-[#e9d5ff]">
          {name}
        </span>

        {/* Sequential Dashed Underline */}
        <div className="absolute bottom-[2px] left-0 w-full flex justify-between gap-[3px] z-[60] pointer-events-none">
          {Array.from({ length: 9 }).map((_, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-full bg-content-primary"
              style={{ height: "1.5px" }}
              animate={{
                opacity: [0.1, 1, 0.5, 0.1],
                scaleY: [1, 1.5, 1, 1]
              }}
              transition={{
                repeat: Infinity,
                duration: 1.8,
                delay: i * 0.12,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </span>

      {/* Floating Portrait Node via Portal so it escapes overflow-hidden parents */}
      {mounted && createPortal(
        <motion.div
          style={{ x, y, rotate, translateX: '-50%', translateY: '-50%' }}
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.8
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 left-0 w-[180px] h-[225px] md:w-[220px] md:h-[275px] rounded-xl overflow-hidden pointer-events-none z-[9999] bg-background-default border border-background-border shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
        >
          <img
            src="/about_third.avif"
            alt="Portrait of the designer"
            className="w-full h-full object-cover"
          />
          {/* Subtle glassmorphism gloss */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/5 mix-blend-overlay" />
        </motion.div>,
        document.body
      )}
    </>
  )
}

function AnimatedHeadline() {
  const lines = [
    { words: ["Designing", "thoughtful"], startIdx: 0 },
    { words: ["UI/UX", "experiences", "that"], startIdx: 2 },
    { words: ["people", "love", "using."], startIdx: 5 },
  ]

  return (
    <h1 className="font-extrabold leading-[1.06] tracking-[-0.035em] text-content-primary text-balance flex flex-col items-center justify-center gap-y-[0.02em]">
      {lines.map((line, lineIdx) => (
        <div key={lineIdx} className="flex flex-wrap justify-center gap-x-[0.22em] gap-y-[0.02em]">
          {line.words.map((word, wordIdx) => {
            const globalIdx = line.startIdx + wordIdx;
            const isGradient = globalIdx === 1 || globalIdx === 2 || globalIdx === 3 || globalIdx === 6 || globalIdx === 7;
            return (
              <span key={wordIdx} className="inline-block overflow-hidden py-[0.55em] -my-[0.55em] px-[0.18em] -mx-[0.18em]">
                <motion.span
                  initial={{ y: 80, opacity: 0, filter: 'blur(8px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  whileHover={{
                    filter: 'url(#water-ripple)',
                    scale: 1.03,
                    transition: { duration: 0.2 }
                  }}
                  transition={{
                    delay: 0.1 + lineIdx * 0.08 + wordIdx * 0.02, // Stagger rows, slight stagger words
                    duration: 1.2,
                    ease: "easeOut",
                  }}
                  className={`inline-block leading-[1.12] will-change-transform cursor-pointer ${isGradient
                    ? "font-serif italic font-normal tracking-[0.06em] md:tracking-[0.03em] text-accent-primary"
                    : "text-content-primary/95"
                    }`}
                >
                  {word}
                </motion.span>
              </span>
            )
          })}
        </div>
      ))}
    </h1>
  )
}

export default function HeroSection() {
  const containerRef = useRef(null)
  const { scrollY } = useScroll()

  // Horizontal Parallax transforms based on scroll
  const headingX = useTransform(scrollY, [0, 500], [0, -30]) // 1.0x (base representation)
  const subtitleX = useTransform(scrollY, [0, 500], [0, -21]) // 0.7x
  const indicatorX = useTransform(scrollY, [0, 500], [0, -12]) // 0.4x

  return (
    <section
      ref={containerRef}
      aria-label="Hero introduction"
      className="relative flex min-h-[80vh] md:min-h-[95vh] flex-col justify-center overflow-hidden pt-24 pb-2 md:pb-8"
    >
      <div className="container relative z-10 flex flex-col items-center text-center mt-12">
        {/* Main Headline */}
        <motion.div style={{ x: headingX }} className="mb-[12px] max-w-[850px] text-[clamp(2.3rem,5.5vw,4.6rem)]">
          <AnimatedHeadline text={PERSONAL.headline} />
        </motion.div>

        {/* Subtext */}
        <motion.div
          style={{ x: subtitleX }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[720px] relative z-[50]"
        >
          <p className="text-[16px] md:text-[18px] text-content-secondary leading-[1.65] font-light tracking-tight text-balance text-center relative z-[50]">
            {"I'm "}
            <InteractivePortrait name={PERSONAL.name} />
            {" — I design products that improve user experience and drive business growth."}
          </p>
        </motion.div>

        {/* Bare Chevron Scroll Indicator */}
        <motion.button
          style={{ x: indicatorX }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          whileHover={{ opacity: 0.8 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          onClick={() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }}
          aria-label="Scroll to projects"
          className="mt-[40px] hidden md:flex items-center justify-center transition-opacity duration-300 cursor-pointer"
        >
          <motion.svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M6 9l6 6 6-6" />
          </motion.svg>
        </motion.button>
      </div>
    </section>
  )
}
