import { useRef, useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function VideoCard({ videoSrc, poster, alt, className = '' }) {
  const videoRef = useRef(null)
  const containerRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)
  const [inView, setInView] = useState(false)

  // Use IntersectionObserver to delay video loading until near the viewport
  useEffect(() => {
    if (!containerRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect() // Keep it loaded once it becomes visible
        }
      },
      { rootMargin: '200px' } // Pre-fetch video 200px before scrolling it on-screen
    )
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  // Force play on mount/visibility to ensure autoplay loop works reliably
  useEffect(() => {
    if (inView && videoSrc && videoRef.current) {
      videoRef.current.play().catch(() => { })
    }
  }, [inView, videoSrc])

  const handleLoaded = useCallback(() => {
    setLoaded(true)
    setError(false)
  }, [])

  const handleError = useCallback(() => {
    setError(true)
  }, [])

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
      <div ref={containerRef} className="relative aspect-[16/10] w-full">

        {/* Missing Video Placeholder / Skeleton */}
        {(!loaded || error) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-4 z-0">
            <svg className="w-10 h-10 mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span className="text-[13px] font-medium text-white/70">Missing Video</span>
            <span className="text-[11px] opacity-75 mt-1 max-w-[200px]">
              Save <strong className="text-white font-semibold">{videoSrc ? videoSrc.replace('/', '') : poster?.replace('/', '')}</strong> in the public folder.
            </span>
          </div>
        )}

        {videoSrc && inView ? (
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
              style={{ display: error ? 'none' : 'block' }}
              className={`
                absolute inset-0 h-full w-full object-cover
                transition-opacity duration-500
                ${loaded && !error ? 'opacity-100' : 'opacity-0'}
              `}
              aria-label={alt}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
            {/* Subtle bottom gradient overlay */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-x-0 bottom-0 h-1/3
                bg-gradient-to-t from-background-surface/60 to-transparent
              "
            />
          </>
        ) : poster ? (
          /* Render the mockup image */
          <img
            src={poster}
            alt={alt}
            onLoad={handleLoaded}
            className={`
              absolute inset-0 h-full w-full object-cover
              transition-opacity duration-500
              ${loaded ? 'opacity-100' : 'opacity-0'}
            `}
          />
        ) : (
          /* Premium fallback placeholder */
          <PlaceholderPreview label={alt} />
        )}

        {/* Corner glow on hover */}
        <motion.div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 rounded-2xl
            ring-1 ring-inset ring-accent-purple/0
            transition-all duration-500 group-hover:ring-accent-purple/20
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
