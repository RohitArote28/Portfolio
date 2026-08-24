import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { RiArrowRightLine } from 'react-icons/ri'

// Detailed Sub-components
import ResearchSection from '../../components/case-studies/synapse/ResearchSection'
import DefineSection from '../../components/case-studies/synapse/DefineSection'
import DesignSection from '../../components/case-studies/synapse/DesignSection'
import TestingSection from '../../components/case-studies/synapse/TestingSection'
import SynapseFinalSection from '../../components/case-studies/synapse/SynapseFinalSection'
import MeasuringSuccessSection from '../../components/case-studies/synapse/MeasuringSuccessSection'
import NextStepsSection from '../../components/case-studies/synapse/NextStepsSection'

import CaseStudyDots from '../../components/ui/CaseStudyDots/CaseStudyDots'

const synapseSections = [
  { id: 'research', label: 'Research' },
  { id: 'define', label: 'Define' },
  { id: 'design', label: 'Design' },
  { id: 'testing', label: 'Testing' },
  { id: 'final-ui', label: 'Final UI' },
  { id: 'success', label: 'Measuring Success' },
  { id: 'next-steps', label: 'Next Steps' }
]

export default function SynapsePage() {
  const [videoError, setVideoError] = useState(false)
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-screen">
      <CaseStudyDots sections={synapseSections} accentColor="#9A82D6" />
      <Helmet>
        <title>Synapse Music — Case Study | Rohit Arote</title>
        <meta name="description" content="An AI-powered music streaming conceptual app focusing on collaborative listening and smart discovery." />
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
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent-primary/20 blur-[100px] pointer-events-none" />

            <h1 className="text-[clamp(3.5rem,6vw,5.5rem)] font-bold tracking-tight text-content-primary">
              Synapse
            </h1>
            <p className="text-[15px] md:text-[16px] text-content-primary/60 max-w-2xl leading-relaxed">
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
            <h4 className="text-content-primary/60 text-[11px] font-bold uppercase tracking-[0.15em] mb-2">Project Overview</h4>
            <h2 className="text-content-primary text-3xl font-medium tracking-tight">Work overview</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-black/[0.04] dark:bg-white/[0.02] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center border border-background-border">
              <span className="text-[10px] uppercase tracking-widest font-bold text-content-secondary">Role</span>
              <span className="text-[13.5px] text-content-primary/90 font-medium tracking-wide">UI/UX Designer</span>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center border border-background-border">
              <span className="text-[10px] uppercase tracking-widest font-bold text-content-secondary">Timeline</span>
              <span className="text-[13.5px] text-content-primary/90 font-medium tracking-wide">5 Weeks</span>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center border border-background-border">
              <span className="text-[10px] uppercase tracking-widest font-bold text-content-secondary">Platform</span>
              <span className="text-[13.5px] text-content-primary/90 font-medium tracking-wide">Mobile Application</span>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center border border-background-border">
              <span className="text-[10px] uppercase tracking-widest font-bold text-content-secondary">Tools</span>
              <span className="text-[13.5px] text-content-primary/90 font-medium tracking-wide">Figma, Protopie, Jitter</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hero Video (Replaces Mocks) */}
      <section className="pb-24 overflow-hidden">
        <div className="container max-w-5xl relative">
          <div className="w-full bg-background-elevated rounded-2xl border border-background-border overflow-hidden relative z-10 shadow-mockup min-h-[300px] md:min-h-[500px] flex items-center justify-center">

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
                aria-label="Synapse app product walkthrough demo"
                className={`w-full h-auto object-cover relative z-10 transition-opacity duration-500 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
                onError={() => setVideoError(true)}
                onLoadedData={(e) => {
                  setVideoLoaded(true);
                  e.currentTarget.parentElement.style.minHeight = 'auto';
                }}
              >
                <source src="/videos/synapse.mp4" type="video/mp4" />
                Your browser does not support video.
              </video>
            )}
          </div>
        </div>
      </section>

      {/* 3.5 Research Section */}
      <div id="research">
        <ResearchSection />
      </div>

      {/* 3.6 Define Section */}
      <div id="define">
        <DefineSection />
      </div>

      {/* 3.7 Design Section */}
      <div id="design">
        <DesignSection />
      </div>

      {/* 4. Testing Section */}
      <div id="testing">
        <TestingSection />
      </div>

      {/* 5. Final UI Section */}
      <div id="final-ui">
        <SynapseFinalSection />
      </div>

      {/* 6. Measuring Success Section */}
      <div id="success">
        <MeasuringSuccessSection />
      </div>

      {/* 7. Next Steps Section */}
      <div id="next-steps">
        <NextStepsSection />
      </div>

      {/* 8. Conclusion & Up Next */}
      <section className="py-24 border-t border-background-border">
        <div className="container max-w-3xl text-center mb-32">
          <h2 className="text-content-primary font-bold text-2xl mb-6">Conclusion</h2>
          <p className="text-content-primary/60 text-[15px] leading-relaxed">
            Synapse represents a paradigm shift in how we interact with our digital music libraries. By prioritizing emotional intelligence over rigid cataloging, the application becomes more than just a utility—it becomes a responsive companion. The design system established here proves that extreme aesthetic polish doesn't have to compromise usability, paving the way for the next generation of sensory-first digital products.
          </p>
        </div>

        <div className="container max-w-5xl flex flex-col items-center justify-center text-center gap-6">
          <span className="text-[12px] uppercase tracking-[0.2em] text-accent-primary font-semibold">Up Next</span>
          <Link
            to="/projects/youtube-reimagined"
            className="group flex flex-col items-center gap-6 text-content-primary hover:text-accent-primary transition-colors relative"
          >
            <h2 className="text-[2rem] md:text-[3.5rem] font-bold tracking-tighter uppercase relative z-10">
              YouTube Reimagined
            </h2>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-20 bg-accent-primary/0 group-hover:bg-accent-primary/20 blur-[60px] transition-all duration-500 rounded-full" />
            <div className="flex items-center gap-2 text-[13px] uppercase tracking-widest font-bold text-content-primary/50 group-hover:text-accent-primary transition-colors relative z-10">
              View Case Study <RiArrowRightLine className="group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}
