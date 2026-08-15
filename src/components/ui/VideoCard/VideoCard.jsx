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

  const isContained = (videoSrc && (videoSrc.includes('flowpay'))) ||
    (poster && (poster.includes('flowpay') || poster.includes('flowpay-final-ui') || poster.includes('phone mockup')));

  return (
    <motion.div
      className={`
        group relative overflow-hidden rounded-2xl
        shadow-[0_8px_30px_rgba(255,255,255,0.06)] border border-white/5
        ${className}
      `}
      whileHover={{
        scale: 1.012,
        boxShadow: '0 12px 40px rgba(255,255,255,0.12)',
        borderColor: 'rgba(255,255,255,0.15)',
        transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
      }}
    >
      {/* Aspect ratio container — Native sizing to fit content precisely */}
      <div ref={containerRef} className="relative w-full bg-background-default flex items-center justify-center min-h-[50%]">

        {/* Shimmer Loading Skeleton */}
        {!loaded && !error && (
          <div className="absolute inset-0 z-0 border border-white/5 bg-background-surface animate-pulse" />
        )}

        {videoSrc && shouldLoadVideo && !error ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              width={1600}
              height={900}
              onLoadedMetadata={handleLoaded}
              onCanPlay={handleLoaded}
              onError={handleError}
              className={`relative h-auto aspect-video w-full object-cover outline-none focus:outline-none rounded-2xl ${isContained
                ? 'py-[4%] px-0'
                : 'block scale-[1.01] transform'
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
            className={`relative h-auto w-full outline-none focus:outline-none ${isContained
              ? 'py-[4%] px-0'
              : 'block'
              }`}
          />
        ) : (
          /* Simple gray background placeholder */
          <div className="absolute inset-0 bg-background-default" />
        )}

      </div>
    </motion.div>
  )
}
