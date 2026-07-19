import { useRef, useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function VideoCard({ videoSrc, poster, alt, className = '', shouldLoadVideo = true, onLoadComplete }) {
  const videoRef = useRef(null)
  const containerRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  // Ensure video starts playing immediately on mount
  useEffect(() => {
    if (videoSrc && videoRef.current && shouldLoadVideo) {
      videoRef.current.play().catch(() => { })
    }
  }, [videoSrc, shouldLoadVideo])

  const handleLoaded = useCallback(() => {
    setLoaded(true)
    setError(false)
    if (onLoadComplete) {
      onLoadComplete()
    }
  }, [onLoadComplete])

  const handleError = useCallback(() => {
    setError(true)
    if (onLoadComplete) {
      onLoadComplete()
    }
  }, [onLoadComplete])

  const isContained = (videoSrc && (videoSrc.includes('youtube') || videoSrc.includes('flowpay'))) ||
    (poster && (poster.includes('youtube') || poster.includes('flowpay') || poster.includes('flowpay-final-ui')));

  return (
    <motion.div
      className={`
        group relative overflow-hidden rounded-2xl
        border border-background-border bg-background-surface
        shadow-card
        ${className}
      `}
      whileHover={{
        scale: 1.012,
        boxShadow: '0 0 0 1px rgba(139,92,246,0.35), 0 0 32px 6px rgba(139,92,246,0.20)',
        transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
      }}
    >
      {/* Aspect ratio container — 16:10 */}
      <div ref={containerRef} className="relative aspect-[16/10] w-full bg-[#121214]">

        {/* Shimmer Loading Skeleton */}
        {!loaded && !error && (
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
        )}

        {videoSrc && shouldLoadVideo && !error ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onLoadedMetadata={handleLoaded}
              onCanPlay={handleLoaded}
              onError={handleError}
              className={`absolute inset-0 h-full w-full ${isContained
                  ? 'object-contain py-[4%] px-0 bg-[#0f0f12]'
                  : 'object-cover'
                }`}
              aria-label={alt}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
            {/* Subtle bottom gradient overlay */}
            {!isContained && (
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-x-0 bottom-0 h-1/3
                  bg-gradient-to-t from-background-surface/60 to-transparent
                  z-10
                "
              />
            )}
          </>
        ) : poster ? (
          /* Render the mockup image */
          <img
            src={poster}
            alt={alt}
            width={800}
            height={450}
            onLoad={handleLoaded}
            className={`absolute inset-0 h-full w-full ${isContained
                ? 'object-contain py-[4%] px-0 bg-[#0f0f12]'
                : 'object-cover'
              }`}
          />
        ) : (
          /* Simple gray background placeholder */
          <div className="absolute inset-0 bg-[#121214]" />
        )}

        {/* Corner glow on hover */}
        <motion.div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 rounded-2xl
            ring-1 ring-inset ring-accent-purple/0
            transition-all duration-500 group-hover:ring-accent-purple/20
            z-30
          "
        />
      </div>
    </motion.div>
  )
}

/** Premium dark placeholder when no video/image is provided */
function PlaceholderPreview({ label }) {
  return (
    <div className="
      relative flex h-full w-full items-center justify-center
      bg-gradient-to-br from-background-elevated via-background-surface to-background-default
      overflow-hidden
    ">
      {/* Decorative grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-[0.04]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Center accent */}
      <div className="relative flex flex-col items-center gap-3 text-center">
        <div
          className="
            h-10 w-10 rounded-full border border-accent-purple/30
            bg-accent-purple/10
            flex items-center justify-center
          "
        >
          <span className="text-accent-purple text-lg" aria-hidden="true">▶</span>
        </div>
        <p className="text-xs text-content-muted">{label}</p>
      </div>
    </div>
  )
}
