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
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/[0.04] dark:bg-content-primary/[0.06] border border-black/10 dark:border-content-primary/15 text-[13px] font-medium text-content-primary/90 transition-all duration-300 hover:bg-black/[0.06] dark:hover:bg-content-primary/[0.10] hover:border-black/20 dark:hover:border-content-primary/25 hover:text-content-primary"
    >
      {label}
      <motion.span
        animate={isHovered ? { x: 4 } : { x: 0 }}
        transition={{ type: 'spring', stiffness: 350, damping: 12 }}
        className="text-content-primary/60"
      >
        →
      </motion.span>
    </Link>
  )
}


