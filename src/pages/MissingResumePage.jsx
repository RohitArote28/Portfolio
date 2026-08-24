import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { RiFilePdfLine, RiArrowLeftLine } from 'react-icons/ri'
import { Link } from 'react-router-dom'

export default function MissingResumePage() {
  return (
    <div className="bg-background-default min-h-screen text-content-primary pt-32 pb-24 relative overflow-hidden flex flex-col justify-center items-center text-center">
      <Helmet>
        <title>Resume Missing — Rohit Arote</title>
      </Helmet>

      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] max-w-[600px] h-[40vh] pointer-events-none opacity-[0.1] mix-blend-screen">
        <div className="absolute inset-0 bg-[#ef4444] rounded-full blur-[120px]" />
      </div>

      <div className="container max-w-2xl relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-20 h-20 rounded-full bg-background-surface border border-background-border flex items-center justify-center text-[#ef4444] mb-8 shadow-lg"
        >
          <RiFilePdfLine size={32} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold mb-4 tracking-tight"
        >
          Resume Not Found
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-content-secondary text-[16px] leading-relaxed mb-12 max-w-md"
        >
          To fix this, save your resume as <strong className="text-content-primary font-semibold">Rohit_UIUX_Designer_Resume.pdf</strong> and place it directly into the <strong className="text-content-primary font-semibold">public</strong> folder of your project.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-background-surface border border-background-border hover:bg-content-primary hover:text-black transition-all font-medium text-sm"
          >
            <RiArrowLeftLine /> Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
