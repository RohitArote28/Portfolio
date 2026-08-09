import { motion } from 'framer-motion'

export default function CareplusResearchSection() {
  const cards = [
    { title: "Finding Healthcare Services", text: "Users need a faster way to find the right healthcare services." },
    { title: "Doctor Discovery", text: "Patients want clear doctor profiles before making appointments" },
    { title: "Appointment Booking", text: "Complicated booking flows increase drop-offs and user frustration." },
    { title: "Mobile Accessibility", text: "A responsive experience is essential for users on every device." },
    { title: "Health Information", text: "Medical content should be easy to scan and understand quickly." },
    { title: "Clear Navigation", text: "Important actions should always be simple to find and access." },
  ]

  const approaches = [
    "Competitive Analysis",
    "Healthcare Website Audit",
    "User Journey Mapping",
    "Responsive Design Review"
  ]

  const patientNeeds = [
    "1) Fast access to doctors and services.",
    "2) Simple appointment booking process.",
    "3) Clear medical information.",
    "4) Mobile-friendly browsing."
  ]

  const designOpportunities = [
    "1) Improve navigation hierarchy.",
    "2) Highlight important actions.",
    "3) Reduce booking complexity.",
    "4) Build trust through a clean visual design."
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-white mb-5">
            <span className="text-[#e3dac9]">01</span> Research
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        {/* Intro Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px] mb-12 max-w-5xl"
        >
          Before designing the interface, I reviewed modern healthcare websites to understand how patients search for doctors, book appointments, and access medical information. The goal was to identify common usability issues and create a trustworthy, easy-to-navigate experience.
        </motion.p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white/[0.02] rounded-2xl py-4 px-6 md:py-5 md:px-8 flex flex-col gap-3 border-l-[4px] border-l-[#e3dac9] border-t border-r border-b border-white/5 shadow-lg border border-white/5"
            >
              <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-white">{card.title}</h4>
              <p className="text-[#cccccc] text-[14px] font-normal leading-[1.43] tracking-[-0.224px]">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Research Approach */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-32"
        >
          <h3 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-white mb-8">Research Approach</h3>
          <div className="flex flex-col gap-4 w-full max-w-[400px]">
            {approaches.map((item, i) => (
              <div
                key={i}
                className="w-full bg-white/[0.02] border border-white/10 rounded-2xl py-4 flex items-center justify-center text-white font-[600] text-[17px] leading-[1.24] tracking-[-0.374px]"
              >
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Key Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <h3 className="text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-white mb-16">Key Insights</h3>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-4 max-w-4xl mx-auto">
            {/* Patient Needs */}
            <div className="flex flex-col items-center text-center">
              <h4 className="text-[#c8ba9d] text-[21px] font-[600] leading-[1.19] tracking-[0.231px] mb-6 tracking-wide">Patient Needs</h4>
              <div className="h-6 w-[2px] bg-white mb-10" />
              <div className="flex flex-col gap-8 items-start text-left w-full max-w-[340px] mx-auto">
                {patientNeeds.map((need, i) => (
                  <p key={i} className="text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
                    {need}
                  </p>
                ))}
              </div>
            </div>

            {/* Design Opportunities */}
            <div className="flex flex-col items-center text-center">
              <h4 className="text-[#c8ba9d] text-[21px] font-[600] leading-[1.19] tracking-[0.231px] mb-6 tracking-wide">Design Opportunities</h4>
              <div className="h-6 w-[2px] bg-white mb-10" />
              <div className="flex flex-col gap-8 items-start text-left w-full max-w-[340px] mx-auto">
                {designOpportunities.map((opp, i) => (
                  <p key={i} className="text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
                    {opp}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
