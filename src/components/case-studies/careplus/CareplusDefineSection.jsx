import { motion } from 'framer-motion'

export default function CareplusDefineSection() {
  const journeySteps = [
    { num: '1', title: 'Discover', desc: 'Researching medical needs' },
    { num: '2', title: 'Find Doctor', desc: 'Locating top specialists' },
    { num: '3', title: 'Book', desc: 'Securing an appointment' },
    { num: '4', title: 'Connect', desc: 'Long-term care engagement' }
  ]

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5">
            <span className="text-[#9A82D6]">02</span> Define
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        {/* Product Vision */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#6b5ecc] uppercase mb-4">
            PRODUCT VISION
          </span>
          <h3 className="text-[2.2rem] md:text-[3rem] font-bold text-white tracking-tight">
            Defining the Experience
          </h3>
        </div>

        {/* Problem Statement Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#121214] border border-white/5 rounded-2xl p-8 md:p-12 mb-20 max-w-4xl mx-auto shadow-lg"
        >
          <h4 className="text-xl md:text-[22px] font-semibold text-white mb-6">Problem Statement</h4>
          <p className="text-[#d1d1d6] text-[16px] md:text-[17px] leading-relaxed">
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
            <div key={i} className="flex flex-row md:flex-col items-center md:flex-1 relative w-full md:w-auto py-6 md:py-0 text-center">
              {/* Divider between items on desktop */}
              {i !== 0 && (
                <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-[1px] h-32 bg-white/5" />
              )}
              {/* Divider between items on mobile */}
              {i !== 0 && (
                <div className="md:hidden absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-white/5" />
              )}

              <div className="flex flex-col items-center justify-center w-full">
                <div className="w-[42px] h-[42px] rounded-full bg-[#0c66e4] flex items-center justify-center text-white font-medium text-[15px] mb-5">
                  {step.num}
                </div>
                <h5 className="text-white font-medium text-[16px] mb-2">{step.title}</h5>
                <p className="text-[#a1a1aa] text-[13px]">{step.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
