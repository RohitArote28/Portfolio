import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RiArrowRightUpLine } from 'react-icons/ri'
import { motion } from 'framer-motion'

export default function CaseStudyButton({ href = '#', label = 'Case study' }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      to={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={`View ${label} case study`}
      className="inline-flex items-center gap-2 pl-3 pr-1 py-1 rounded-full bg-white text-[12px] font-semibold text-black transition-all hover:bg-white/90 hover:scale-105"
    >
      {label}
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-black/10">
        <motion.span
          animate={isHovered ? { x: 3, y: -3 } : { x: 0, y: 0 }}
          transition={{ type: 'spring', stiffness: 350, damping: 7 }}
          className="flex items-center justify-center"
        >
          <RiArrowRightUpLine size={13} />
        </motion.span>
      </span>
    </Link>
  )
}


