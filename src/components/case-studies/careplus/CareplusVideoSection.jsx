import { useState } from 'react'
import { motion } from 'framer-motion'

export default function CareplusVideoSection() {
  const [videoError, setVideoError] = useState(false)
  const [videoLoaded, setVideoLoaded] = useState(false)

  return (
    <section className="pb-16 md:pb-24 overflow-hidden mt-8">
      <div className="container max-w-5xl relative">
        {/* Ambient Glow behind video */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent-primary/10 blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full bg-black/[0.04] dark:bg-white/[0.02] rounded-2xl border border-background-border overflow-hidden relative z-10 shadow-2xl min-h-[300px] md:min-h-[500px] flex flex-col items-center justify-center"
        >
          {/* Shimmer Loading Skeleton */}
          {!videoLoaded && !videoError && (
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
          )}

          {!videoError && (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              className={`w-full h-auto object-cover relative z-10 transition-opacity duration-500 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
              onError={() => setVideoError(true)}
              onLoadedData={(e) => {
                setVideoLoaded(true);
                e.currentTarget.parentElement.style.minHeight = 'auto';
              }}
            >
              <source src="/videos/careplus.mp4" type="video/mp4" />
            </video>
          )}
        </motion.div>
      </div>
    </section>
  )
}

