import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'

export default function CaseStudyDots({ sections, accentColor = "#e3dac9" }) {
    const [isVisible, setIsVisible] = useState(false)
    const [activeSectionId, setActiveSectionId] = useState('')
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        const checkVisibility = () => {
            // Find the first content section (usually research)
            const firstSection = document.getElementById(sections[0]?.id)
            if (firstSection) {
                const rect = firstSection.getBoundingClientRect()
                // Arrives when we start scrolling past the hero, i.e., first section enters middle of the viewport
                if (rect.top <= window.innerHeight * 0.6) {
                    setIsVisible(true)
                } else {
                    setIsVisible(false)
                }
            } else {
                setIsVisible(false)
            }
        }

        const handleScroll = () => {
            checkVisibility()

            // Determine which section is currently centered in screen viewport
            let currentActive = ''
            for (const section of sections) {
                const el = document.getElementById(section.id)
                if (el) {
                    const rect = el.getBoundingClientRect()
                    // section is active if it spans the middle area of viewport
                    const triggerPoint = window.innerHeight * 0.4
                    if (rect.top <= triggerPoint && rect.bottom >= triggerPoint) {
                        currentActive = section.id
                        break
                    }
                }
            }
            if (currentActive) {
                setActiveSectionId(currentActive)
            }
        }

        window.addEventListener('scroll', handleScroll)
        // Run initial check
        handleScroll()

        // Robust re-calculation checks to handle page mounting and animations
        const timer1 = setTimeout(handleScroll, 100)
        const timer2 = setTimeout(handleScroll, 600)

        return () => {
            window.removeEventListener('scroll', handleScroll)
            clearTimeout(timer1)
            clearTimeout(timer2)
        }
    }, [sections])

    const scrollToSection = (id) => {
        const el = document.getElementById(id)
        if (el) {
            const headerOffset = 100 // gap for layout navigation header
            const elementPosition = el.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            })
        }
    }

    if (!mounted) return null

    return createPortal(
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 -mt-10 z-[9999] hidden lg:flex flex-col items-center gap-[10px] justify-center"
                >
                    {sections.map((section, index) => {
                        const isActive = activeSectionId === section.id
                        return (
                            <button
                                key={section.id}
                                onClick={() => scrollToSection(section.id)}
                                className="group relative flex items-center justify-center w-6 h-6 focus:outline-none z-10"
                                aria-label={`Scroll to ${section.label}`}
                            >
                                {/* Tooltip */}
                                <div className="absolute right-9 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 scale-95 translate-x-2 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0 transition-all duration-250 ease-out flex items-center select-none">
                                    <div className="bg-background-elevated/90 border border-content-primary/[0.08] backdrop-blur-md px-3 py-1.5 rounded-lg shadow-2xl flex items-center gap-2 whitespace-nowrap">
                                        <span className="text-[11px] font-mono font-bold" style={{ color: accentColor }}>
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <span className="text-[12px] font-medium text-content-primary/90 font-sans tracking-tight">
                                            {section.label}
                                        </span>
                                    </div>
                                </div>

                                {/* Dot Graphic */}
                                <div className="relative w-5 h-5 flex items-center justify-center">
                                    {/* Dynamic ring highlight when active */}
                                    {isActive ? (
                                        <motion.div
                                            layoutId="activeDotRing"
                                            className="absolute w-5 h-5 rounded-full border-2 top-0 left-0 pointer-events-none"
                                            style={{ borderColor: accentColor }}
                                            transition={{ type: "spring", stiffness: 380, damping: 35 }}
                                        />
                                    ) : null}

                                    {/* Smooth inner dot */}
                                    <div
                                        className={`rounded-full transition-all duration-300 ${isActive
                                            ? 'w-1.5 h-1.5'
                                            : 'w-1 h-1 bg-content-primary/40 group-hover:bg-content-primary/80 group-hover:scale-[1.3]'
                                            }`}
                                        style={isActive ? { backgroundColor: accentColor } : {}}
                                    />
                                </div>
                            </button>
                        )
                    })}
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    )
}
