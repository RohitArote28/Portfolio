import { motion } from 'framer-motion'

export default function Tag({ children, index = 0 }) {
  return (
    <span className="relative overflow-hidden inline-block px-3.5 py-1.5 rounded-full border border-background-border bg-background-default text-[11px] font-semibold tracking-wide text-content-primary select-none group">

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
          delay: index * 0.15 // Stagger the shine slightly across tags
        }}
        className="absolute top-0 bottom-0 left-0 w-[40%] bg-gradient-to-r from-transparent via-white/[0.12] to-transparent skew-x-[-25deg] pointer-events-none z-0"
      />

      <span className="relative z-10">{children}</span>
    </span>
  )
}
