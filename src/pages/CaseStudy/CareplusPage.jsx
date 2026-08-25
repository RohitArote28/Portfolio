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
    <div className=" min-h-screen text-content-primary pt-16 pb-0 relative overflow-hidden">
      <CaseStudyDots sections={careplusSections} accentColor="#e3dac9" />
      <Helmet>
        <title>CarePlus — Case Study | Rohit Arote</title>
        <meta name="description" content="A responsive healthcare website designed to bridge the gap between patients and medical professionals." />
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
      <section className="py-16 md:py-24 border-t border-background-border mt-12 md:mt-16">
        <div className="container max-w-[1000px] flex flex-col items-center justify-center text-center gap-3 md:gap-6">
          <span className="text-[11px] uppercase tracking-[0.25em] text-accent-primary font-bold">
            Up Next
          </span>
          <Link
            to="/projects/synapse"
            className="group flex flex-col items-center gap-3 md:gap-6 text-content-primary hover:text-accent-primary transition-colors relative"
          >
            <h2 className="text-[2.2rem] md:text-[4rem] font-bold tracking-tight uppercase relative z-10 transition-colors group-hover:text-accent-primary">
              Synapse Music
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
