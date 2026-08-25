import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { RiArrowRightLine } from 'react-icons/ri'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import CaseStudyDots from '../../components/ui/CaseStudyDots/CaseStudyDots'
import { getImageDimensions } from '../../utils/imageDimensions'

const youtubeSections = [
  { id: 'research', label: 'Research' },
  { id: 'define', label: 'Define' },
  { id: 'design', label: 'Design' },
  { id: 'testing', label: 'Usability Testing' },
  { id: 'final-ui', label: 'Final Design' },
  { id: 'success', label: 'Validation & Impact' },
  { id: 'next-steps', label: 'Next Steps' }
]

function ImagePlaceholder({ src, lightSrc, alt, className = "", style = {}, noBorder = false, noRadius = false, customRadius = null, disableZoom = false }) {
  const [imgError, setImgError] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const dims = getImageDimensions(src)

  const handleLoad = (e) => {
    setLoaded(true)
    if (e.target.parentElement) {
      e.target.parentElement.style.width = 'fit-content';
      e.target.parentElement.style.margin = '0 auto';
      e.target.parentElement.style.minHeight = 'auto';
      e.target.parentElement.style.backgroundColor = 'transparent';
      if (noBorder) {
        e.target.parentElement.style.border = 'none';
        e.target.parentElement.style.borderColor = 'transparent';
      } else {
        e.target.parentElement.style.borderColor = 'transparent';
        e.target.parentElement.style.border = 'none';
      }
      if (customRadius !== null) {
        e.target.parentElement.style.borderRadius = customRadius;
      } else if (noRadius) {
        e.target.parentElement.style.borderRadius = '0px';
      }
    }
  }

  return (
    <div
      className={`w-full min-h-[300px] md:min-h-[500px] overflow-hidden relative bg-black/[0.04] dark:bg-white/[0.02] flex items-center justify-center ${disableZoom ? '' : 'image-hover-zoom'} ${className}`}
      style={{
        borderRadius: customRadius !== null ? customRadius : (noRadius ? '0px' : '16px'),
        border: noBorder ? 'none' : '1px solid rgba(255, 255, 255, 0.05)',
        ...style
      }}
    >
      {/* Premium minimal shimmer layout when loading */}
      {!loaded && !imgError && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#121214] via-[#1c1c22] to-[#121214] bg-[length:200%_100%] animate-pulse" />
      )}

      {!imgError && (
        <>
          <img
            src={src}
            alt={alt}
            width={dims.width}
            height={dims.height}
            className={`max-w-full max-h-[70vh] md:max-h-[800px] w-auto h-auto object-contain relative z-10 transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'} ${lightSrc ? 'hidden dark:block' : 'block'}`}
            onError={() => setImgError(true)}
            onLoad={handleLoad}
          />
          {lightSrc && (
            <img
              src={lightSrc}
              alt={alt}
              width={dims.width}
              height={dims.height}
              className={`max-w-full max-h-[70vh] md:max-h-[800px] w-auto h-auto object-contain relative z-10 transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'} block dark:hidden`}
              onError={() => setImgError(true)}
              onLoad={handleLoad}
            />
          )}
        </>
      )}
    </div>
  )
}

function SimulatedLiveMessage({ delayIndex, isMe, avatarElement, children, infiniteTyping = false }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10%" })
  const [phase, setPhase] = useState("hidden")

  useEffect(() => {
    if (!isInView) return
    const startDelay = delayIndex * 1500
    const t1 = setTimeout(() => setPhase("typing"), startDelay)

    if (infiniteTyping) return () => clearTimeout(t1)

    const t2 = setTimeout(() => setPhase("msg"), startDelay + 1100)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [isInView, delayIndex, infiniteTyping])

  return (
    <div ref={ref} className="w-full flex flex-col pointer-events-none">
      {phase === "hidden" && <div className="h-0 opacity-0 overflow-hidden" />}

      {phase === "typing" && (
        <motion.div initial={{ opacity: 0, scale: 0.8, y: 10, originX: isMe ? 1 : 0, originY: 1 }} animate={{ opacity: 1, scale: 1, y: 0 }} className={`flex ${isMe ? 'justify-end' : 'justify-start'} gap-2 max-w-[85%] ${isMe ? 'self-end' : 'self-start'}`}>
          {!isMe && avatarElement}
          <div
            className={isMe ? "bg-gradient-to-tr from-indigo-500 to-purple-600" : ""}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "13px 18px",
              backgroundColor: isMe ? undefined : "#26262A",
              borderRadius: isMe ? "22px 22px 6px 22px" : "22px 22px 22px 6px",
              boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
              height: "40px"
            }}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.35, 1, 0.35], y: [0, -4, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: isMe ? "rgba(255, 255, 255, 0.85)" : "#8E8E93",
                  display: "inline-block",
                  willChange: "transform, opacity"
                }}
              />
            ))}
          </div>
          {isMe && avatarElement}
        </motion.div>
      )}

      {phase === "msg" && (
        <motion.div initial={{ opacity: 0, scale: 0.9, y: 5, originX: isMe ? 1 : 0, originY: 1 }} animate={{ opacity: 1, scale: 1, y: 0 }} className={`flex ${isMe ? 'justify-end' : 'justify-start'} gap-2 max-w-[85%] ${isMe ? 'self-end' : 'self-start'} pointer-events-auto`}>
          {!isMe && avatarElement}
          {children}
          {isMe && avatarElement}
        </motion.div>
      )}
    </div>
  )
}

