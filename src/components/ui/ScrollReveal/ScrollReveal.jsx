import { motion } from 'framer-motion'

/**
 * ScrollReveal - Animates child text or HTML elements as they scroll into view.
 * Supports splitting text into words for stagger animations.
 */
export default function ScrollReveal({
    children,
    text,
    variant = 'word', // 'word' | 'fade-up' | 'blur'
    delay = 0,
    duration = 0.65,
    once = true,
    className = ""
}) {

    if (variant === 'word' && text) {
        const words = text.split(' ')

        const containerVariants = {
            hidden: { opacity: 0 },
            visible: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.04,
                    delayChildren: delay,
                }
            }
        }

        const itemVariants = {
            hidden: { opacity: 0, y: 12 },
            visible: {
                opacity: 1,
                y: 0,
                transition: {
                    duration: duration,
                    ease: [0.16, 1, 0.3, 1]
                }
            }
        }

        return (
            <motion.span
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once, margin: "-10% 0px" }}
                className={`inline ${className}`}
            >
                {words.map((word, i) => (
                    <motion.span
                        key={i}
                        variants={itemVariants}
                        className="inline-block mr-[0.22em]"
                        style={{ willChange: 'transform, opacity' }}
                    >
                        {word}
                    </motion.span>
                ))}
            </motion.span>
        )
    }

    // Fallback / standard fade-up or blur reveal on scroll
    const fadeUpVariants = {
        hidden: {
            opacity: 0,
            y: variant === 'blur' ? 0 : 15,
            filter: variant === 'blur' ? 'blur(6px)' : 'none'
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                duration: duration,
                delay: delay,
                ease: [0.16, 1, 0.3, 1]
            }
        }
    }

    return (
        <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once, margin: "-10% 0px" }}
            className={className}
            style={{ willChange: 'transform, opacity, filter' }}
        >
            {children}
        </motion.div>
    )
}
