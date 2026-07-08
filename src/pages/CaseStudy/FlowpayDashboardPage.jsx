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

export default function FlowpayDashboardPage() {
  const [videoError, setVideoError] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const cards = [
    { num: '01', title: "Unified account balance", text: "Aggregate multiple banking API accounts into a single real-time clean balance sheet view." },
    { num: '02', title: "AI spending insights", text: "Identify recurring subscriptions, unexpected charges, and budget overrun warnings automatically." },
    { num: '03', title: "Custom category tracking", text: "Create drag-and-drop folders to customize transaction tagging without rigid templates." },
    { num: '04', title: "Dynamic visual reports", text: "Interactive charts that expand and segment transactions on click, preventing scroll overload." },
    { num: '05', title: "Cashflow forecasting", text: "Predictive engine mapping out future month balances based on average utilities and histories." },
    { num: '06', title: "Automated bill alerts", text: "Integrated calendar showing pending drafts and reminders before overdraft fees occur." },
  ]

  const metrics = [
    { value: '$420', title: 'Average Saved Monthly', desc: 'Beta testers optimized subscription models and caught hidden fees.' },
    { value: '92%', title: 'Increased Engagement', desc: 'Users logged in daily to review real-time interactive charts.' },
    { value: '30m', title: 'Faster Reconciliation', desc: 'Average user spent less time bookkeeping using autofilters.' },
  ]

  return (
    <div className="bg-[#050508] min-h-screen text-white pt-10 pb-0 relative overflow-hidden">
      <Helmet>
        <title>Flowpay Dashboard — Case Study | Rohit Arote</title>
        <meta name="description" content="A finance dashboard design concept focusing on transaction clarity, forecasting, and clean visual layouts." />
      </Helmet>

      {/* ── 1. Hero Title Section ── */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#7B61FF]/20 blur-[100px] pointer-events-none" />
        <div className="container max-w-4xl flex flex-col items-center text-center relative z-10">
          <h1 className="text-[clamp(3.5rem,6vw,5.5rem)] font-bold tracking-tight bg-gradient-to-r from-[#9A82D6] via-[#8a72cf] to-[#7B61FF] text-transparent bg-clip-text mb-6">
            FlowPay
          </h1>
          <h3 className="text-white font-bold text-[15px] md:text-[16px] mb-6">Personal Finance Dashboard</h3>
          <p className="text-[15px] md:text-[16px] text-white/60 max-w-2xl leading-relaxed">
            A modern finance dashboard designed to help users track spending, manage budgets,
            monitor investments, and make smarter financial decisions through clear data visualization.
          </p>
        </div>
      </section>

      {/* ── 2. Meta Details Grid ── */}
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
              <span className="text-[13.5px] text-white/90 font-medium tracking-wide">2 Weeks</span>
            </div>
            <div className="bg-[#313038] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#8f82be]">Platform</span>
              <span className="text-[13.5px] text-white/90 font-medium tracking-wide">Web Dashboard</span>
            </div>
            <div className="bg-[#313038] rounded-[10px] p-5 md:p-6 flex flex-col gap-1.5 items-center justify-center text-center">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#8f82be]">Tools</span>
              <span className="text-[13.5px] text-white/90 font-medium tracking-wide">Figma, Illustrator</span>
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
                  Save your video as <strong className="text-white font-semibold">flowpay.mp4</strong> in the <strong className="text-white font-semibold">public</strong> folder to display it here.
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
                poster="/flowpay-final-ui.png"
                className="w-full h-auto object-cover relative z-10"
                onError={() => setVideoError(true)}
                onLoadedData={(e) => { e.currentTarget.parentElement.style.minHeight = 'auto'; }}
              >
                <source src="/flowpay.mp4" type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      </section>

      {/* ── 4. Design Goals ── */}
      <FlowpayGoalsSection />

      {/* ── 5. Define ── */}
      <FlowpayDefineSection />

      {/* ── 6. Design ── */}
      <FlowpayDesignSection />

      {/* ── 7. Final UI ── */}
      <FlowpayFinalSection />

      {/* ── 8. Measuring Success ── */}
      <FlowpaySuccessSection />

      {/* ── 9. Next Steps ── */}
      <FlowpayNextStepsSection />

      {/* ── 10. Up Next Navigation Footer ── */}
      <section className="py-24 border-t border-white/5 bg-[#050505]">
        <div className="container max-w-[1000px] flex flex-col items-center justify-center text-center gap-6">
          <span className="text-[11px] uppercase tracking-[0.25em] text-cyan-400 font-bold">
            Up Next
          </span>
          <Link
            to="/projects/careplus"
            className="group flex flex-col items-center gap-6 text-white hover:text-cyan-400 transition-colors relative"
          >
            <h2 className="text-[2rem] md:text-[3.5rem] font-bold tracking-tight uppercase relative z-10 transition-colors group-hover:text-cyan-400">
              Careplus
            </h2>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-20 bg-cyan-600/0 group-hover:bg-cyan-600/10 blur-[60px] transition-all duration-500 rounded-full" />
            <div className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold text-[#71717a] group-hover:text-cyan-400 transition-colors relative z-10">
              View Case Study <RiArrowRightLine className="group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}
