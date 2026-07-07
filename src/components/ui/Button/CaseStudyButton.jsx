import { Link } from 'react-router-dom'
import { RiArrowRightUpLine } from 'react-icons/ri'

export default function CaseStudyButton({ href = '#', label = 'Case study' }) {
  return (
    <Link
      to={href}
      aria-label={`View ${label} case study`}
      className="inline-flex items-center gap-2 pl-3 pr-1 py-1 rounded-full bg-white text-[12px] font-semibold text-black transition-all hover:bg-white/90 hover:scale-105"
    >
      {label}
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-black/10">
        <RiArrowRightUpLine size={13} />
      </span>
    </Link>
  )
}


