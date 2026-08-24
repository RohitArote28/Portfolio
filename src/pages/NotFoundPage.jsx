import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { RiGhostLine, RiArrowLeftLine } from 'react-icons/ri'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
    return (
        <div className="bg-background-default min-h-screen text-content-primary pt-32 pb-24 relative overflow-hidden flex flex-col justify-center items-center text-center">
            <Helmet>
                <title>404: Not Found — Rohit Arote</title>
            </Helmet>

            {/* Subtle Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] max-w-[600px] h-[40vh] pointer-events-none opacity-[0.05] mix-blend-screen">
                <div className="absolute inset-0 bg-accent-primary rounded-full blur-[120px]" />
            </div>

            <div className="container max-w-2xl relative z-10 flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="w-20 h-20 rounded-full bg-background-surface border border-background-border flex items-center justify-center text-accent-primary mb-8 shadow-glow-sm"
                >
                    <RiGhostLine size={32} />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-4xl md:text-5xl font-bold mb-4 tracking-tight"
                >
                    Page Not Found
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-content-secondary text-[17px] leading-relaxed mb-12 max-w-md"
                >
                    The page you are looking for doesn't exist or has been moved.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-primary text-background-default hover:bg-content-primary transition-colors font-medium text-sm"
                    >
                        <RiArrowLeftLine /> Back to Home
                    </Link>
                </motion.div>
            </div>
        </div>
    )
}
