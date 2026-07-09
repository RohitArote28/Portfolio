import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { RiArrowRightLine } from 'react-icons/ri'

import CareplusHeroSection from '../../components/case-studies/careplus/CareplusHeroSection'
import CareplusOverviewSection from '../../components/case-studies/careplus/CareplusOverviewSection'
import CareplusVideoSection from '../../components/case-studies/careplus/CareplusVideoSection'
import CareplusResearchSection from '../../components/case-studies/careplus/CareplusResearchSection'
import CareplusDefineSection from '../../components/case-studies/careplus/CareplusDefineSection'
import CareplusDesignSection from '../../components/case-studies/careplus/CareplusDesignSection'
import CareplusResponsiveSection from '../../components/case-studies/careplus/CareplusResponsiveSection'
import CareplusFinalSection from '../../components/case-studies/careplus/CareplusFinalSection'
import CareplusSuccessSection from '../../components/case-studies/careplus/CareplusSuccessSection'
import CareplusNextStepsSection from '../../components/case-studies/careplus/CareplusNextStepsSection'

import CaseStudyDots from '../../components/ui/CaseStudyDots/CaseStudyDots'

const careplusSections = [
  { id: 'research', label: 'Research' },
  { id: 'define', label: 'Define' },
  { id: 'design', label: 'Design' },
  { id: 'responsive', label: 'Responsive Design' },
  { id: 'final-ui', label: 'Final UI' },
  { id: 'success', label: 'Measuring Success' },
  { id: 'next-steps', label: 'Next Steps' }
]

export default function CareplusPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white pt-16 pb-0 relative overflow-hidden">
      <CaseStudyDots sections={careplusSections} accentColor="#6b5ecc" />
      <Helmet>
        <title>CarePlus — Case Study | Rohit Arote</title>
        <meta name="description" content="A responsive healthcare website designed to bridge the gap between patients and medical professionals." />
        <link rel="preload" as="video" href="/videos/careplus.mp4" type="video/mp4" />
      </Helmet>

      {/* ── 1. Hero Title Section ── */}
      <CareplusHeroSection />

      {/* ── 2. Meta Details Grid ── */}
      <CareplusOverviewSection />

      {/* ── 3. Hero Video ── */}
      <CareplusVideoSection />

      {/* ── 4. Research Section ── */}
      <div id="research">
        <CareplusResearchSection />
      </div>

      {/* ── 5. Define Section ── */}
      <div id="define">
        <CareplusDefineSection />
      </div>

      {/* ── 6. Design Section ── */}
      <div id="design">
        <CareplusDesignSection />
      </div>

      {/* ── 7. Responsive Design Section ── */}
      <div id="responsive">
        <CareplusResponsiveSection />
      </div>

      {/* ── 8. Final UI Section ── */}
      <div id="final-ui">
        <CareplusFinalSection />
      </div>

      {/* ── 9. Measuring Success Section ── */}
      <div id="success">
        <CareplusSuccessSection />
      </div>

      {/* ── 10. Next Steps Section ── */}
      <div id="next-steps">
        <CareplusNextStepsSection />
      </div>

      {/* ── 11. Up Next Navigation Footer ── */}
      <section className="py-24 border-t border-white/5 bg-[#050505] mt-16">
        <div className="container max-w-[1000px] flex flex-col items-center justify-center text-center gap-6">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#6b5ecc] font-bold">
            Up Next
          </span>
          <Link
            to="/projects/synapse"
            className="group flex flex-col items-center gap-6 text-white hover:text-[#6b5ecc] transition-colors relative"
          >
            <h2 className="text-[2.2rem] md:text-[4rem] font-bold tracking-tight uppercase relative z-10 transition-colors group-hover:text-[#6b5ecc]">
              Synapse Music
            </h2>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-20 bg-[#6b5ecc]/0 group-hover:bg-[#6b5ecc]/10 blur-[60px] transition-all duration-500 rounded-full" />
            <div className="flex items-center gap-2 text-[12px] uppercase tracking-widest font-bold text-[#71717a] group-hover:text-[#6b5ecc] transition-colors relative z-10">
              View Case Study <RiArrowRightLine className="group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}
