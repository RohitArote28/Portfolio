import { motion } from 'framer-motion'

export default function CareplusDefineSection() {
  const journeySteps = [
    { num: '1', title: 'Discover', desc: 'Researching medical needs' },
    { num: '2', title: 'Find Doctor', desc: 'Locating top specialists' },
    { num: '3', title: 'Book', desc: 'Securing an appointment' },
    { num: '4', title: 'Connect', desc: 'Long-term care engagement' }
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
            <span className="text-accent-primary">02</span> Define
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        {/* Product Vision */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <span className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0] mb-4">
            PRODUCT VISION
          </span>
          <h3 className="text-[34px] md:text-[40px] font-[600] leading-[1.10] tracking-0 text-content-primary">
            Defining the Experience
          </h3>
        </div>

        {/* Problem Statement Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-2xl p-5 md:p-12 mb-20 max-w-4xl mx-auto shadow-lg"
        >
          <h4 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-content-primary mb-6">Problem Statement</h4>
          <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
            Patients often struggle with fragmented healthcare experiences where finding doctors and booking appointments is cumbersome, leading to delayed care. CarePlus aims to unify these touchpoints into a single, high-trust digital ecosystem that empowers patients with clarity and control over their health journey.
          </p>
        </motion.div>

        {/* Journey Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-center md:items-start max-w-4xl mx-auto relative"
        >
          {journeySteps.map((step, i) => (
            <div key={i} className="flex flex-row md:flex-col items-center md:flex-1 relative w-full md:w-auto py-4 md:py-0 text-center">
              {/* Divider between items on desktop */}
              {i !== 0 && (
                <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-[1px] h-32 bg-content-primary/5" />
              )}
              {/* Divider between items on mobile */}
              {i !== 0 && (
                <div className="md:hidden absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-content-primary/5" />
              )}

              <div className="flex flex-col items-center justify-center w-full">
                <div className="w-[42px] h-[42px] rounded-full bg-[#0c66e4] flex items-center justify-center text-white font-medium text-[15px] mb-5">
                  {step.num}
                </div>
                <h5 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary mb-2">{step.title}</h5>
                <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px]">{step.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