export default function YoutubeReimaginedPage() {
  const [videoError, setVideoError] = useState(false)
  const [videoLoaded, setVideoLoaded] = useState(false)

  const finalDesignRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: finalDesignRef,
    offset: ["start 95%", "center center"] // Triggers continuously from when the top enters viewport until it hits the center
  })

  // Smooth cinematic transforms
  const rotateX = useTransform(scrollYProgress, [0, 1], [35, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1])
  const y = useTransform(scrollYProgress, [0, 1], [120, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [0.1, 1, 1])
  const boxShadow = useTransform(
    scrollYProgress,
    [0, 1],
    ["0px 4px 20px rgba(0,0,0,0.8)", "0px 25px 60px rgba(248,113,113,0.15)"] // Glows red when flat
  )

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])



  return (
    <div className=" min-h-screen text-content-primary pt-24 md:pt-32 pb-0 relative overflow-hidden">
      <CaseStudyDots sections={youtubeSections} accentColor="#e3dac9" />
      <Helmet>
        <title>Youtube Reimagined — Case Study | Rohit Arote</title>
        <meta name="description" content="A bold, modern redesign of YouTube focusing on minimalism, ambient modes, and unified media consumption." />
      </Helmet>

      {/* ── 1. Hero Title Section ── */}
      <section className="pt-16 pb-8 relative">
        {/* Orange Glow */}
        <div className="container max-w-[1000px] text-center flex flex-col items-center gap-3 md:gap-4 relative z-10">
          <span className="text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0] text-content-secondary">
            Case Study
          </span>
          <h1 className="text-[40px] md:text-[56px] font-semibold leading-[1.07] tracking-[-0.28px] text-content-primary my-4">
            Reimagining YouTube
          </h1>
          <p className="text-content-secondary text-[18px] md:text-[28px] font-normal leading-[1.14] tracking-[0.196px] max-w-xl">
            Redesigned the YouTube experience by improving comment discovery, moderation, and community engagement through AI-assisted features.
          </p>
        </div>
      </section>

      {/* ── 2. Meta Details Grid ── */}
      <section className="py-5 md:py-8">
        <div className="container max-w-[1000px]">
          <div className="flex flex-col mb-6 md:mb-10">
            <span className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0] mb-2">
              PROJECT OVERVIEW
            </span>
            <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary">
              Work overview
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-5 flex flex-col gap-1">
              <span className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]">Role</span>
              <span className="text-[14px] text-content-primary font-[600] leading-[1.29] tracking-[-0.224px]">UI/UX Designer</span>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-5 flex flex-col gap-1">
              <span className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]">Duration</span>
              <span className="text-[14px] text-content-primary font-[600] leading-[1.29] tracking-[-0.224px]">4 Weeks</span>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-5 flex flex-col gap-1">
              <span className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]">Platform</span>
              <span className="text-[14px] text-content-primary font-[600] leading-[1.29] tracking-[-0.224px]">Website</span>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-5 flex flex-col gap-1">
              <span className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]">Tools</span>
              <span className="text-[14px] text-content-primary font-[600] leading-[1.29] tracking-[-0.224px]">Figma, Miro</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Hero Video Mockup ── */}
      <section className="pb-16 md:pb-24">
        <div className="container max-w-[1000px]">
          <div className="w-full relative shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-[18px] md:rounded-[18px] border border-background-border">

            {/* Shimmer Loading Skeleton */}
            {!videoLoaded && !videoError && (
              <div className="absolute inset-0 z-0 bg-background-elevated animate-pulse aspect-video rounded-[18px] md:rounded-[18px]" />
            )}

            {!videoError && (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                disablePictureInPicture
                controls={false}
                className={`w-full h-auto pointer-events-none block object-cover relative z-10 transition-opacity duration-500 rounded-[18px] md:rounded-[18px] ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
                onError={() => setVideoError(true)}
                onLoadedData={(e) => {
                  setVideoLoaded(true);
                }}
              >
                <source src="/videos/youtube.mp4" type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Research Section Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section id="research" className="py-16 md:py-24 border-t border-background-border">
        <div className="container max-w-[1150px]">

          {/* Header */}
          <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
            <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
            <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
              <span className="text-accent-primary">01</span> Research
            </h2>
            <div className="h-[1px] w-full bg-content-primary/20" />
          </div>

          {/* Intro text */}
          <p className="text-[18px] md:text-[28px] font-normal leading-[1.14] tracking-[0.196px] text-content-secondary mb-12 md:mb-16 max-w-5xl">
            Analyzed YouTube's current experience to identify friction across discovery, engagement, comments, subscriptions, and navigation.
          </p>

          {/* Pain-point cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-12 md:mb-16">
            {[
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                ),
                title: 'Discovering Relevant Content',
                desc: 'Algorithm fatigue often hides niche content users actually enjoy.',
              },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                ),
                title: 'Managing Comment Sections',
                desc: 'Linear threading makes it impossible to follow high-value discussions.',
              },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
                title: 'Communicating with Creators',
                desc: 'Limited direct interaction tools beyond standard likes and shares.',
              },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                  </svg>
                ),
                title: 'Finding Watched Content',
                desc: 'History management feels cluttered and hard to navigate quickly.',
              },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 2H8M12 2v5" />
                  </svg>
                ),
                title: 'Organizing Subscriptions',
                desc: 'No native way to categorize or group followed channels.',
              },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                ),
                title: 'Navigating Formats',
                desc: 'Shorts, Live, and VODs clash in a single confusing stream.',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-black/[0.04] dark:bg-white/[0.02] rounded-xl py-3 px-4 md:py-4 md:px-8 flex flex-col gap-3 border-l-[3px] border-l-[#e3dac9] border border-background-border"
              >
                <div className="text-accent-primary text-xl mb-1">
                  {card.icon}
                </div>
                <div>
                  <h4 className="text-content-primary font-semibold text-[15px] mb-2">{card.title}</h4>
                  <p className="text-content-secondary text-[13px] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Research Approach */}
          <div className="mt-32 flex flex-col items-center">
            <h3 className="text-content-primary font-medium text-[22px] mb-6 md:mb-8 text-center">Research Approach</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 max-w-2xl w-full px-4">
              {[
                'Competitive analysis',
                'UX heuristic review',
                'Existing platform audit',
                'Community feedback analysis',
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="py-2.5 px-4 md:px-6 rounded-2xl bg-black/[0.04] dark:bg-white/[0.02] border border-background-border text-center text-content-primary/80 text-[14.5px] shadow-sm tracking-wide"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Key Takeaways Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="py-16 md:py-24 border-t border-background-border ">
        <div className="container max-w-[1000px]">

          {/* Centered heading */}
          <h2 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-content-primary text-center mb-14">
            Key Takeaways
          </h2>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 max-w-4xl mx-auto px-4">

            {/* Creator column */}
            <div className="flex flex-col items-center w-full">
              <div className="flex flex-col items-center mb-6 md:mb-10 w-full">
                <span className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-accent-primary mb-4">Creator</span>
                <div className="w-[1.5px] h-6 bg-content-primary/60"></div>
              </div>
              <div className="flex justify-center w-full">
                <ul className="space-y-6 text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] flex flex-col items-start">
                  {[
                    'Limited ways to build meaningful relationships with viewers.',
                    'Community interactions are fragmented across features.',
                    'Channel pages lack engagement-focused experiences.',
                  ].map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span>{i + 1})</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* User column */}
            <div className="flex flex-col items-center w-full">
              <div className="flex flex-col items-center mb-6 md:mb-10 w-full">
                <span className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-accent-primary mb-4">User</span>
                <div className="w-[1.5px] h-6 bg-content-primary/60"></div>
              </div>
              <div className="flex justify-center w-full">
                <ul className="space-y-6 text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] flex flex-col items-start">
                  {[
                    'Valuable comments are difficult to discover.',
                    'Content discovery lacks personalization.',
                    'Subscriptions become difficult to manage.',
                    'Navigation between formats feels disconnected.',
                  ].map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span>{i + 1})</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Define Section Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section id="define" className="py-16 md:py-24 border-t border-background-border ">
        <div className="container max-w-[1000px]">

          {/* Header */}
          <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
            <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
            <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
              <span className="text-accent-primary">02</span> Define
            </h2>
            <div className="h-[1px] w-full bg-content-primary/20" />
          </div>

          {/* Problem Statement */}
          <div className="flex justify-center mb-20">
            <h3 className="text-[21px] md:text-[28px] font-normal leading-[1.14] tracking-[0.196px] text-content-primary text-center max-w-[800px]">
              How might we redesign YouTube to create stronger creator-audience relationships while improving content discovery and reducing information overload?
            </h3>
          </div>

          {/* Existing UI Screenshots */}
          <div className="w-full flex flex-col md:flex-row gap-3 md:gap-8 justify-center mb-24 max-w-[1100px] mx-auto">
            {/* Existing Home Screen */}
            <div className="flex flex-col gap-3 md:gap-4 w-full">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" />
                <span className="text-[13px] font-bold text-content-primary tracking-wide">Existing home screen</span>
              </div>
              <ImagePlaceholder
                src="/yt_existing_home.webp"
                alt="Existing YouTube Home Screen"
                className="!min-h-0 md:!min-h-0"
                style={{ aspectRatio: '591/333' }}
                customRadius="8px"
              />
            </div>

            {/* Existing Comment Section */}
            <div className="flex flex-col gap-3 md:gap-4 w-full">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" />
                <span className="text-[13px] font-bold text-content-primary tracking-wide">Existing comment section</span>
              </div>
              <ImagePlaceholder
                src="/yt_existing_comments.webp"
                alt="Existing YouTube Comment Section"
                className="!min-h-0 md:!min-h-0"
                style={{ aspectRatio: '588/331' }}
                customRadius="8px"
              />
            </div>
          </div>

          {/* Journey Diagram */}
          <div className="w-full flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">

            {/* Current Journey */}
            <div className="flex flex-col gap-3 md:gap-6 max-w-[280px]">
              <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-[18px] p-5 md:p-8 flex flex-col items-center text-center shadow-lg">
                <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary mb-6">Current Journey</h4>
                <div className="flex flex-col items-center gap-3">
                  <span className="text-[15px] text-content-secondary">Search</span>
                  <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                  <span className="text-[15px] text-content-secondary">Watch</span>
                  <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                  <span className="text-[15px] text-content-secondary">Comment</span>
                  <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                  <span className="text-[15px] text-content-secondary">Leave Platform</span>
                </div>
              </div>
              <p className="text-[12px] text-content-secondary leading-relaxed">
                (Users primarily consume content and leave the platform without engaging with creators or communities.)
              </p>
            </div>

            {/* Right Arrow */}
            <div className="hidden md:flex text-content-primary/80">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>

            {/* Down Arrow for mobile */}
            <div className="flex md:hidden text-content-primary/80">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>

            {/* Proposed Journey */}
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-[18px] p-5 md:p-8 flex flex-col items-center text-center shadow-lg min-w-[280px]">
              <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary mb-6">Proposed Journey</h4>
              <div className="flex flex-col items-center gap-3">
                <span className="text-[15px] text-content-secondary">Search</span>
                <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-content-secondary">Watch</span>
                <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-content-secondary">Discover</span>
                <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-content-secondary">Join Creator<br />Conversation</span>
                <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-content-secondary">Follow Community</span>
                <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-content-secondary">Return Regularly</span>
              </div>
            </div>

          </div>

          {/* Journey Diagram Breakdown */}
          <div className="w-full flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 mt-20 md:mt-32">

            {/* Proposed Journey (Left Side) */}
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-[18px] p-5 md:p-8 flex flex-col items-center text-center shadow-lg min-w-[280px]">
              <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary mb-6">Proposed Journey</h4>
              <div className="flex flex-col items-center gap-3">
                <span className="text-[15px] text-content-secondary">Search</span>
                <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-content-secondary">Watch</span>
                <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-content-secondary">Discover</span>
                <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-content-secondary">Join Creator<br />Conversation</span>
                <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-content-secondary">Follow Community</span>
                <span className="text-accent-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-content-secondary">Return Regularly</span>
              </div>
            </div>

            {/* Right Arrow */}
            <div className="hidden md:flex text-content-primary/80 shrink-0">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>

            {/* Down Arrow for mobile */}
            <div className="flex md:hidden text-content-primary/80 shrink-0">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>

            {/* Explanations List (Right Side) */}
            <div className="flex flex-col gap-3 md:gap-8 max-w-[600px]">
              {[
                { title: 'Search :', desc: 'AI-powered search helps users discover relevant content through contextual suggestions and smart filtering.' },
                { title: 'Watch :', desc: 'A cleaner viewing experience encourages deeper engagement with content.' },
                { title: 'Discover :', desc: 'Personalized recommendations surface creators, discussions, and videos aligned with user interests.' },
                { title: 'Join Creator Conversation :', desc: 'Direct messaging enables meaningful interactions between creators and audiences.' },
                { title: 'Follow Community :', desc: 'Community-focused features help users stay connected with creators and ongoing discussions.' },
                { title: 'Return Regularly :', desc: 'Improved discovery and engagement encourage long-term retention and repeat visits.' },
              ].map((item, i) => (
                <p key={i} className="text-[13px] md:text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
                  <span className="font-bold text-accent-primary mr-1.5">{item.title}</span>
                  {item.desc}
                </p>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ 03 Design Intro Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section id="design" className="py-16 md:py-24 border-t border-background-border">
        <div className="container max-w-[1000px]">

          {/* Header */}
          <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
            <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
            <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
              <span className="text-accent-primary">03</span> Design
            </h2>
            <div className="h-[1px] w-full bg-content-primary/20" />
          </div>

          {/* Text Block */}
          <div className="flex flex-col gap-10 max-w-[850px]">
            <p className="text-[13px] md:text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
              Using insights gathered during research, I redesigned key touchpoints across discovery, communication, and community engagement.
            </p>

            {/* Low-Fidelity Wireframes */}
            <div className="flex flex-col gap-2">
              <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary">Low-Fidelity Wireframes</h4>
              <p className="text-[13px] md:text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
                Before detailing high-fidelity components, I constructed low-fidelity wireframes to visualize structural changes. This allowed me to map user options, refine the comments display flow, and optimize search filter placement.
              </p>
            </div>

            <div className="w-full flex justify-center mt-2 max-w-[1100px] mx-auto">
              <ImagePlaceholder
                src="/youtube-low-fidelity-wireframe.webp"
                alt="YouTube low fidelity wireframes"
                noBorder={true}
              />
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary">Search Experience Redesign</h4>
              <p className="text-[13px] md:text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
                The original search experience focused primarily on keyword matching. <br className="hidden sm:block" />
                The redesign introduces smart filters, contextual suggestions, and <br className="hidden sm:block" />
                category-based discovery to help users find relevant content faster.
              </p>
            </div>
          </div>

          {/* Search Experience Mockup */}
          <div className="w-full flex justify-center mt-9 md:mt-16 max-w-[1100px] mx-auto">
            <ImagePlaceholder
              src="/yt_design_search.webp"
              lightSrc="/yt_design_search light.avif"
              alt="Search experience redesign annotated mockup"
              noBorder={true}
              disableZoom={true}
            />
          </div>

          {/* Comment Section Mockup */}
          <div className="mt-20 md:mt-32 w-full max-w-[1100px] mx-auto">
            <h3 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-content-primary md:text-[28px] mb-2">Comment section</h3>
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] leading-relaxed mb-6 max-w-2xl">
              Redesigned the interaction model for comments to categorize insights, segment feedback, and surface valuable conversations over generic top-level replies.
            </p>
            <div className="w-full flex justify-center">
              <ImagePlaceholder
                src="/yt_design_comments_redesign.webp"
                alt="Comment section mockup"
                disableZoom={true}
              />
            </div>
          </div>

          {/* Direct Messages Mockup */}
          <div className="mt-20 md:mt-32 w-full max-w-[1100px] mx-auto">
            <h3 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-content-primary md:text-[28px] mb-2">Direct Messages</h3>
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] leading-relaxed mb-6 md:mb-10 max-w-2xl">
              Users often rely on external platforms to communicate with creators. Direct messaging creates a dedicated channel for meaningful interactions and community building.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 max-w-[950px] mx-auto w-full">

              {/* Panel 1: Messages List */}
              <div className="bg-black/[0.04] dark:bg-white/[0.02] rounded-[18px] border border-background-border overflow-hidden flex flex-col h-[620px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                {/* Header */}
                <div className="px-4 md:px-6 py-5 flex justify-between items-center border-b border-content-primary/[0.04]">
                  <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary">Direct messages</h4>
                  <span className="text-content-secondary text-[13px] hover:text-content-primary cursor-pointer transition-colors">2 requests &gt;</span>
                </div>

                {/* Search */}
                <div className="px-4 md:px-6 py-3">
                  <div className="bg-background-default/30 border border-content-primary/[0.05] rounded-full flex items-center px-4 py-2.5">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                    <input type="text" placeholder="search messages" className="bg-transparent text-[14px] text-content-primary placeholder:text-[#6b7280] outline-none w-full" readOnly />
                  </div>
                </div>

                {/* Chat List */}
                <div className="flex-1 overflow-hidden flex flex-col px-2 py-2 gap-1 pb-4">

                  {/* Item: YouTube (Active) */}
                  <div className="flex items-center gap-3 px-4 py-3 rounded-[18px] bg-content-primary/[0.06] transition-colors cursor-pointer relative mt-1 mb-1 shadow-inner">
                    <div className="w-[42px] h-[42px] rounded-full bg-[#111111] flex items-center justify-center shrink-0 border border-background-border shadow-inner">
                      {/* generic red play icon */}
                      <div className="w-5 h-4 bg-red-600 rounded-[4px] relative flex items-center justify-center shadow-lg"><div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-white border-b-[4px] border-b-transparent ml-0.5"></div></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h5 className="text-content-primary font-medium text-[14px] truncate">Youtube</h5>
                        <span className="text-accent-primary text-[12px] truncate ml-2">4h ago</span>
                      </div>
                      <div className="flex justify-between items-center mt-0.5">
                        <p className="text-[#d4d4d8] text-[13px] truncate font-medium">Send the Figma. The team wants this.</p>
                        <div className="w-2 h-2 rounded-full bg-accent-primary shrink-0 ml-2 shadow-[0_0_8px_rgba(248,113,113,0.8)]"></div>
                      </div>
                    </div>
                  </div>

                  {/* Item: Aria Tanaka */}
                  <div className="flex items-center gap-3 px-4 py-3 rounded-[18px] hover:bg-content-primary/[0.03] transition-colors cursor-pointer group">
                    <div className="w-[42px] h-[42px] rounded-full bg-blue-900/60 flex items-center justify-center shrink-0 border border-background-border">
                      <span className="text-blue-100 font-semibold text-[15px]">A</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h5 className="text-content-primary font-medium text-[14px] truncate">Aria Tanaka</h5>
                        <span className="text-content-secondary text-[12px] truncate ml-2">15m ago</span>
                      </div>
                      <p className="text-content-secondary text-[13px] truncate">This looks smoother than YouTube itself bro 😆🔥</p>
                    </div>
                  </div>

                  {/* Item: Vikram Rao */}
                  <div className="flex items-center gap-3 px-4 py-3 rounded-[18px] hover:bg-content-primary/[0.03] transition-colors cursor-pointer group">
                    <div className="w-[42px] h-[42px] rounded-full bg-orange-900/60 flex items-center justify-center shrink-0 border border-background-border">
                      <span className="text-orange-100 font-semibold text-[15px]">V</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h5 className="text-content-primary font-medium text-[14px] truncate">Vikram Rao</h5>
                        <span className="text-content-secondary text-[12px] truncate ml-2">1h ago</span>
                      </div>
                      <p className="text-content-secondary text-[13px] truncate">Your player redesign solves 3 of our biggest UX iss...</p>
                    </div>
                  </div>

                  {/* Item: Vikram */}
                  <div className="flex items-center gap-3 px-4 py-3 rounded-[18px] hover:bg-content-primary/[0.03] transition-colors cursor-pointer group">
                    <div className="w-[42px] h-[42px] rounded-full bg-[#1e293b] flex items-center justify-center shrink-0 overflow-hidden border border-background-border">
                      <span className="text-content-primary font-serif font-bold text-lg">V</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h5 className="text-content-primary font-medium text-[14px] truncate">Vikram</h5>
                        <span className="text-content-secondary text-[12px] truncate ml-2">2m ago</span>
                      </div>
                      <p className="text-content-secondary text-[13px] truncate">The micro-animations are insanely clean</p>
                    </div>
                  </div>

                  {/* Item: Ethan */}
                  <div className="flex items-center gap-3 px-4 py-3 rounded-[18px] hover:bg-content-primary/[0.03] transition-colors cursor-pointer">
                    <div className="w-[42px] h-[42px] rounded-full bg-emerald-900 flex items-center justify-center shrink-0 overflow-hidden border border-background-border">
                      <span className="text-content-primary text-[13px] font-bold">E</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h5 className="text-content-primary font-medium text-[14px] truncate">Ethan</h5>
                        <span className="text-content-secondary text-[12px] truncate ml-2">Yesterday</span>
                      </div>
                      <p className="text-content-secondary text-[13px] truncate">Comment sorting is a huge improvement. Well done.</p>
                    </div>
                  </div>

                  {/* Item: Maya */}
                  <div className="flex items-center gap-3 px-4 py-3 rounded-[18px] hover:bg-content-primary/[0.03] transition-colors cursor-pointer">
                    <div className="w-[42px] h-[42px] rounded-full bg-amber-900 flex items-center justify-center shrink-0 overflow-hidden border border-background-border">
                      <span className="text-content-primary text-[13px] font-bold">M</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h5 className="text-content-primary font-medium text-[14px] truncate">Maya</h5>
                        <span className="text-content-secondary text-[12px] truncate ml-2">Oct 12</span>
                      </div>
                      <p className="text-content-secondary text-[13px] truncate">That Shorts hover motion is extremely smart.</p>
                    </div>
                  </div>

                </div>
              </div>


              {/* Panel 2: Chat View */}
              <div className="bg-black/[0.04] dark:bg-white/[0.02] rounded-[18px] border border-background-border overflow-hidden flex flex-col h-[620px] shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative">

                {/* Header */}
                <div className="px-5 py-4 flex justify-between items-center bg-black/[0.04] dark:bg-white/[0.02] border-b border-content-primary/[0.04] relative z-10 shrink-0 border border-background-border">
                  <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-content-secondary"><path d="m15 18-6-6 6-6" /></svg>
                    <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary">Youtube</h4>
                  </div>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-content-secondary cursor-pointer hover:text-content-primary transition-colors"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-hidden px-5 py-4 md:py-6 flex flex-col gap-5">
                  {/* Me bubble 1 */}
                  <SimulatedLiveMessage
                    delayIndex={0}
                    isMe={true}
                    avatarElement={<div className="w-8 h-8 rounded-full bg-gray-200 shrink-0 border border-background-border flex items-center justify-center overflow-hidden self-end shadow-sm"><img src="/about_third.avif" className="w-full h-full object-cover" alt="Me" /></div>}
                  >
                    <div className="bg-gradient-to-tr from-indigo-500 to-purple-600 text-content-primary text-[13.5px] px-4 py-2.5 rounded-[18px] rounded-tr-[4px] shadow-sm">
                      Hey YouTube 👋
                    </div>
                  </SimulatedLiveMessage>

                  {/* Them bubble 1 */}
                  <SimulatedLiveMessage
                    delayIndex={1}
                    isMe={false}
                    avatarElement={<div className="w-8 h-8 rounded-full bg-[#111111] shrink-0 border border-background-border flex items-center justify-center overflow-hidden self-end shadow-sm"><div className="w-3.5 h-3 bg-red-600 rounded-[2px] relative flex items-center justify-center"><div className="w-0 h-0 border-t-[2px] border-t-transparent border-l-[3px] border-l-white border-b-[2px] border-b-transparent ml-0.5"></div></div></div>}
                  >
                    <div className="bg-content-primary/[0.08] text-content-primary text-[13.5px] px-4 py-2.5 rounded-[18px] rounded-tl-[4px] shadow-sm flex items-center gap-1.5 leading-relaxed">
                      Saw your redesign concept. This is impressive. <span className="text-green-500 ml-1">✅</span>
                    </div>
                  </SimulatedLiveMessage>

                  {/* Me bubble 2 */}
                  <SimulatedLiveMessage
                    delayIndex={2}
                    isMe={true}
                    avatarElement={<div className="w-8 h-8 rounded-full bg-gray-200 shrink-0 border border-background-border flex items-center justify-center overflow-hidden self-end shadow-sm"><img src="/about_third.avif" className="w-full h-full object-cover" alt="Me" /></div>}
                  >
                    <div className="bg-gradient-to-tr from-indigo-500 to-purple-600 text-content-primary text-[13.5px] px-4 py-2.5 rounded-[18px] rounded-tr-[4px] shadow-sm">
                      I reworked the watch page and comments.
                    </div>
                  </SimulatedLiveMessage>

                  {/* Them bubble 2 */}
                  <SimulatedLiveMessage
                    delayIndex={3}
                    isMe={false}
                    avatarElement={<div className="w-8 h-8 rounded-full bg-[#111111] shrink-0 border border-background-border flex items-center justify-center overflow-hidden self-end shadow-sm"><div className="w-3.5 h-3 bg-red-600 rounded-[2px] relative flex items-center justify-center"><div className="w-0 h-0 border-t-[2px] border-t-transparent border-l-[3px] border-l-white border-b-[2px] border-b-transparent ml-0.5"></div></div></div>}
                  >
                    <div className="bg-content-primary/[0.08] text-content-primary text-[13.5px] px-4 py-2.5 rounded-[18px] rounded-tl-[4px] shadow-sm leading-relaxed">
                      The sorting feature is actually smart.
                    </div>
                  </SimulatedLiveMessage>

                  {/* Me bubble 3 */}
                  <SimulatedLiveMessage
                    delayIndex={4}
                    isMe={true}
                    avatarElement={<div className="w-8 h-8 rounded-full bg-gray-200 shrink-0 border border-background-border flex items-center justify-center overflow-hidden self-end shadow-sm"><img src="/about_third.avif" className="w-full h-full object-cover" alt="Me" /></div>}
                  >
                    <div className="bg-gradient-to-tr from-indigo-500 to-purple-600 text-content-primary text-[13.5px] px-4 py-2.5 rounded-[18px] rounded-tr-[4px] shadow-sm">
                      Wait till you see the player interactions 👀
                    </div>
                  </SimulatedLiveMessage>

                  {/* Them bubble 3 */}
                  <SimulatedLiveMessage
                    delayIndex={5}
                    isMe={false}
                    avatarElement={<div className="w-8 h-8 rounded-full bg-[#111111] shrink-0 border border-background-border flex items-center justify-center overflow-hidden self-end shadow-sm"><div className="w-3.5 h-3 bg-red-600 rounded-[2px] relative flex items-center justify-center"><div className="w-0 h-0 border-t-[2px] border-t-transparent border-l-[3px] border-l-white border-b-[2px] border-b-transparent ml-0.5"></div></div></div>}
                  >
                    <div className="bg-content-primary/[0.08] text-content-primary text-[13.5px] px-4 py-2.5 rounded-[18px] rounded-tl-[4px] shadow-sm leading-relaxed">
                      Send the Figma. The team wants this.
                    </div>
                  </SimulatedLiveMessage>

                  {/* Final Permanent Typing Indicator */}
                  <SimulatedLiveMessage
                    delayIndex={6}
                    isMe={false}
                    avatarElement={<div className="w-8 h-8 rounded-full bg-transparent shrink-0"></div>}
                    infiniteTyping={true}
                  />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-black/[0.04] dark:bg-white/[0.02] border-t border-content-primary/[0.04] shrink-0 border border-background-border">
                  <div className="bg-background-default/30 border border-content-primary/[0.05] rounded-full flex items-center px-4 py-2.5">
                    <input type="text" placeholder="Send message" className="bg-transparent text-[14px] text-content-primary placeholder:text-[#6b7280] outline-none w-full" readOnly />
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ml-2 cursor-pointer hover:stroke-white transition-colors"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── 04 Usability Testing ── */}
      <section id="testing" className="py-16 md:py-24 border-t border-background-border">
        <div className="container max-w-[1200px]">

          {/* Header */}
          <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
            <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
            <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
              <span className="text-accent-primary">04</span> Usability Testing
            </h2>
            <div className="h-[1px] w-full bg-content-primary/20" />
          </div>

          <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] mb-6 md:mb-10 max-w-[850px]">
            Usability testing was conducted with 8 participants to evaluate key tasks across navigation, content discovery, comments, and direct messaging.
          </p>

          {/* Testing Process Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 mb-9 md:mb-12">
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-4 md:p-6 flex flex-col gap-3">
              <h4 className="text-[12px] uppercase tracking-[-0.12px] font-[600] leading-[1.0] text-content-secondary">01. Participants</h4>
              <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px] leading-relaxed">
                8 active digital video platform users with diverse backgrounds and varied screen size preferences.
              </p>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-4 md:p-6 flex flex-col gap-3">
              <h4 className="text-[12px] uppercase tracking-[-0.12px] font-[600] leading-[1.0] text-content-secondary">02. Assigned Tasks</h4>
              <ul className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px] list-disc pl-4 space-y-1">
                <li>Search for specific video tags using layout filters.</li>
                <li>Collapse/expand sidebar navigation options.</li>
                <li>Locate and reply to a specific nested comment.</li>
                <li>Send a direct message update to a channel creator.</li>
              </ul>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-4 md:p-6 flex flex-col gap-3">
              <h4 className="text-[12px] uppercase tracking-[-0.12px] font-[600] leading-[1.0] text-content-secondary">03. Key Observations</h4>
              <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px] leading-relaxed">
                Users struggled with collapsed menu clarity, preferred explicit categorizations in comment feeds, and valued clear status confirmations on message dispatches.
              </p>
            </div>
          </div>


          {/* Test 01 */}
          <div className="mb-20">
            <h4 className="text-[12px] uppercase tracking-[-0.12px] font-[600] leading-[1.0] text-content-secondary mb-4 mb-2">Test 01</h4>
            <h3 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-content-primary mb-4">Comment sorting</h3>
            <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px] mb-6 md:mb-8 max-w-3xl">
              We tested two variations of comment sorting interfaces to determine which layout best highlighted insightful conversations rather than just the most-liked top comments. Evaluated usability, clarity, and the amount of meaningful engagement each variation fostered.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-8">
              <ImagePlaceholder src="/yt_test1_a.webp" alt="Test 1 Option A" noBorder={true} noRadius={true} disableZoom={true} />
              <ImagePlaceholder src="/yt_test1_b.webp" alt="Test 1 Option B" noBorder={true} noRadius={true} disableZoom={true} />
            </div>
          </div>

          {/* Test 02 */}
          <div className="mb-20">
            <h4 className="text-[12px] uppercase tracking-[-0.12px] font-[600] leading-[1.0] text-content-secondary mb-4 mb-2">Test 02</h4>
            <h3 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-content-primary mb-4">Sidebar navigation</h3>
            <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px] mb-6 md:mb-8 max-w-3xl">
              We compared two collapsing sidebar navigation models to optimize screen real estate while retaining quick access to subscriptions and playlists. The final design significantly reduced visual clutter without negatively impacting navigation speed.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-8">
              <ImagePlaceholder src="/yt_test2_a.avif" alt="Test 2 Option A" customRadius="8px" />
              <ImagePlaceholder src="/youtube-final-ui-mock.avif" alt="Test 2 Option B" customRadius="8px" />
            </div>
          </div>
          {/* Key Usability Findings */}
          <div className="mt-20">
            <h3 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-content-primary mb-6 md:mb-8">Key Usability Findings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
              {[
                {
                  problem: 'Cluttered Comment Scanning',
                  descProblem: 'Users found it difficult to scan and discover relevant comments in the standard, unstructured linear list.',
                  change: 'Implement Structured Category Sorting',
                  descChange: 'Separated comments dynamically into distinct panels like spam, questions, and compliments, enabling efficient browsing.'
                },
                {
                  problem: 'Collapsed Sidebar Navigation Friction',
                  descProblem: 'Users experienced interaction delays when trying to find subscription links on collapsed icon bars.',
                  change: 'Dynamic Expandable Sidebar Viewports',
                  descChange: 'Added hover-expansion states and clear label indicators to reduce visual searching time.'
                },
                {
                  problem: 'Isolated Messaging Flow',
                  descProblem: 'Communicating with creators felt disjointed when users had to leave the active video content tab.',
                  change: 'Inline Message Overlay Panels',
                  descChange: 'Designed slide-out sheets for direct interaction that float next to the player, maintaining context.'
                },
                {
                  problem: 'Obscured Search Controls',
                  descProblem: 'Category selection and sorting tags were hidden under deep filter dropdowns. Users struggled to customize search results.',
                  change: 'Persistent Filtering Chip Trays',
                  descChange: 'Placed direct category toggle chips right below the search box for instant discovery.'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-4 md:p-6 flex flex-col gap-3 md:gap-4 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-[3px] h-full bg-accent-primary" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[12px] uppercase tracking-[-0.12px] font-[600] leading-[1.0] text-content-secondary">Problem</span>
                    <h5 className="text-[14px] font-[600] leading-[1.29] tracking-[-0.224px] text-content-primary">{item.problem}</h5>
                    <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px] leading-relaxed mt-1">{item.descProblem}</p>
                  </div>
                  <div className="h-[1px] w-full bg-content-primary/5" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[12px] uppercase tracking-[-0.12px] font-[600] leading-[1.0] text-emerald-400">Design Change</span>
                    <h5 className="text-[14px] font-[600] leading-[1.29] tracking-[-0.224px] text-content-primary">{item.change}</h5>
                    <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px] leading-relaxed mt-1">{item.descChange}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── 05 Final Design ── */}
      <section id="final-ui" className="py-16 md:py-24 border-t border-background-border ">
        <div className="container max-w-[1000px]">

          {/* Header */}
          <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
            <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
            <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
              <span className="text-accent-primary">05</span> Final Design
            </h2>
            <div className="h-[1px] w-full bg-content-primary/20" />
          </div>

          {/* Final UI Cinematic Scroll Presentation */}
          <div
            ref={finalDesignRef}
            className="w-full flex items-center justify-center mt-9 md:mt-12 mx-auto perspective-[2000px] md:py-16"
            style={{ perspective: "2000px" }}
          >
            <motion.div
              style={{
                rotateX,
                scale,
                y,
                opacity,
                boxShadow,
                transformStyle: "preserve-3d",
                transformOrigin: "bottom center"
              }}
              className="w-full max-w-[1200px] rounded-[18px] md:rounded-[18px] overflow-hidden border border-background-border relative bg-[#0a0a0c] flex items-center justify-center will-change-transform"
            >
              {/* Shimmer Loading Skeleton */}
              <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0a0a0c] via-[#1a1a1f] to-[#0a0a0c] bg-[length:200%_100%] animate-pulse" />

              <img
                src="/youtube-final-ui-mock.avif"
                alt="Youtube Final UI"
                width={1200}
                height={675}
                className="w-full h-auto object-cover relative z-10 transition-opacity duration-500 opacity-0"
                onError={(e) => { e.target.style.display = 'none'; }}
                onLoad={(e) => { e.target.style.opacity = '1'; }}
              />

              {/* High-fidelity Mac-like subtle gloss reflection on the screen */}
              <div className="absolute inset-0 top-0 left-0 w-full h-[40%] bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-20 mix-blend-overlay" />
            </motion.div>
          </div>

          {/* Separate Prototype Button */}
          <div className="w-full flex justify-center mt-8 md:mt-12 relative z-50">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              href="https://www.figma.com/proto/nIbNXrch7OPMOGdjTsreAh/Youtube-Redesign?node-id=252-5560&viewport=-381%2C-155%2C0.35&t=O5d1ZlNddoMyUPtH-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=252%3A5560&page-id=1%3A2"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-content-primary/20 backdrop-blur-xl border border-background-border text-[14px] text-content-primary font-[600] leading-[1.29] tracking-[-0.224px] px-5 md:px-8 py-3.5 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:bg-content-primary/20 hover:border-content-primary/30 transition-colors"
            >
              <span>View Prototype</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </motion.a>
          </div>

        </div>
      </section>

      {/* ── 06 Validation & Impact ── */}
      <section id="success" className="py-16 md:py-24 border-t border-background-border">
        <div className="container max-w-[1000px]">

          {/* Header */}
          <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
            <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
            <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
              <span className="text-accent-primary">06</span> Validation & Impact
            </h2>
            <div className="h-[1px] w-full bg-content-primary/20" />
          </div>

          <div className="mb-9 md:mb-12 max-w-[700px]">
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
              Usability testing with 8 participants across 5 key tasks showed improvements in task efficiency and perceived usability. Across 40 task attempts per version, overall task success increased from 75% to 90%, while average completion time decreased from 45 to 32 seconds. Participants also made fewer errors, and the redesigned experience achieved a SUS score of 81/100.
            </p>
          </div>

          {/* Large Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 mb-12 md:mb-16">
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-5 md:p-8 flex flex-col justify-between items-center text-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#e3dac9] to-[#c8ba9d]" />
              <span className="text-4xl font-extrabold text-content-primary tracking-tight">90%</span>
              <span className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-[600] leading-[1.0] mt-3 uppercase tracking-wider">TASK SUCCESS RATE</span>
              <span className="text-[11px] text-emerald-400 font-medium tracking-wide mt-2">+15 percentage points</span>
            </div>

            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-5 md:p-8 flex flex-col justify-between items-center text-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#e3dac9] to-[#c8ba9d]" />
              <span className="text-4xl font-extrabold text-content-primary tracking-tight">32 SEC</span>
              <span className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-[600] leading-[1.0] mt-3 uppercase tracking-wider">AVG. COMPLETION TIME</span>
              <span className="text-[11px] text-emerald-400 font-medium tracking-wide mt-2">29% faster</span>
            </div>

            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-5 md:p-8 flex flex-col justify-between items-center text-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#e3dac9] to-[#c8ba9d]" />
              <span className="text-4xl font-extrabold text-content-primary tracking-tight">81/100</span>
              <span className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-[600] leading-[1.0] mt-3 uppercase tracking-wider">SUS SCORE</span>
              <span className="text-[11px] text-emerald-400 font-medium tracking-wide mt-2">+13 points</span>
            </div>
          </div>

          {/* Before vs After comparison bars */}
          <div className="mb-12 md:mb-16">
            <h3 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-content-primary mb-6 md:mb-8">Before vs. After Comparison</h3>
            <div className="flex flex-col gap-3 md:gap-4">
              {[
                { label: 'Overall Task Success Rate', before: 75, target: 90, format: (val) => `${val}%`, maxVal: 100 },
                { label: 'Average Task Completion Time', before: 45, target: 32, format: (val) => `${val} sec`, maxVal: 60 },
                { label: 'Average Errors per Task', before: 1.5, target: 0.7, format: (val) => `${val}`, maxVal: 4 },
                { label: 'Direct Messaging Task Success', before: 62.5, target: 87.5, format: (val) => `${val}%`, maxVal: 100 },
                { label: 'SUS Score', before: 68, target: 81, format: (val) => `${val}`, maxVal: 100 }
              ].map((item, idx) => {
                const maxVal = item.maxVal;
                const beforePercent = (item.before / maxVal) * 100;
                const targetPercent = (item.target / maxVal) * 100;

                return (
                  <div key={idx} className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-4 md:p-6 flex flex-col md:grid md:grid-cols-12 md:items-center gap-3 md:gap-4">
                    {/* Label */}
                    <div className="md:col-span-4 flex flex-col justify-start">
                      <h5 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary">{item.label}</h5>
                    </div>

                    {/* Before */}
                    <div className="md:col-span-4 flex flex-col gap-1.5">
                      <div className="flex justify-between items-center text-[10px] text-content-secondary uppercase tracking-wider">
                        <span>Baseline</span>
                        <span className="font-semibold text-content-secondary">{item.format(item.before)}</span>
                      </div>
                      <div className="w-full h-1.5 bg-content-primary/5 rounded-full overflow-hidden">
                        <div className="h-full bg-accent-dim/60 rounded-full" style={{ width: `${beforePercent}%` }} />
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="hidden md:flex md:col-span-1 justify-center text-content-primary/20 text-lg">
                      →
                    </div>

                    {/* Target */}
                    <div className="md:col-span-3 flex flex-col gap-1.5">
                      <div className="flex justify-between items-center text-[10px] text-emerald-400 uppercase tracking-wider font-bold">
                        <span>Redesign</span>
                        <span>{item.format(item.target)}</span>
                      </div>
                      <div className="w-full h-1.5 bg-content-primary/5 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${targetPercent}%` }} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Design Decisions & Impact Subsection */}
          <div className="mt-12 md:mt-16">
            <h3 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-content-primary mb-6 md:mb-8">Design Decisions & Impact</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
              {[
                {
                  design: "Simplified Navigation Framework",
                  impact: "Improved task completion speed.",
                  desc: "Streamlining sidebar hierarchies and item spacing allows users to jump across formats instantly, lowering average task completion time to 32 seconds."
                },
                {
                  design: "Clearer Information Hierarchy",
                  impact: "Reduced user errors.",
                  desc: "Enhanced contrast ratios, explicit tab groups, and secondary actions reduce cognitive load, dropping average errors per task to 0.7."
                },
                {
                  design: "Improved Content Organization",
                  impact: "Increased content discovery.",
                  desc: "Surfacing contextual recommendation tags and structured filters in key dashboard panels increases content discovery success rate to 87.5%."
                },
                {
                  design: "Dedicated Direct Messaging",
                  impact: "Improved DM task success.",
                  desc: "Integrating a native message overlay client eliminates third-party sharing detours, driving DM workflow success rate to 87.5%."
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border border-l-2 border-l-[#e3dac9] rounded-xl p-4 md:p-6 flex flex-col gap-2">
                  <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary">{item.design}</h4>
                  <div className="flex items-center gap-1.5 my-1">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Impact:</span>
                    <span className="text-[12px] text-emerald-400/90 font-medium">{item.impact}</span>
                  </div>
                  <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── 07 Next steps ── */}
      <section id="next-steps" className="py-16 md:py-24 border-t border-background-border ">
        <div className="container max-w-[1000px]">

          {/* Header */}
          <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
            <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
            <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
              <span className="text-accent-primary">07</span> Next steps
            </h2>
            <div className="h-[1px] w-full bg-content-primary/20" />
          </div>

          <div className="flex flex-col gap-3 md:gap-8 max-w-[850px] mx-auto md:mx-0 md:ml-12">
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
              This redesign focused on improving content discovery, creator engagement, community interaction, and navigation efficiency while keeping YouTube familiar to existing users. Features such as AI-powered search, creator messaging, enhanced comments, and improved channel experiences create a stronger foundation for meaningful user engagement.
            </p>
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
              There are still exciting opportunities to explore, including <strong className="text-content-primary">AI video summaries, creator communities, smart playlists,</strong> and advanced recommendation controls. These features could further improve personalization and strengthen the connection between creators and their audiences.
            </p>
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
              The biggest lesson from this project was learning how to prioritize impactful solutions over endless feature ideas. Rather than redesigning everything at once, I focused on solving the most important user problems first and building a scalable foundation for future improvements.
            </p>
          </div>

        </div>
      </section>

      {/* ── Up Next Navigation Footer ── */}
      <section className="py-16 md:py-24 border-t border-background-border">
        <div className="container max-w-[1000px] flex flex-col items-center justify-center text-center gap-3 md:gap-6">
          <span className="text-[11px] uppercase tracking-[0.25em] text-content-secondary font-bold">
            Up Next
          </span>
          <Link
            to="/projects/finance-dashboard"
            className="group flex flex-col items-center gap-3 md:gap-6 text-content-primary hover:text-content-secondary transition-colors relative"
          >
            <h2 className="text-[2rem] md:text-[3.5rem] font-bold tracking-tight uppercase relative z-10 transition-colors group-hover:text-content-secondary">
              Flowpay Dashboard
            </h2>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-20 bg-orange-500/0 group-hover:bg-orange-500/10 blur-[60px] transition-all duration-500 rounded-full" />
            <div className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold text-content-secondary group-hover:text-content-secondary transition-colors relative z-10">
              View Case Study <RiArrowRightLine className="group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}
