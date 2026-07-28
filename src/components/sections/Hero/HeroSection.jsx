import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PERSONAL } from '../../../constants/data'

const wordVariants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

function AnimatedHeadline({ text }) {
  const lines = [
    { words: ["Designing", "thoughtful"], startIdx: 0 },
    { words: ["UI/UX", "experiences", "that"], startIdx: 2 },
    { words: ["people", "love", "using."], startIdx: 5 },
  ]

  return (
    <h1 className="font-extrabold leading-[1.06] tracking-[-0.035em] text-white text-balance flex flex-col items-center justify-center gap-y-[0.02em]">
      {lines.map((line, lineIdx) => (
        <div key={lineIdx} className="flex flex-wrap justify-center gap-x-[0.22em] gap-y-[0.02em]">
          {line.words.map((word, wordIdx) => {
            const globalIdx = line.startIdx + wordIdx;
            const isGradient = globalIdx === 1 || globalIdx === 2 || globalIdx === 3 || globalIdx === 6 || globalIdx === 7;
            return (
              <span key={wordIdx} className="inline-block overflow-hidden py-[0.55em] -my-[0.55em] px-[0.18em] -mx-[0.18em]">
                <motion.span
                  initial={{ y: "160%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    delay: 0.15 + globalIdx * 0.05,
                    duration: 0.85,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block leading-[1.12] will-change-transform ${isGradient
                    ? "font-serif italic font-normal tracking-[0.06em] md:tracking-[0.03em] text-transparent bg-clip-text bg-gradient-to-r from-[#c084fc] via-[#e9d5ff] to-[#a78bfa] drop-shadow-[0_0_15px_rgba(167,139,250,0.18)]"
                    : "text-white/95"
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

/**
 * PurpleGlobe
 * ─────────────────────────────────────────────────
 * Canvas-native style: two blurred gradient circles
 * rotating in opposite directions, blurred wrapper.
 *
 * Big   (406px) → gradient 229° → counter-clockwise 10s
 * Small (300px) → gradient 141° → clockwise 12s
 * Wrapper       → blur(10px), opacity 0.6
 */
function PurpleGlobe({ scrollY }) {
  const y = useTransform(scrollY, [0, 500], [0, -60])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <motion.div
      style={{ y, opacity }}
      className="pointer-events-none select-none absolute"
      /* wrapper: blur + reduced opacity, exactly as spec */
      css-note="filter and opacity below match the CSS spec"
    >
      <div
        style={{
          position: 'relative',
          width: 406,
          height: 406,
          filter: 'blur(10px)',
          opacity: 0.6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Big circle — counter-clockwise, 10s (spin-reverse) */}
        <motion.div
          animate={{ rotate: [0, -360] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 406,
            height: 406,
            borderRadius: '50%',
            background: `linear-gradient(
              229deg,
              rgb(223, 122, 254) 13%,
              rgba(201, 110, 240, 0) 35%,
              rgba(164, 92, 219, 0) 64%,
              rgb(129, 74, 200) 88%
            )`,
          }}
        />

        {/* Small circle — clockwise, 12s (spin) */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: `linear-gradient(
              141deg,
              rgb(223, 122, 254) 13%,
              rgba(201, 110, 240, 0) 35%,
              rgba(164, 92, 219, 0) 64%,
              rgb(129, 74, 200) 88%
            )`,
          }}
        />
      </div>
    </motion.div>
  )
}

export default function HeroSection() {
  const containerRef = useRef(null)
  const { scrollY } = useScroll()

  return (
    <section
      ref={containerRef}
      aria-label="Hero introduction"
      className="relative flex min-h-[85vh] md:min-h-screen flex-col justify-center overflow-hidden pt-24 pb-4 md:pb-16"
    >
      {/* ── Rotating Purple Globe ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ top: '-4%' }}>
        <PurpleGlobe scrollY={scrollY} />
      </div>

      <div className="container relative z-10 flex flex-col items-center text-center mt-12">
        {/* Eyebrow Tagline */}
        <motion.span
          initial={{ opacity: 0, letterSpacing: '0.12em', y: -6 }}
          animate={{ opacity: 0.95, letterSpacing: '0.25em', y: 0 }}
          transition={{ delay: 0.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: 'transform, opacity' }}
          className="text-[11px] md:text-[12px] uppercase font-bold text-[#8b5cf6] mb-[0px] block"
        >
          {PERSONAL.tagline}
        </motion.span>

        {/* Main Headline */}
        <div className="mb-[12px] max-w-[850px] text-[clamp(2.3rem,5.5vw,4.6rem)]">
          <AnimatedHeadline text={PERSONAL.headline} />
        </div>

        {/* Subtext */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[720px]"
        >
          <p className="text-[16px] md:text-[18px] text-[#a1a1aa] leading-[1.65] font-light tracking-tight text-balance text-center">
            {"I'm "}
            <span className="text-white font-medium">{PERSONAL.name}</span>
            {" — I design products that improve user experience and drive business growth."}
          </p>
        </motion.div>

        {/* CTA scroll button */}
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }}
          aria-label="Scroll to projects"
          className="mt-[28px] group flex flex-col items-center gap-2.5 transition-colors duration-300 cursor-none"
        >
          <motion.span
            className="text-[11px] uppercase tracking-[0.25em] font-bold text-transparent bg-clip-text"
            style={{
              backgroundImage: 'linear-gradient(90deg, #ffffff 0%, #ffffff 40%, #c084fc 50%, #ffffff 60%, #ffffff 100%)',
              backgroundSize: '200% 100%',
            }}
            animate={{ backgroundPosition: ['200% 0%', '-200% 0%'] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
          >
            Scroll
          </motion.span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="text-white transition-colors duration-300"
          >
            ↓
          </motion.span>
        </motion.button>
      </div>
    </section>
  )
}
