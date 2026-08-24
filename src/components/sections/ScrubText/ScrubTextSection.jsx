import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function ScrubTextSection() {
    const containerRef = useRef(null)

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 75%", "center 50%"]
    })

    const text = "I turn complex ideas into simple digital experiences."
    const words = text.split(" ")

    return (
        <section ref={containerRef} className="py-24 md:py-36 relative flex items-center justify-center">
            <div className="container max-w-[1000px] px-6 relative z-10 flex flex-col items-center text-center">
                <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] font-light leading-[1.2] tracking-tight flex flex-wrap justify-center gap-x-[0.25em] gap-y-[0.1em] max-w-[800px]">
                    {words.map((word, i) => {
                        const start = i / words.length
                        const end = start + (1 / words.length)

                        // eslint-disable-next-line react-hooks/rules-of-hooks
                        const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1])
                        // eslint-disable-next-line react-hooks/rules-of-hooks
                        const filter = useTransform(scrollYProgress, [start, end], ["blur(6px)", "blur(0px)"])

                        const isHighlight = word.includes("simple") || word.includes("digital");

                        return (
                            <motion.span
                                key={i}
                                style={{ opacity, filter, willChange: "opacity, filter" }}
                                className={`inline-block ${isHighlight ? "font-serif italic font-normal text-accent-primary" : "text-content-primary"}`}
                            >
                                {word}
                            </motion.span>
                        )
                    })}
                </h2>
            </div>
        </section>
    )
}
