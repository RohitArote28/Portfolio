import { motion } from 'framer-motion'

export default function CareplusHeroSection() {
  return (
    <section className="pt-24 md:pt-32 pb-16 relative">
      {/* Soft background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent-primary/15 blur-[100px] pointer-events-none" />
      <div className="container max-w-[800px] text-center flex flex-col items-center gap-3 md:gap-8 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[40px] md:text-[56px] font-semibold leading-[1.07] tracking-[-0.28px] text-content-primary"
        >
          Designing CarePlus
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] max-w-2xl px-4 md:px-0"
        >
          A responsive healthcare website designed to bridge the gap between patients and medical professionals through clarity, efficiency, and trust.
        </motion.p>
      </div>
    </section>
  )
}
