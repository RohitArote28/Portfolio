import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { RiArrowRightLine } from 'react-icons/ri'
import FlowpayGoalsSection from '../../components/case-studies/flowpay/FlowpayGoalsSection'
import FlowpayDefineSection from '../../components/case-studies/flowpay/FlowpayDefineSection'
import FlowpayDesignSection from '../../components/case-studies/flowpay/FlowpayDesignSection'
import FlowpayFinalSection from '../../components/case-studies/flowpay/FlowpayFinalSection'
import FlowpaySuccessSection from '../../components/case-studies/flowpay/FlowpaySuccessSection'
import FlowpayNextStepsSection from '../../components/case-studies/flowpay/FlowpayNextStepsSection'

import CaseStudyDots from '../../components/ui/CaseStudyDots/CaseStudyDots'

const flowpaySections = [
  { id: 'research', label: 'Design Goals' },
  { id: 'define', label: 'Define' },
  { id: 'design', label: 'Design' },
  { id: 'final-ui', label: 'Final UI' },
  { id: 'success', label: 'Measuring Success' },
  { id: 'next-steps', label: 'Next Steps' }
]

export default function FlowpayDashboardPage() {
  const [videoError, setVideoError] = useState(false)
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])



  return (
    <div className="min-h-screen text-content-primary pt-10 pb-0 relative overflow-hidden">
      <CaseStudyDots sections={flowpaySections} accentColor="#e3dac9" />
      <Helmet>
        <title>FlowPay Dashboard — Case Study | Rohit Arote</title>
        <meta name="description" content="A comprehensive financial dashboard designed to simplify multi-currency management and automate global transfers." />
      </Helmet>

      {/* ── 1. Hero Title Section ── */}
      <section className="pt-24 md:pt-32 pb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent-primary/20 blur-[100px] pointer-events-none" />
        <div className="container max-w-4xl flex flex-col items-center text-center relative z-10">
          <h1 className="text-[40px] md:text-[56px] font-semibold leading-[1.07] tracking-[-0.28px] text-content-primary mb-6">
            FlowPay
          </h1>
          <h3 className="text-content-primary font-semibold text-[21px] leading-[1.19] tracking-[0.231px] mb-6">Personal Finance Dashboard</h3>
          <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] max-w-2xl px-4 md:px-0">
            A modern finance dashboard designed to help users track spending, manage budgets,
            monitor investments, and make smarter financial decisions through clear data visualization.
          </p>
        </div>
      </section>

      {/* ── 2. Meta Details Grid ── */}
      <section className="pb-16 pt-8">
        <div className="container max-w-5xl">
          <div className="flex flex-col mb-6 md:mb-8">
            <h4 className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0] mb-2">Project Overview</h4>
            <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary">Work overview</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <div className="bg-black/[0.04] dark:bg-white/[0.02] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center border border-background-border">
              <span className="text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0] text-content-secondary">Role</span>
              <span className="text-[14px] text-content-primary font-semibold leading-[1.29] tracking-[-0.224px]">UI/UX Designer</span>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center border border-background-border">
              <span className="text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0] text-content-secondary">Timeline</span>
              <span className="text-[14px] text-content-primary font-semibold leading-[1.29] tracking-[-0.224px]">2 Weeks</span>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center border border-background-border">
              <span className="text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0] text-content-secondary">Platform</span>
              <span className="text-[14px] text-content-primary font-semibold leading-[1.29] tracking-[-0.224px]">Web Dashboard</span>
            </div>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center border border-background-border">
              <span className="text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0] text-content-secondary">Tools</span>
              <span className="text-[14px] text-content-primary font-semibold leading-[1.29] tracking-[-0.224px]">Figma, Illustrator</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Hero Video Mockup ── */}
      <section className="py-12">
        <div className="container max-w-[1000px]">
          <div className="w-full bg-background-elevated rounded-2xl border border-background-border overflow-hidden relative shadow-mockup min-h-[300px] md:min-h-[500px] flex items-center justify-center">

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
                aria-label="FlowPay dashboard product walkthrough demo"
                className={`w-full h-auto object-cover relative z-10 transition-opacity duration-500 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
                onError={() => setVideoError(true)}
                onLoadedData={(e) => {
                  setVideoLoaded(true);
                  e.currentTarget.parentElement.style.minHeight = 'auto';
                }}
              >
                <source src="/videos/flowpay.mp4" type="video/mp4" />
                Your browser does not support video.
              </video>
            )}
          </div>
        </div>
      </section>

      {/* ── 4. Design Goals (as Research) ── */}
      <div id="research">
        <FlowpayGoalsSection />
      </div>

      {/* ── 5. Define ── */}
      <div id="define">
        <FlowpayDefineSection />
      </div>

      {/* ── 6. Design ── */}
      <div id="design">
        <FlowpayDesignSection />
      </div>

      {/* ── 7. Final UI ── */}
      <div id="final-ui">
        <FlowpayFinalSection />
      </div>

      {/* ── 8. Measuring Success ── */}
      <div id="success">
        <FlowpaySuccessSection />
      </div>

      {/* ── 9. Next Steps ── */}
      <div id="next-steps">
        <FlowpayNextStepsSection />
      </div>

      {/* ── 10. Up Next Navigation Footer ── */}
      <section className="py-16 md:py-24 border-t border-background-border">
        <div className="container max-w-[1000px] flex flex-col items-center justify-center text-center gap-3 md:gap-6">
          <span className="text-[11px] uppercase tracking-[0.25em] text-content-secondary font-bold">
            Up Next
          </span>
          <Link
            to="/projects/careplus"
            className="group flex flex-col items-center gap-3 md:gap-6 text-content-primary hover:text-accent-primary transition-colors relative"
          >
            <h2 className="text-[2rem] md:text-[3.5rem] font-bold tracking-tight uppercase relative z-10 transition-colors group-hover:text-accent-primary">
              Careplus
            </h2>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-20 bg-accent-primary/0 group-hover:bg-accent-primary/10 blur-[60px] transition-all duration-500 rounded-full" />
            <div className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold text-content-secondary group-hover:text-accent-primary transition-colors relative z-10">
              View Case Study <RiArrowRightLine className="group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}
