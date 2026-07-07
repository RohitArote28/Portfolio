import { motion } from 'framer-motion'

export default function CareplusHeroSection() {
  return (
    <section className="pt-32 pb-16 bg-[#0a0a0a] relative">
      {/* Soft background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#6b5ecc]/15 blur-[100px] pointer-events-none" />
      <div className="container max-w-[800px] text-center flex flex-col items-center gap-8 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold tracking-tight text-[#6b5ecc] leading-tight whitespace-nowrap"
        >
          Designing CarePlus
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[16px] md:text-[18px] text-[#c4c4c8] leading-relaxed max-w-2xl"
        >
          A responsive healthcare website designed to bridge the gap between patients and medical professionals through clarity, efficiency, and trust.
        </motion.p>
      </div>
    </section>
  )
}
