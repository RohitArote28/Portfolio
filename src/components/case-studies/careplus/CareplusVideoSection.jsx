import { useState } from 'react'
import { motion } from 'framer-motion'

export default function CareplusVideoSection() {
  const [videoError, setVideoError] = useState(false)

  return (
    <section className="pb-24 overflow-hidden mt-8">
      <div className="container max-w-5xl relative">
        {/* Ambient Glow behind video */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#6b5ecc]/10 blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full bg-[#121214] rounded-2xl border border-white/10 overflow-hidden relative z-10 shadow-2xl min-h-[300px] md:min-h-[500px] flex flex-col items-center justify-center"
        >
          {videoError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
              <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[15px] font-medium text-white/70">Video Placeholder</span>
              <span className="text-[13px] opacity-75 mt-2 max-w-[300px]">
                Save your video as <strong className="text-white font-semibold">careplus.mp4</strong> in the <strong className="text-white font-semibold">public</strong> folder to display it here.
              </span>
            </div>
          )}

          {!videoError && (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster="/careplus-final-ui.png"
              className="w-full h-auto object-cover relative z-10"
              onError={() => setVideoError(true)}
              onLoadedData={(e) => { e.currentTarget.parentElement.style.minHeight = 'auto'; }}
            >
              <source src="/careplus.mp4" type="video/mp4" />
            </video>
          )}
        </motion.div>
      </div>
    </section>
  )
}

