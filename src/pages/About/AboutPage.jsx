import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { RiArrowRightUpLine, RiArrowRightLine } from 'react-icons/ri'
import { PERSONAL } from '../../constants/data'

function ImagePlaceholder({ src, alt, className = "", style = {} }) {
  const [imgError, setImgError] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)
  const filename = src.replace('/', '')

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
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
          <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-[15px] font-medium text-white/70">Missing Image</span>
          <span className="text-[13px] opacity-75 mt-2 max-w-[200px]">
            Save as <strong className="text-white font-semibold">{filename}</strong> in <strong className="text-white font-semibold">public</strong> folder.
          </span>
        </div>
      )}

      {!imgError && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          decoding="async"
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

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const [activeCard, setActiveCard] = useState(0) // 0 = Beach Front, 1 = OG Front
  const [isSwapping, setIsSwapping] = useState(false)

  const handleCardClick = () => {
    if (isSwapping) return
    setIsSwapping(true)
    setTimeout(() => {
      setActiveCard(prev => (prev === 0 ? 1 : 0))
      setIsSwapping(false)
    }, 280) // swap depth half-way through the 550ms transition
  }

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
          <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#8b5cf6]/20 to-transparent" />
          <div className="absolute top-2/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#8b5cf6]/20 to-transparent" />
          <div className="absolute left-[30%] top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-[#8b5cf6]/20 to-transparent" />
          <div className="absolute left-[65%] top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-[#8b5cf6]/20 to-transparent" />
        </div>

        <div className="container max-w-[1000px] relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#8b5cf6] uppercase">
              About
            </span>
            <h1 className="text-[clamp(2.2rem,5.5vw,4.2rem)] font-bold leading-[1.1] tracking-tight text-white max-w-[850px] text-balance">
              Designing intuitive digital experiences that solve real problems
            </h1>
            <p className="text-[15px] md:text-[17px] text-[#a1a1aa] leading-[1.65] max-w-[700px] mt-2">
              {PERSONAL.subline}
            </p>
          </motion.div>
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
              className="flex flex-col gap-4 relative"
            >
              {/* Stacked Container */}
              <div
                onClick={handleCardClick}
                className="relative w-full aspect-[4/5] group cursor-pointer z-10 select-none pb-4"
              >
                {/* Card 1 (Beach Image) */}
                <div
                  className={`absolute inset-0 rounded-2xl border border-white/10 overflow-hidden bg-[#121212] transition-all duration-500 ease-[0.25,1,0.5,1] shadow-2xl ${activeCard === 0
                    ? isSwapping
                      ? "-translate-x-[110%] -rotate-[8deg] z-30 opacity-70 scale-95"
                      : "translate-x-0 translate-y-0 rotate-0 z-20 group-hover:translate-x-[6px] group-hover:translate-y-[6px] group-hover:rotate-[2deg]"
                    : "translate-x-[8px] translate-y-[8px] rotate-[4deg] z-10 group-hover:-translate-x-6 group-hover:-translate-y-12 group-hover:-rotate-[5deg]"
                    }`}
                >
                  <ImagePlaceholder
                    src="/about_beach.jpg"
                    alt={`${PERSONAL.name} near the water`}
                  />
                  {/* Subtle Gloss Highlights */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none z-30" />
                </div>

                {/* Card 2 (OG Image / Portfolio Mockup) */}
                <div
                  className={`absolute inset-0 rounded-2xl border border-white/10 overflow-hidden bg-[#121212] transition-all duration-500 ease-[0.25,1,0.5,1] shadow-2xl ${activeCard === 1
                    ? isSwapping
                      ? "-translate-x-[110%] -rotate-[8deg] z-30 opacity-70 scale-95"
                      : "translate-x-0 translate-y-0 rotate-0 z-20 group-hover:translate-x-[6px] group-hover:translate-y-[6px] group-hover:rotate-[2deg]"
                    : "translate-x-[8px] translate-y-[8px] rotate-[4deg] z-10 group-hover:-translate-x-6 group-hover:-translate-y-12 group-hover:-rotate-[5deg]"
                    }`}
                >
                  <ImagePlaceholder
                    src="/about_secondary.jpg"
                    alt="Rohit Arote secondary profile display"
                  />
                  {/* Subtle Gloss Highlights */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none z-30" />
                </div>

              </div>

              <p className="text-[13px] italic text-[#52525b] tracking-wide pl-1 mt-2">
                Click cards to cycle: {activeCard === 0 ? "outside of work, I love spending time near the water" : "designing premium & high performance digital products"}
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

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ 4. Contact Section Ã¢â€â‚¬Ã¢â€â‚¬ */}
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
