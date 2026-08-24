import { useRef, useState, useCallback, useEffect } from 'react'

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
    <div
      className={`
        group relative rounded-2xl border border-background-border
        ${className}
      `}
    >
      {/* Aspect ratio container */}
      <div ref={containerRef} className="relative w-full bg-background-default flex items-center justify-center aspect-video rounded-2xl">

        {/* Shimmer Loading Skeleton */}
        {!loaded && !error && (
          <div className="absolute inset-0 z-0 border border-background-border bg-background-surface animate-pulse rounded-2xl" />
        )}

        {videoSrc && shouldLoadVideo && !error ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              controls={false}
              onLoadedMetadata={handleLoaded}
              onCanPlay={handleLoaded}
              onError={handleError}
              className={`relative w-full h-auto pointer-events-none outline-none focus:outline-none rounded-2xl ${isContained
                ? 'py-[4%] px-0'
                : 'block'
                }`}
              aria-label={alt}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          </>
        ) : poster ? (
          /* Render the mockup image */
          <img
            src={poster}
            alt={alt}
            width={1600}
            height={900}
            onLoad={handleLoaded}
            className={`relative h-auto w-full outline-none focus:outline-none ${isContained
              ? 'py-[4%] px-0'
              : 'block'
              }`}
          />
        ) : (
          /* Simple gray background placeholder */
          <div className="absolute inset-0 bg-background-default rounded-2xl" />
        )}

      </div>
    </div>
  )
}
