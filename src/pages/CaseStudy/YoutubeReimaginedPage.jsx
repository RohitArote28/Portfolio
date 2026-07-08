import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { RiArrowRightLine } from 'react-icons/ri'
import { motion } from 'framer-motion'

function ImagePlaceholder({ src, alt, className = "", style = {}, noBorder = false, noRadius = false, customRadius = null }) {
  const [imgError, setImgError] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const filename = src.replace('/', '')
  return (
    <div
      className={`w-full min-h-[300px] md:min-h-[500px] overflow-hidden relative bg-[#0f0f12] flex items-center justify-center image-hover-zoom ${className}`}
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

      {/* Missing Image Placeholder (Visible only on error) */}
      {imgError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0" style={{ borderRadius: customRadius !== null ? customRadius : (noRadius ? '0px' : '16px') }}>
          <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-[15px] font-medium text-white/70">Missing Image</span>
          <span className="text-[13px] opacity-75 mt-2 max-w-[300px]">
            Save your image as <strong className="text-white font-semibold">{filename}</strong> in the <strong className="text-white font-semibold">public</strong> folder.
          </span>
        </div>
      )}

      {!imgError && (
        <img
          src={src}
          alt={alt}
          className={`max-w-full max-h-[70vh] md:max-h-[800px] w-auto h-auto object-contain relative z-10 transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onError={() => setImgError(true)}
          onLoad={(e) => {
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
          }}
        />
      )}
    </div>
  )
}

export default function YoutubeReimaginedPage() {
  const [videoError, setVideoError] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const cards = [
    { num: '01', title: "Intelligent content ranking", text: "Bubble up insightful comments using NLP content parsing, bypassing generic top comments." },
    { num: '02', title: "Comment moderation panel", text: "AI flagging system to group spam, questions, and compliments separately for creators." },
    { num: '03', title: "Custom CRM dashboard", text: "Allows creators to treat active community members as relationships, tracking milestones." },
    { num: '04', title: "Interactive live chat", text: "Re-engineered stream chat layouts to support nested threading and thread pinning." },
    { num: '05', title: "Flexible screen scaling", text: "Optimized responsive layouts that scale seamlessly from dual monitor setups to mobile screen widths." },
    { num: '06', title: "Seamless creator tools", text: "Integrated reply prompts and canned response suggestions that match the creator's voice." },
  ]

  const metrics = [
    { value: '45%', title: 'Moderation Time Saved', desc: 'Creators spent significantly less time filtering noise and spam.' },
    { value: '2.5x', title: 'Community Interaction', desc: 'Increased thread replies and deeper engagements from viewers.' },
    { value: '88%', title: 'User Satisfaction', desc: 'Beta users preferred the clean card layout over the original stack.' },
  ]

  return (
    <div className="bg-[#080808] min-h-screen text-white pt-32 pb-0 relative overflow-hidden">
      <Helmet>
        <title>Youtube Reimagined Ã¢â‚¬â€  Case Study | Rohit Arote</title>
        <meta name="description" content="A design concept exploring how comments and community interactions can be elevated on YouTube." />
      </Helmet>

      {/* Ã¢â€ â‚¬Ã¢â€ â‚¬ 1. Hero Title Section Ã¢â€ â‚¬Ã¢â€ â‚¬ */}
      <section className="pt-16 pb-8 relative">
        {/* Orange Glow */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-64 h-64 bg-orange-500/10 blur-[120px] pointer-events-none" />
        <div className="container max-w-[1000px] text-center flex flex-col items-center gap-4 relative z-10">
          <span className="text-[10px] font-bold tracking-[0.25em] text-orange-400 uppercase">
            Case Study
          </span>
          <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold tracking-tight leading-tight bg-gradient-to-r from-[#f87171] to-[#b91c1c] bg-clip-text text-transparent">
            Reimagining YouTube
          </h1>
          <p className="text-[14px] md:text-[15px] text-[#a1a1aa] max-w-xl leading-relaxed">
            Redesigned the YouTube experience by improving comment discovery, moderation, and community engagement through AI-assisted features.
          </p>
        </div>
      </section>

      {/* ── 2. Meta Details Grid ── */}
      <section className="py-8">
        <div className="container max-w-[1000px]">
          <div className="flex flex-col mb-10">
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#a1a1aa] uppercase mb-2">
              PROJECT OVERVIEW
            </span>
            <h2 className="text-3xl font-semibold text-white tracking-tight">
              Work overview
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#0f0f12] border border-white/5 rounded-xl p-5 flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-wider text-[#f87171] font-bold">Role</span>
              <span className="text-[13px] text-white font-medium">UI/UX Designer</span>
            </div>
            <div className="bg-[#0f0f12] border border-white/5 rounded-xl p-5 flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-wider text-[#f87171] font-bold">Duration</span>
              <span className="text-[13px] text-white font-medium">4 Weeks</span>
            </div>
            <div className="bg-[#0f0f12] border border-white/5 rounded-xl p-5 flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-wider text-[#f87171] font-bold">Platform</span>
              <span className="text-[13px] text-white font-medium">Website</span>
            </div>
            <div className="bg-[#0f0f12] border border-white/5 rounded-xl p-5 flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-wider text-[#f87171] font-bold">Tools</span>
              <span className="text-[13px] text-white font-medium">Figma, Miro</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Hero Video Mockup ── */}
      <section className="py-12">
        <div className="container max-w-[1000px]">
          <div className="w-full bg-[#121212] rounded-2xl border border-white/10 overflow-hidden relative shadow-mockup min-h-[300px] md:min-h-[500px] flex items-center justify-center">
            {videoError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
                <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="text-[15px] font-medium text-white/70">Missing Video</span>
                <span className="text-[13px] opacity-75 mt-2 max-w-[300px]">
                  Save your video as <strong className="text-white font-semibold">youtube.mp4</strong> in the <strong className="text-white font-semibold">public</strong> folder to display it here.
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
                poster="/youtube-final-ui-mock.png"
                className="w-full h-auto object-cover relative z-10"
                onError={() => setVideoError(true)}
                onLoadedData={(e) => { e.currentTarget.parentElement.style.minHeight = 'auto'; }}
              >
                <source src="/youtube.mp4" type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Research Section Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="py-16 md:py-24 border-t border-white/5">
        <div className="container max-w-[1150px]">

          {/* Header */}
          <div className="mb-12">
            <div className="h-[1px] w-full bg-white/10 mb-5" />
            <h2 className="text-white font-bold text-3xl mb-5">
              <span className="text-[#f87171]">01</span> Research
            </h2>
            <div className="h-[1px] w-full bg-white/10" />
          </div>

          {/* Intro text */}
          <p className="text-[13px] text-[#a1a1aa] leading-relaxed mb-10">
            Analyzed YouTube's current experience to identify friction across discovery, engagement, comments, subscriptions, and navigation.
          </p>

          {/* Pain-point cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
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
                className="bg-[#151515] rounded-xl py-3 px-6 md:py-4 md:px-8 flex flex-col gap-3 border-l-[3px] border-l-[#f87171]"
              >
                <div className="text-[#f87171] text-xl mb-1">
                  {card.icon}
                </div>
                <div>
                  <h4 className="text-white font-semibold text-[15px] mb-2">{card.title}</h4>
                  <p className="text-[#8e8e93] text-[13px] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Research Approach */}
          <div className="flex flex-col items-center gap-8">
            <h3 className="text-[1.3rem] font-bold text-white tracking-tight">Research Approach</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-24 gap-y-4 w-full max-w-[560px]">
              {[
                'Competitive analysis',
                'UX heuristic review',
                'Existing platform audit',
                'Community feedback analysis',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-[13px] text-[#d4d4d8]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f87171] shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Key Takeaways Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="py-20 md:py-28 border-t border-white/5 bg-[#0a0a0a]">
        <div className="container max-w-[1000px]">

          {/* Centered heading */}
          <h2 className="text-[1.4rem] font-bold text-white text-center tracking-tight mb-14">
            Key Takeaways
          </h2>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 max-w-4xl mx-auto px-4">

            {/* Creator column */}
            <div className="flex flex-col items-center w-full">
              <div className="flex flex-col items-center mb-10 w-full">
                <span className="text-[17px] font-medium text-[#f87171] mb-4">Creator</span>
                <div className="w-[1.5px] h-6 bg-white/60"></div>
              </div>
              <div className="flex justify-center w-full">
                <ul className="space-y-6 text-[#c4c4c8] text-[15px] flex flex-col items-start">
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
              <div className="flex flex-col items-center mb-10 w-full">
                <span className="text-[17px] font-medium text-[#f87171] mb-4">User</span>
                <div className="w-[1.5px] h-6 bg-white/60"></div>
              </div>
              <div className="flex justify-center w-full">
                <ul className="space-y-6 text-[#c4c4c8] text-[15px] flex flex-col items-start">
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
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#080808]">
        <div className="container max-w-[1000px]">

          {/* Header */}
          <div className="mb-12">
            <div className="h-[1px] w-full bg-white/10 mb-5" />
            <h2 className="text-white font-bold text-3xl mb-5">
              <span className="text-[#f87171]">02</span> Define
            </h2>
            <div className="h-[1px] w-full bg-white/10" />
          </div>

          {/* Problem Statement */}
          <div className="flex justify-center mb-20">
            <h3 className="text-[1.3rem] md:text-[1.6rem] font-medium text-white leading-snug text-center max-w-[800px]">
              How might we redesign YouTube to create stronger creator-audience relationships while improving content discovery and reducing information overload?
            </h3>
          </div>

          {/* Existing UI Screenshots */}
          <div className="w-full flex flex-col md:flex-row gap-8 justify-center mb-24 max-w-[1100px] mx-auto">
            {/* Existing Home Screen */}
            <div className="flex flex-col gap-4 w-full">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f87171]" />
                <span className="text-[13px] font-bold text-white tracking-wide">Existing home screen</span>
              </div>
              <ImagePlaceholder
                src="/yt_existing_home.png"
                alt="Existing YouTube Home Screen"
                className="!min-h-0 md:!min-h-0"
                style={{ aspectRatio: '591/333' }}
                customRadius="8px"
              />
            </div>

            {/* Existing Comment Section */}
            <div className="flex flex-col gap-4 w-full">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f87171]" />
                <span className="text-[13px] font-bold text-white tracking-wide">Existing comment section</span>
              </div>
              <ImagePlaceholder
                src="/yt_existing_comments.png"
                alt="Existing YouTube Comment Section"
                className="!min-h-0 md:!min-h-0"
                style={{ aspectRatio: '591/333' }}
                customRadius="8px"
              />
            </div>
          </div>

          {/* Journey Diagram */}
          <div className="w-full flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">

            {/* Current Journey */}
            <div className="flex flex-col gap-6 max-w-[280px]">
              <div className="bg-[#0b1021] border border-white/5 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg">
                <h4 className="text-[14px] font-bold text-white mb-6">Current Journey</h4>
                <div className="flex flex-col items-center gap-3">
                  <span className="text-[15px] text-[#c4c4c8]">Search</span>
                  <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                  <span className="text-[15px] text-[#c4c4c8]">Watch</span>
                  <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                  <span className="text-[15px] text-[#c4c4c8]">Comment</span>
                  <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                  <span className="text-[15px] text-[#c4c4c8]">Leave Platform</span>
                </div>
              </div>
              <p className="text-[12px] text-[#a1a1aa] leading-relaxed">
                (Users primarily consume content and leave the platform without engaging with creators or communities.)
              </p>
            </div>

            {/* Right Arrow */}
            <div className="hidden md:flex text-white/80">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>

            {/* Down Arrow for mobile */}
            <div className="flex md:hidden text-white/80">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>

            {/* Proposed Journey */}
            <div className="bg-[#0b1021] border border-white/5 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg min-w-[280px]">
              <h4 className="text-[14px] font-bold text-white mb-6">Proposed Journey</h4>
              <div className="flex flex-col items-center gap-3">
                <span className="text-[15px] text-[#c4c4c8]">Search</span>
                <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-[#c4c4c8]">Watch</span>
                <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-[#c4c4c8]">Discover</span>
                <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-[#c4c4c8]">Join Creator<br />Conversation</span>
                <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-[#c4c4c8]">Follow Community</span>
                <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-[#c4c4c8]">Return Regularly</span>
              </div>
            </div>

          </div>

          {/* Journey Diagram Breakdown */}
          <div className="w-full flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 mt-20 md:mt-32">

            {/* Proposed Journey (Left Side) */}
            <div className="bg-[#0b1021] border border-white/5 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg min-w-[280px]">
              <h4 className="text-[14px] font-bold text-white mb-6">Proposed Journey</h4>
              <div className="flex flex-col items-center gap-3">
                <span className="text-[15px] text-[#c4c4c8]">Search</span>
                <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-[#c4c4c8]">Watch</span>
                <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-[#c4c4c8]">Discover</span>
                <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-[#c4c4c8]">Join Creator<br />Conversation</span>
                <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-[#c4c4c8]">Follow Community</span>
                <span className="text-[#f87171]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></span>
                <span className="text-[15px] text-[#c4c4c8]">Return Regularly</span>
              </div>
            </div>

            {/* Right Arrow */}
            <div className="hidden md:flex text-white/80 shrink-0">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>

            {/* Down Arrow for mobile */}
            <div className="flex md:hidden text-white/80 shrink-0">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>

            {/* Explanations List (Right Side) */}
            <div className="flex flex-col gap-8 max-w-[600px]">
              {[
                { title: 'Search :', desc: 'AI-powered search helps users discover relevant content through contextual suggestions and smart filtering.' },
                { title: 'Watch :', desc: 'A cleaner viewing experience encourages deeper engagement with content.' },
                { title: 'Discover :', desc: 'Personalized recommendations surface creators, discussions, and videos aligned with user interests.' },
                { title: 'Join Creator Conversation :', desc: 'Direct messaging enables meaningful interactions between creators and audiences.' },
                { title: 'Follow Community :', desc: 'Community-focused features help users stay connected with creators and ongoing discussions.' },
                { title: 'Return Regularly :', desc: 'Improved discovery and engagement encourage long-term retention and repeat visits.' },
              ].map((item, i) => (
                <p key={i} className="text-[13px] md:text-[14px] text-[#c4c4c8] leading-relaxed">
                  <span className="font-bold text-[#f87171] mr-1.5">{item.title}</span>
                  {item.desc}
                </p>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ 03 Design Intro Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="py-16 md:py-24 border-t border-white/5">
        <div className="container max-w-[1000px]">

          {/* Header */}
          <div className="mb-12">
            <div className="h-[1px] w-full bg-white/10 mb-5" />
            <h2 className="text-white font-bold text-3xl mb-5">
              <span className="text-[#f87171]">03</span> Design
            </h2>
            <div className="h-[1px] w-full bg-white/10" />
          </div>

          {/* Text Block */}
          <div className="flex flex-col gap-10 max-w-[850px]">
            <p className="text-[13px] md:text-[14px] text-[#c4c4c8] leading-relaxed">
              Using insights gathered during research, I redesigned key touchpoints across discovery, communication, and community engagement.
            </p>

            <div className="flex flex-col gap-2">
              <h4 className="text-[14px] font-bold text-white">Search Experience Redesign</h4>
              <p className="text-[13px] md:text-[14px] text-[#c4c4c8] leading-relaxed">
                The original search experience focused primarily on keyword matching. <br className="hidden sm:block" />
                The redesign introduces smart filters, contextual suggestions, and <br className="hidden sm:block" />
                category-based discovery to help users find relevant content faster.
              </p>
            </div>
          </div>

          {/* Search Experience Mockup */}
          <div className="w-full flex justify-center mt-12 md:mt-16 max-w-[1100px] mx-auto">
            <ImagePlaceholder
              src="/yt_design_search.png"
              alt="Search experience redesign annotated mockup"
              className="shadow-lg"
            />
          </div>

          {/* Comment Section Mockup */}
          <div className="mt-20 md:mt-32 w-full max-w-[1100px] mx-auto">
            <h3 className="text-white font-bold text-[22px] md:text-[28px] mb-2">Comment section</h3>
            <p className="text-[#c4c4c8] text-[15px] leading-relaxed mb-6 max-w-2xl">
              Redesigned the interaction model for comments to categorize insights, segment feedback, and surface valuable conversations over generic top-level replies.
            </p>
            <div className="w-full flex justify-center">
              <ImagePlaceholder
                src="/yt_design_comments_redesign.png"
                alt="Comment section mockup"
              />
            </div>
          </div>

          {/* Direct Messages Mockup */}
          <div className="mt-20 md:mt-32 w-full max-w-[1100px] mx-auto">
            <h3 className="text-white font-bold text-[22px] md:text-[28px] mb-2">Direct Messages</h3>
            <p className="text-[#c4c4c8] text-[15px] leading-relaxed mb-10 max-w-2xl">
              Users often rely on external platforms to communicate with creators. Direct messaging creates a dedicated channel for meaningful interactions and community building.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-4">
                <ImagePlaceholder
                  src="/yt_dm_mockup_1.png"
                  alt="Direct Messages List"
                />
              </div>
              <div className="flex flex-col gap-4">
                <ImagePlaceholder
                  src="/yt_dm_mockup_2.png"
                  alt="Direct Messages Chat"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ 04 Testing Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#0a0a0c]/30">
        <div className="container max-w-[1200px]">

          {/* Header */}
          <div className="mb-12">
            <div className="h-[1px] w-full bg-white/10 mb-5" />
            <h2 className="text-white font-bold text-3xl mb-5">
              <span className="text-[#f87171]">04</span> Testing
            </h2>
            <div className="h-[1px] w-full bg-white/10" />
          </div>

          <p className="text-[14px] text-[#c4c4c8] leading-relaxed mb-16 max-w-[850px]">
            Conducted detailed testing with users to validate design decisions. We focused on optimizing content discovery and community engagement to ensure the new interface intuitively served both creators and viewers.
          </p>

          {/* Test 01 */}
          <div className="mb-20">
            <h4 className="text-[14px] font-bold text-[#f87171] uppercase tracking-wider mb-2">Test 01</h4>
            <h3 className="text-white font-bold text-[18px] mb-4">Comment sorting</h3>
            <p className="text-[#a1a1aa] text-[14px] leading-relaxed mb-8 max-w-3xl">
              We tested two variations of comment sorting interfaces to determine which layout best highlighted insightful conversations rather than just the most-liked top comments. Evaluated usability, clarity, and the amount of meaningful engagement each variation fostered.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ImagePlaceholder src="/yt_test1_a.png" alt="Test 1 Option A" noBorder={true} noRadius={true} />
              <ImagePlaceholder src="/yt_test1_b.png" alt="Test 1 Option B" noBorder={true} noRadius={true} />
            </div>
          </div>

          {/* Test 02 */}
          <div className="mb-12">
            <h4 className="text-[14px] font-bold text-[#f87171] uppercase tracking-wider mb-2">Test 02</h4>
            <h3 className="text-white font-bold text-[18px] mb-4">Sidebar navigation</h3>
            <p className="text-[#a1a1aa] text-[14px] leading-relaxed mb-8 max-w-3xl">
              We compared two collapsing sidebar navigation models to optimize screen real estate while retaining quick access to subscriptions and playlists. The final design significantly reduced visual clutter without negatively impacting navigation speed.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ImagePlaceholder src="/yt_test2_a.png" alt="Test 2 Option A" customRadius="8px" />
              <ImagePlaceholder src="/yt_test2_b.png" alt="Test 2 Option B" customRadius="8px" />
            </div>
          </div>

        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ 05 Final UI Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#0a0a0a]">
        <div className="container max-w-[1000px]">

          {/* Header */}
          <div className="mb-12">
            <div className="h-[1px] w-full bg-white/10 mb-5" />
            <h2 className="text-white font-bold text-3xl mb-5">
              <span className="text-[#f87171]">05</span> Final UI
            </h2>
            <div className="h-[1px] w-full bg-white/10" />
          </div>

          {/* Final UI Image Placeholder without Carousel Arrows */}
          <div className="w-full flex items-center justify-center mt-12 mx-auto">
            <div className="w-full min-h-[400px] md:min-h-[600px] rounded-2xl overflow-hidden border border-white/5 relative bg-[#121214]">
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
                <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-[15px] font-medium text-white/70">Missing Image</span>
                <span className="text-[13px] opacity-75 mt-2 max-w-[300px]">
                  Save your image as <strong className="text-white font-semibold">youtube-final-ui-mock.png</strong> in the <strong className="text-white font-semibold">public</strong> folder.
                </span>
              </div>

              <img
                src="/youtube-final-ui-mock.png"
                alt="Youtube Final UI"
                className="max-w-full max-h-[70vh] md:max-h-[800px] w-auto h-auto object-contain relative z-10 transition-opacity duration-300 opacity-0"
                onError={(e) => { e.target.style.display = 'none'; }}
                onLoad={(e) => { e.target.style.opacity = '1'; if (e.target.parentElement) { e.target.parentElement.style.width = 'fit-content'; e.target.parentElement.style.margin = '0 auto'; e.target.parentElement.style.minHeight = 'auto'; } }}
              />
            </div>
          </div>

          {/* Separate Prototype Button */}
          <div className="w-full flex justify-center mt-8 md:mt-12">
            <a
              href="https://www.figma.com/proto/nIbNXrch7OPMOGdjTsreAh/Youtube-Redesign?node-id=252-5560&viewport=-381%2C-155%2C0.35&t=O5d1ZlNddoMyUPtH-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=252%3A5560&page-id=1%3A2"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#f4f4f5] text-[#09090b] text-[15px] font-bold px-8 py-3.5 rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg shadow-white/5"
            >
              View Prototype
            </a>
          </div>

        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ 06 Measuring success Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#0a0a0c]/50">
        <div className="container max-w-[1000px]">

          {/* Header */}
          <div className="mb-12">
            <div className="h-[1px] w-full bg-white/10 mb-5" />
            <h2 className="text-white font-bold text-3xl mb-5">
              <span className="text-[#f87171]">06</span> Measuring success
            </h2>
            <div className="h-[1px] w-full bg-white/10" />
          </div>

          <div className="mb-12 max-w-[700px]">
            <h3 className="text-[1.1rem] font-bold text-white mb-2">Success Metrics</h3>
            <p className="text-[14px] text-[#c4c4c8] leading-relaxed">
              To evaluate the effectiveness of the redesign, I defined key UX metrics aligned with the project's goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Content Discovery", desc: "Find relevant content faster." },
              { title: "Creator Engagement", desc: "Build stronger creator relationships." },
              { title: "Navigation Efficiency", desc: "Reduce friction across journeys." },
              { title: "Comment Discoverability", desc: "Faster access to meaningful comments." },
              { title: "Community Experience", desc: "Encourage meaningful discussions." },
              { title: "User Retention", desc: "Increase return visits and engagement." }
            ].map((metric, i) => (
              <div key={i} className="bg-[#111113] border border-white/5 border-l-2 border-l-[#f87171] rounded-lg p-6 flex flex-col gap-2">
                <h4 className="text-white font-bold text-[15px]">{metric.title}</h4>
                <p className="text-[#a1a1aa] text-[13px]">{metric.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ 07 Next steps Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="py-16 md:py-24 border-t border-white/5 bg-[#080808]">
        <div className="container max-w-[1000px]">

          {/* Header */}
          <div className="mb-12">
            <div className="h-[1px] w-full bg-white/10 mb-5" />
            <h2 className="text-white font-bold text-3xl mb-5">
              <span className="text-[#f87171]">07</span> Next steps
            </h2>
            <div className="h-[1px] w-full bg-white/10" />
          </div>

          <div className="flex flex-col gap-8 max-w-[850px] mx-auto md:mx-0 md:ml-12">
            <p className="text-[15px] md:text-[16px] text-[#d4d4d8] leading-relaxed">
              This redesign focused on improving content discovery, creator engagement, community interaction, and navigation efficiency while keeping YouTube familiar to existing users. Features such as AI-powered search, creator messaging, enhanced comments, and improved channel experiences create a stronger foundation for meaningful user engagement.
            </p>
            <p className="text-[15px] md:text-[16px] text-[#d4d4d8] leading-relaxed">
              There are still exciting opportunities to explore, including <strong className="text-white">AI video summaries, creator communities, smart playlists,</strong> and advanced recommendation controls. These features could further improve personalization and strengthen the connection between creators and their audiences.
            </p>
            <p className="text-[15px] md:text-[16px] text-[#d4d4d8] leading-relaxed">
              The biggest lesson from this project was learning how to prioritize impactful solutions over endless feature ideas. Rather than redesigning everything at once, I focused on solving the most important user problems first and building a scalable foundation for future improvements.
            </p>
          </div>

        </div>
      </section>
      {/* Ã¢â€â‚¬Ã¢â€â‚¬ 7. Up Next Navigation Footer Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <section className="py-24 border-t border-white/5 bg-[#050505]">
        <div className="container max-w-[1000px] flex flex-col items-center justify-center text-center gap-6">
          <span className="text-[11px] uppercase tracking-[0.25em] text-orange-400 font-bold">
            Up Next
          </span>
          <Link
            to="/projects/finance-dashboard"
            className="group flex flex-col items-center gap-6 text-white hover:text-orange-400 transition-colors relative"
          >
            <h2 className="text-[2rem] md:text-[3.5rem] font-bold tracking-tight uppercase relative z-10 transition-colors group-hover:text-orange-400">
              Flowpay Dashboard
            </h2>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-20 bg-orange-500/0 group-hover:bg-orange-500/10 blur-[60px] transition-all duration-500 rounded-full" />
            <div className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold text-[#71717a] group-hover:text-orange-400 transition-colors relative z-10">
              View Case Study <RiArrowRightLine className="group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}

