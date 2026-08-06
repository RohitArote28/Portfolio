import { useEffect, useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { RiArrowRightUpLine, RiArrowRightLine, RiRobot2Fill, RiFlashlightFill, RiPenNibFill, RiBrushFill } from 'react-icons/ri'
import { SiFigma, SiMiro, SiFramer, SiHtml5, SiCss } from 'react-icons/si'
import { PERSONAL } from '../../constants/data'
import { getImageDimensions } from '../../utils/imageDimensions'

function ImagePlaceholder({ src, alt, className = "", style = {} }) {
  const [imgError, setImgError] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)
  const filename = src.replace('/', '')
  const dims = getImageDimensions(src)

  useEffect(() => {
    // Reset loaded state when source changes
    setLoaded(false)
    setImgError(false)

    if (imgRef.current && imgRef.current.complete) {
      setLoaded(true)
      if (imgRef.current.parentElement) {
        imgRef.current.parentElement.style.backgroundColor = 'transparent';
      }
    }
  }, [src])

  return (
    <div className={`w-full h-full relative bg-[#0f0f12] flex items-center justify-center image-hover-zoom ${className}`} style={style}>
      {/* Premium minimal shimmer layout when loading */}
      {!loaded && !imgError && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#121214] via-[#1c1c22] to-[#121214] bg-[length:200%_100%] animate-pulse" />
      )}

      {/* Missing Image Placeholder (Visible only on error) */}
      {imgError && (
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
      )}

      {!imgError && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={dims.width}
          height={dims.height}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className={`w-full h-full object-cover relative z-10 transition-opacity duration-300 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onError={() => setImgError(true)}
          onLoad={(e) => {
            setLoaded(true)
            if (e.target.parentElement) {
              e.target.parentElement.style.backgroundColor = 'transparent';
            }
          }}
        />
      )}
    </div>
  )
}

const CAPSULE_MESSAGES = [
  'golden hour never disappoints 🌅',
  'the sky understood the assignment ✨',
  'thinking expensive thoughts 💭',
  'sunset.exe loaded perfectly ☀️',
]

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const [activeCard, setActiveCard] = useState(0) // 0 = Beach Front, 1 = OG Front, 2 = Professional
  const [isSwapping, setIsSwapping] = useState(false)

  // Cursor capsule — zero re-renders on move (direct DOM writes via rAF)
  const [capsuleMessageIndex, setCapsuleMessageIndex] = useState(0)
  const messageIndexRef = useRef(0)
  const imageContainerRef = useRef(null)
  const capsuleRef = useRef(null)
  const rafRef = useRef(null)

  const handleCardClick = () => {
    if (isSwapping) return
    setIsSwapping(true)
    setTimeout(() => {
      setActiveCard(prev => (prev + 1) % 3)
      setIsSwapping(false)
    }, 280)
  }

  const getCardStateClasses = (cardIndex, activeIndex, isSwapping) => {
    if (cardIndex === activeIndex) {
      if (isSwapping) {
        return "-translate-x-[110%] -rotate-[8deg] z-40 opacity-70 scale-95";
      }
      return "translate-x-0 translate-y-0 rotate-0 z-30 group-hover:translate-x-[6px] group-hover:translate-y-[6px] group-hover:rotate-[2deg]";
    }

    // Determine the position in the stack
    const diff = (cardIndex - activeIndex + 3) % 3;
    if (diff === 1) {
      // Middle card
      return "translate-x-[8px] translate-y-[8px] rotate-[4deg] z-20 group-hover:-translate-x-3 group-hover:-translate-y-6 group-hover:-rotate-[2deg]";
    }
    if (diff === 2) {
      // Bottom card
      return "translate-x-[16px] translate-y-[16px] rotate-[8deg] z-10 group-hover:-translate-x-8 group-hover:-translate-y-12 group-hover:-rotate-[5deg]";
    }
  }

  const handleImageMouseEnter = useCallback(() => {
    const nextIndex = (messageIndexRef.current + 1) % CAPSULE_MESSAGES.length
    messageIndexRef.current = nextIndex
    setCapsuleMessageIndex(nextIndex)
    if (capsuleRef.current) capsuleRef.current.style.opacity = '1'
  }, [])

  const handleImageMouseLeave = useCallback(() => {
    if (capsuleRef.current) capsuleRef.current.style.opacity = '0'
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }, [])

  const handleImageMouseMove = useCallback((e) => {
    if (!imageContainerRef.current || !capsuleRef.current) return
    // Capture coords synchronously, apply in rAF for paint-sync smoothness
    const clientX = e.clientX
    const clientY = e.clientY
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      if (!imageContainerRef.current || !capsuleRef.current) return
      const rect = imageContainerRef.current.getBoundingClientRect()
      const x = clientX - rect.left
      const y = clientY - rect.top
      capsuleRef.current.style.transform = `translate(calc(${x}px - 50%), calc(${y}px - 100% - 14px))`
    })
  }, [])

  const focusAreas = [
    { num: '01', title: 'UX Research & Product Strategy' },
    { num: '02', title: 'Interaction Design' },
    { num: '03', title: 'User Interface Design' },
    { num: '04', title: 'Design Systems' },
    { num: '05', title: 'Prototyping & User Flows' },
    { num: '06', title: 'AI-Assisted Product Design' },
  ]

  return (
    <div className="bg-[#080808] min-h-screen text-white pt-32 pb-24 relative overflow-hidden">
      <Helmet>
        <title>About — {PERSONAL.name} | {PERSONAL.title}</title>
        <meta name="description" content={`Read about ${PERSONAL.name} — product designer and computer engineering student.`} />
      </Helmet>

      {/* Scattered Tech Grid Wrapper with Travel/Ripple Light Effect */}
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
              linear-gradient(to right, rgba(255, 255, 255, 1) 1.5px, transparent 1.5px),
              linear-gradient(to bottom, rgba(255, 255, 255, 1) 1.5px, transparent 1.5px)
            `,
            WebkitMaskImage: `
              linear-gradient(to right, rgba(255, 255, 255, 1) 1.5px, transparent 1.5px),
              linear-gradient(to bottom, rgba(255, 255, 255, 1) 1.5px, transparent 1.5px)
            `,
            maskSize: '100px 100px',
            WebkitMaskSize: '100px 100px',
            maskPosition: 'center top',
            WebkitMaskPosition: 'center top',
          }}
        >
          {/* Pulsating Purple Grid Lines (fades after each wave iteration) */}
          <div
            className="absolute inset-0 bg-[#8b5cf6]"
            style={{
              animation: 'gridPulse 8s infinite ease-in-out'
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
                animation: 'ripple 16s infinite cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            {/* Ripple Wave 2 — Light Purple */}
            <div
              className="absolute top-1/2 left-1/2 rounded-full bg-gradient-to-r from-white via-[#c084fc] to-transparent blur-[3px]"
              style={{
                width: '800px',
                height: '800px',
                animation: 'ripple 16s infinite cubic-bezier(0.16, 1, 0.3, 1)',
                animationDelay: '8s',
              }}
            />
          </div>
        </div>
      </div>

      {/* —— 1. Hero Section —— */}
      <section className="relative py-16 md:py-24 border-b border-white/5">
        {/* Background Grid Lines */}
        <div className="absolute inset-0 pointer-events-none select-none opacity-30">
          <div className="absolute top-1/3 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#8b5cf6]/20 to-transparent" />
          <div className="absolute top-2/3 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#8b5cf6]/20 to-transparent" />
          <div className="absolute left-[30%] top-0 h-full w-[1.5px] bg-gradient-to-b from-transparent via-[#8b5cf6]/20 to-transparent" />
          <div className="absolute left-[65%] top-0 h-full w-[1.5px] bg-gradient-to-b from-transparent via-[#8b5cf6]/20 to-transparent" />
        </div>

        <div className="container max-w-[1000px] relative z-10">
          <div className="flex flex-col gap-6">
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ willChange: 'transform, opacity' }}
              className="text-[10px] md:text-[11px] font-bold tracking-[0.3em] text-[#8b5cf6] uppercase block"
            >
              Rohit Arote — About
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              style={{ willChange: 'transform, opacity' }}
              className="text-[clamp(2.3rem,6vw,4.4rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white max-w-[900px] text-balance"
            >
              Designing <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#c084fc] via-[#e9d5ff] to-[#a78bfa] tracking-wide inline-block pb-1">intuitive</span> digital experiences that solve <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#c084fc] via-[#e9d5ff] to-[#a78bfa] tracking-wide inline-block pb-1">real</span> problems
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              style={{ willChange: 'transform, opacity' }}
              className="text-[clamp(1.15rem,2vw,1.38rem)] font-light leading-[1.6] text-white/70 max-w-[850px] mt-2 tracking-tight"
            >
              I'm <span className="text-white font-medium">Rohit Arote</span>, I design <span className="text-white font-medium">UI/UX experiences</span> that improve usability through <span className="text-white/90 font-medium">research</span>, <span className="text-white/90 font-medium">interaction design</span>, and <span className="text-white/90 font-medium">thoughtful visual systems</span>.
            </motion.p>
          </div>
        </div>
      </section>

      {/* —— 2. Bio & Image Section —— */}
      <section className="py-20 md:py-28">
        <div className="container max-w-[1000px]">
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1.5fr] gap-12 md:gap-16 items-start">

            {/* Image Column: Interactive Stacked Cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4 relative w-[85%] max-w-[260px] mx-auto md:w-full md:max-w-none md:mx-0"
            >
              {/* Stacked Container */}
              <div
                ref={imageContainerRef}
                onClick={handleCardClick}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleCardClick() } }}
                onMouseEnter={handleImageMouseEnter}
                onMouseLeave={handleImageMouseLeave}
                onMouseMove={handleImageMouseMove}
                tabIndex={0}
                role="button"
                aria-label={`Profile photo stack — press Enter to cycle. Currently showing: ${activeCard === 0 ? 'outdoor photo' : activeCard === 1 ? 'travel photo' : 'professional photo'}`}
                className="relative w-full aspect-[4/5] group cursor-pointer z-10 select-none pb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple focus-visible:ring-offset-4 focus-visible:ring-offset-[#080808] rounded-2xl"
              >
                {/* Cursor-Following Capsule — position via direct DOM write in rAF, zero re-renders */}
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
                      background: '#9f3edfff',
                      color: '#fff',
                      fontFamily: '"Courier New", Courier, monospace',
                      fontSize: '12px',
                      fontWeight: 600,
                      letterSpacing: '0.04em',
                      padding: '6px 14px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.35)',
                      boxShadow: '0 0 8px rgba(255,255,255,0.25), 0 4px 24px rgba(59,91,219,0.35), 0 1px 4px rgba(0,0,0,0.4)',
                    }}
                  >
                    {CAPSULE_MESSAGES[capsuleMessageIndex]}
                  </span>
                </div>
                {/* Card 1 (Beach Image) */}
                <div
                  className={`absolute inset-0 rounded-2xl border border-white/10 overflow-hidden bg-[#121212] transition-all duration-500 ease-[0.25,1,0.5,1] shadow-2xl will-change-transform ${getCardStateClasses(0, activeCard, isSwapping)}`}
                >
                  <ImagePlaceholder
                    src="/about_beach.webp"
                    alt={`${PERSONAL.name} near the water`}
                  />
                  {/* Subtle Gloss Highlights */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none z-30" />
                </div>

                {/* Card 2 (OG Image / Portfolio Mockup) */}
                <div
                  className={`absolute inset-0 rounded-2xl border border-white/10 overflow-hidden bg-[#121212] transition-all duration-500 ease-[0.25,1,0.5,1] shadow-2xl will-change-transform ${getCardStateClasses(1, activeCard, isSwapping)}`}
                >
                  <ImagePlaceholder
                    src="/about_secondary.webp"
                    alt="Rohit Arote secondary profile display"
                  />
                  {/* Subtle Gloss Highlights */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none z-30" />
                </div>

                {/* Card 3 (Professional Image) */}
                <div
                  className={`absolute inset-0 rounded-2xl border border-white/10 overflow-hidden bg-[#121212] transition-all duration-500 ease-[0.25,1,0.5,1] shadow-2xl will-change-transform ${getCardStateClasses(2, activeCard, isSwapping)}`}
                >
                  <ImagePlaceholder
                    src="/about_third.avif"
                    alt="Some professional shots"
                  />
                  {/* Subtle Gloss Highlights */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none z-30" />
                </div>

              </div>

              <p className="text-[13px] italic text-[#52525b] tracking-wide pl-1 mt-2">
                Click cards to cycle: {activeCard === 0 ? "outside of work, I love spending time near the water" : activeCard === 1 ? "love traveling too" : "some professional shots"}
              </p>
            </motion.div>

            {/* Hello Bio Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6 pt-2"
            >
              <span className="text-[11px] font-bold tracking-[0.25em] text-[#8b5cf6] uppercase">
                Hello
              </span>
              <p className="text-[14px] leading-[1.65] text-[#d4d4d8]">
                I'm {PERSONAL.name.split(' ')[0]}, a self-taught UI/UX Designer and Computer Engineering student passionate about solving real-world problems through thoughtful design.
              </p>
              <p className="text-[14px] leading-[1.65] text-[#d4d4d8]">
                Over the past few years, I've focused on building complete product experiences — from understanding users and defining product strategy to designing polished interfaces and reusable design systems. Every project has helped me strengthen my ability to balance user needs with business goals.
              </p>
              <p className="text-[14px] leading-[1.65] text-[#d4d4d8]">
                My recent work spans AI, social platforms, fintech, and healthcare, where I transform complex workflows into simple, user-centered digital experiences.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ 3. Focus Areas Section Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="py-20 md:py-28 border-t border-white/5 bg-[#0a0a0a]/40">
        <div className="container max-w-[1000px]">
          <div className="flex flex-col gap-10">

            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold tracking-[0.25em] text-[#8b5cf6] uppercase">
                What I Do
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white">
                Focus areas
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 border-t border-white/10">
              {focusAreas.map((area, index) => (
                <motion.div
                  key={area.num}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="flex items-center gap-6 py-6 border-b border-white/5 hover:bg-white/[0.01] transition-colors px-2"
                >
                  <span className="text-[11px] font-mono text-[#52525b] font-bold">
                    {area.num}
                  </span>
                  <span className="text-[15px] font-medium text-[#e4e4e7] tracking-wide">
                    {area.title}
                  </span>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* —— 4. Tools Section —— */}
      <section className="py-20 md:py-24 border-t border-white/5 bg-[#0a0a0a]/60">
        <div className="container max-w-[1000px]">
          <div className="flex flex-col gap-10">

            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold tracking-[0.25em] text-[#8b5cf6] uppercase">
                Arsenal
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white">
                Tools
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 md:gap-4 mt-2">
              {[
                { icons: [{ Icon: SiFigma, color: '#F24E1E' }], label: "Figma (Primary)" },
                { icons: [{ Icon: RiPenNibFill, color: '#FF61F6' }], label: "Adobe XD" },
                { icons: [{ Icon: SiFramer, color: '#0055FF' }], label: "Framer" },
                { icons: [{ Icon: RiFlashlightFill, color: '#FFD700' }], label: "Jitter" },
                { icons: [{ Icon: RiRobot2Fill, color: '#10A37F' }], label: "AI Tools" },
                { icons: [{ Icon: SiMiro, color: '#050038' }], label: "Miro" },
                { icons: [{ Icon: RiBrushFill, color: '#00C4CC' }], label: "Canva" },
                { icons: [{ Icon: SiHtml5, color: '#E34F26' }, { Icon: SiCss, color: '#1572B6' }], label: "HTML5 & CSS3" },
              ].map((pill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="relative overflow-hidden inline-flex items-center gap-3 bg-[#111114] border border-white/10 px-5 py-2.5 rounded-full hover:bg-white/[0.03] hover:border-white/15 transition-colors shadow-sm group"
                >
                  {/* Glass Reflection Shimmer Animation (4s loop) */}
                  <motion.div
                    animate={{
                      x: ['-250%', '350%'],
                    }}
                    transition={{
                      duration: 1.2,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      repeatDelay: 4,
                      delay: idx * 0.15 // Stagger the shine slightly across chips
                    }}
                    className="absolute top-0 bottom-0 left-0 w-[40%] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent skew-x-[-25deg] pointer-events-none z-0"
                  />

                  <div className="relative z-10 flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
                    {pill.icons.map((item, i) => (
                      <item.Icon key={i} size={15} style={{ color: item.color }} />
                    ))}
                  </div>
                  <span className="relative z-10 text-[14px] font-medium text-[#e4e4e7] tracking-wide">
                    {pill.label}
                  </span>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* —— 5. Contact Section —— */}
      <section id="contact" className="py-20 md:py-28 border-t border-white/5">
        <div className="container max-w-[1000px]">
          <div className="flex flex-col gap-6 md:gap-8">
            <span className="text-[10px] font-bold tracking-[0.25em] text-[#8b5cf6] uppercase">
              Contact
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Let's work together
            </h2>
            <a
              href={`mailto:${PERSONAL.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[clamp(1.5rem,5.5vw,3rem)] font-bold text-white tracking-tight hover:text-[#8b5cf6] transition-colors break-words my-2"
            >
              {PERSONAL.email}
            </a>

            <div className="flex flex-wrap items-center gap-6 mt-4">
              <a
                href={`mailto:${PERSONAL.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black font-bold text-xs transition-transform hover:scale-105"
              >
                recruit, or just say hi <RiArrowRightLine size={14} />
              </a>

              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a1a1aa] hover:text-white transition-colors"
              >
                LinkedIn <RiArrowRightUpLine size={13} />
              </a>

              <a
                href={PERSONAL.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a1a1aa] hover:text-white transition-colors"
              >
                Twitter/X <RiArrowRightUpLine size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
