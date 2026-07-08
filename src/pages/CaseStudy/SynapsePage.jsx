import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { RiArrowRightLine } from 'react-icons/ri'

// Detailed Sub-components
import HeroMocks from '../../components/case-studies/synapse/HeroMocks'
import ResearchSection from '../../components/case-studies/synapse/ResearchSection'
import DefineSection from '../../components/case-studies/synapse/DefineSection'
import DesignSection from '../../components/case-studies/synapse/DesignSection'
import TestingSection from '../../components/case-studies/synapse/TestingSection'
import SynapseFinalSection from '../../components/case-studies/synapse/SynapseFinalSection'
import MeasuringSuccessSection from '../../components/case-studies/synapse/MeasuringSuccessSection'
import NextStepsSection from '../../components/case-studies/synapse/NextStepsSection'

export default function SynapsePage() {
  const [videoError, setVideoError] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="bg-[#050508] min-h-screen">
      <Helmet>
        <title>Synapse — Case Study | Rohit Arote</title>
        <meta name="description" content="A next-gen music app redesign case study." />
      </Helmet>

      {/* 1. Hero Title Section */}
      <section className="pt-40 pb-16">
        <div className="container max-w-4xl flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6 relative z-10"
          >
            {/* Soft background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent-purple/20 blur-[100px] pointer-events-none" />

            <h1 className="text-[clamp(3.5rem,6vw,5.5rem)] font-bold tracking-tight bg-gradient-to-r from-[#9A82D6] via-[#8a72cf] to-[#7B61FF] text-transparent bg-clip-text">
              Synapse
            </h1>
            <p className="text-[15px] md:text-[16px] text-white/60 max-w-2xl leading-relaxed">
              An AI-powered music streaming platform designed to deliver personalized discovery,
              <br className="hidden md:block" /> collaborative listening, and immersive music experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Meta Details Grid */}
      <section className="pb-16 pt-8">
        <div className="container max-w-5xl">
          <div className="flex flex-col mb-8">
            <h4 className="text-white/40 text-[11px] font-bold uppercase tracking-[0.15em] mb-2">Project Overview</h4>
            <h2 className="text-white text-3xl font-medium tracking-tight">Work overview</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#313038] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#8f82be]">Role</span>
              <span className="text-[13.5px] text-white/90 font-medium tracking-wide">UI/UX Designer</span>
            </div>
            <div className="bg-[#313038] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#8f82be]">Timeline</span>
              <span className="text-[13.5px] text-white/90 font-medium tracking-wide">5 Weeks</span>
            </div>
            <div className="bg-[#313038] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#8f82be]">Platform</span>
              <span className="text-[13.5px] text-white/90 font-medium tracking-wide">Mobile Application</span>
            </div>
            <div className="bg-[#313038] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#8f82be]">Tools</span>
              <span className="text-[13.5px] text-white/90 font-medium tracking-wide">Figma, Protopie, Jitter</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hero Video (Replaces Mocks) */}
      <section className="pb-24 overflow-hidden">
        <div className="container max-w-5xl relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-accent-purple/10 via-pink-500/10 to-blue-500/10 blur-[120px] pointer-events-none" />
          <div className="w-full bg-[#121212] rounded-2xl border border-white/10 overflow-hidden relative z-10 shadow-mockup min-h-[300px] md:min-h-[500px] flex items-center justify-center">
            {videoError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
                <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="text-[15px] font-medium text-white/70">Missing Video</span>
                <span className="text-[13px] opacity-75 mt-2 max-w-[300px]">
                  Save your video as <strong className="text-white font-semibold">synapse.mp4</strong> in the <strong className="text-white font-semibold">public</strong> folder to display it here.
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
                poster="/synapse-splash.png"
                className="w-full h-auto object-cover relative z-10"
                onError={() => setVideoError(true)}
                onLoadedData={(e) => { e.currentTarget.parentElement.style.minHeight = 'auto'; }}
              >
                <source src="/synapse.mp4" type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      </section>

      {/* 3.5 Research Section */}
      <ResearchSection />

      {/* 3.6 Define Section */}
      <DefineSection />

      {/* 3.7 Design Section */}
      <DesignSection />

      {/* 4. Testing Section */}
      <TestingSection />

      {/* 5. Final UI Section */}
      <SynapseFinalSection />

      {/* 6. Measuring Success Section */}
      <MeasuringSuccessSection />

      {/* 7. Next Steps Section */}
      <NextStepsSection />

      {/* 8. Conclusion & Up Next */}
      <section className="py-24 border-t border-white/5 bg-[#030305]">
        <div className="container max-w-3xl text-center mb-32">
          <h2 className="text-white font-bold text-2xl mb-6">Conclusion</h2>
          <p className="text-white/60 text-[15px] leading-relaxed">
            Synapse represents a paradigm shift in how we interact with our digital music libraries. By prioritizing emotional intelligence over rigid cataloging, the application becomes more than just a utility—it becomes a responsive companion. The design system established here proves that extreme aesthetic polish doesn't have to compromise usability, paving the way for the next generation of sensory-first digital products.
          </p>
        </div>

        <div className="container max-w-5xl flex flex-col items-center justify-center text-center gap-6">
          <span className="text-[12px] uppercase tracking-[0.2em] text-accent-purple font-semibold">Up Next</span>
          <Link
            to="/projects/youtube-reimagined"
            className="group flex flex-col items-center gap-6 text-white hover:text-accent-purple transition-colors relative"
          >
            <h2 className="text-[2rem] md:text-[3.5rem] font-bold tracking-tighter uppercase relative z-10">
              YouTube Reimagined
            </h2>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-20 bg-accent-purple/0 group-hover:bg-accent-purple/20 blur-[60px] transition-all duration-500 rounded-full" />
            <div className="flex items-center gap-2 text-[13px] uppercase tracking-widest font-bold text-white/50 group-hover:text-accent-purple transition-colors relative z-10">
              View Case Study <RiArrowRightLine className="group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}
