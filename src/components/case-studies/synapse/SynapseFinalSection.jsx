import { useState } from 'react'
import { motion } from 'framer-motion'

const CAROUSEL_IMAGES = [
  '/synapse-ai-smart-recommendations.webp',
  '/synapse-home-screens-1.webp',
  '/synapse-splash.webp',
  '/synapse-ai-music-discovery.webp',
  '/synapse-collaborative-1.webp',
]

export default function SynapseFinalSection() {
  const [activeIndex, setActiveIndex] = useState(2);

  // Computes the physical 3D properties for each card mathematically
  const getFramerState = (index) => {
    let diff = index - activeIndex;

    // Wrap around for infinite loop feel
    if (diff < -2) diff += 5;
    if (diff > 2) diff -= 5;

    return {
      x: diff === 0 ? "0%" : diff === -1 ? "-75%" : diff === 1 ? "75%" : diff === -2 ? "-130%" : "130%",
      rotateY: 0,
      scale: diff === 0 ? 1 : Math.abs(diff) === 1 ? 0.8 : 0.65,
      zIndex: 50 - Math.abs(diff) * 10,
      opacity: diff === 0 ? 1 : Math.abs(diff) === 1 ? 0.75 : 0.3,
      // Map dimming through a filter to avoid extra DOM nodes for overlays
      filter: diff === 0 ? "brightness(1) blur(0px)" : Math.abs(diff) === 1 ? "brightness(0.6) blur(1px)" : "brightness(0.3) blur(2px)",
    };
  }

  // Master spring physics configuration (Apple UI standard)
  const springConfig = { type: "spring", stiffness: 300, damping: 28, mass: 1 }

  return (
    <section className="py-24 overflow-hidden">
      <div className="container max-w-[1200px] overflow-visible">

        {/* Header */}
        <div className="mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-content-primary font-bold text-3xl mb-3">
            <span className="text-content-primary">05</span> Final UI
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        {/* Final Experience Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mb-12 mx-auto"
        >
          <p className="text-content-secondary text-[15px] md:text-[16px] leading-relaxed">
            The final experience combines AI-powered personalization, immersive visuals, and collaborative listening into a modern music platform designed for everyday use.
          </p>
        </motion.div>

        {/* Apple-Tier Cover Flow Stack (Flat 2D format) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative w-full h-[460px] md:h-[540px] flex items-center justify-center max-w-[1100px] mx-auto mb-16"
        >
          {/* Spatial Glow behind the active element */}
          <div className="absolute inset-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-accent-primary/20 blur-[130px] rounded-full pointer-events-none z-0" />

          {CAROUSEL_IMAGES.map((src, i) => (
            <motion.div
              key={src}
              onClick={() => setActiveIndex(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveIndex(i) }
                if (e.key === 'ArrowLeft') { e.preventDefault(); setActiveIndex(prev => (prev - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length) }
                if (e.key === 'ArrowRight') { e.preventDefault(); setActiveIndex(prev => (prev + 1) % CAROUSEL_IMAGES.length) }
              }}
              tabIndex={0}
              role="button"
              aria-pressed={activeIndex === i}
              aria-label={`Synapse screen ${i + 1} of ${CAROUSEL_IMAGES.length}${activeIndex === i ? ' (active)' : ' — press Enter or use arrow keys'}`}
              // Native CSS reflection for absolute flooring
              style={{
                WebkitBoxReflect: "below 8px linear-gradient(transparent 70%, rgba(255,255,255,0.15))"
              }}
              animate={getFramerState(i)}
              transition={springConfig}
              whileHover={{ scale: getFramerState(i).scale * 1.02, transition: { duration: 0.2 } }}
              className="absolute w-[180px] md:w-[230px] aspect-[1/2.15] rounded-[24px] overflow-hidden cursor-pointer bg-black/[0.04] dark:bg-white/[0.02] border border-background-border will-change-transform shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-content-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background-default"
            >
              <img
                src={src}
                alt={`Synapse app screen ${i + 1}`}
                className="w-full h-full object-cover relative z-10"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none z-20" />
            </motion.div>
          ))}
        </motion.div>

        {/* visionOS Frosted Glassmorphic Pill Button */}
        <div className="w-full flex justify-center -mt-[30px] relative z-50">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href="https://www.figma.com/proto/eIJ5bN6pvw5Hr4mavktbw8/ai-based-music-app?node-id=116-4096&p=f&viewport=3118%2C-1158%2C0.09&t=XixYiM6CCFmgWL6X-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=116%3A4012&page-id=0%3A1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Synapse Prototype in Figma (opens in new tab)"
            className="flex items-center gap-2 bg-content-primary/20 backdrop-blur-xl border border-background-border text-content-primary text-[14px] font-medium px-7 py-3 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:bg-content-primary/20 hover:border-content-primary/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-content-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background-default"
          >
            <span>View Prototype</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </motion.a>
        </div>

      </div>
    </section>
  )
}
