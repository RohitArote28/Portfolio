import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function CaseStudyButton({ href = '#', label = 'View case study' }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      to={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={`View ${label} case study`}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-[13px] font-medium text-white/90 transition-all duration-300 hover:bg-white/[0.10] hover:border-white/25 hover:text-white"
    >
      {label}
      <motion.span
        animate={isHovered ? { x: 4 } : { x: 0 }}
        transition={{ type: 'spring', stiffness: 350, damping: 12 }}
        className="text-white/60"
      >
        →
      </motion.span>
    </Link>
  )
}


