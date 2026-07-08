import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PERSONAL } from '../../../constants/data'

const wordVariants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

function AnimatedHeadline({ text }) {
  const words = text.split(' ')
  return (
    <h1 className="font-bold leading-[1.08] tracking-tight text-content-primary text-balance flex flex-wrap justify-center gap-[0.25em]">
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariants}
          initial="hidden"
          animate="visible"
          transition={{
            delay: 0.3 + i * 0.07,
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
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
        {/* Main Headline */}
        <div className="mb-6 max-w-[800px] text-[clamp(2.4rem,5vw,4.5rem)]">
          <AnimatedHeadline text={PERSONAL.headline} />
        </div>

        {/* Subtext */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[600px] space-y-4"
        >
          <p className="text-[16px] text-content-primary leading-relaxed">
            {"I'm "}
            <span className="text-[#8b5cf6] font-medium">{PERSONAL.name}</span>
            {" — I design products that improve user experience and drive business growth."}
          </p>
          <p className="text-[13px] text-content-primary leading-relaxed">
            {PERSONAL.tagline}
          </p>
        </motion.div>

        {/* CTA scroll button */}
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }}
          aria-label="Scroll to projects"
          className="mt-6 group flex flex-col items-center gap-2 text-content-muted hover:text-content-primary transition-colors cursor-none"
        >
          <span className="text-[11px] uppercase tracking-[0.15em] font-semibold">See my work</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="text-accent-purple"
          >
            ↓
          </motion.span>
        </motion.button>
      </div>
    </section>
  )
}
