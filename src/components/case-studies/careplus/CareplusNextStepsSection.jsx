import { motion } from 'framer-motion'

export default function CareplusNextStepsSection() {
  const steps = [
    { title: "Patient Portal", text: "Secure dashboard for managing prescriptions and health data." },
    { title: "Digital Records", text: "Seamless integration with hospital EMR systems for real-time history." }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-white mb-5">
            <span className="text-[#e3dac9]">07</span> Next steps
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-[2.5rem] md:text-[3rem] font-bold text-white tracking-tight mb-8">
            The Future of CarePlus
          </h3>
          <p className="text-[#d1d1d6] text-[16px] md:text-[18px] leading-relaxed">
            Following the initial rollout, we aim to integrate a personalized Patient Portal allowing for secure access to medical records, direct messaging with care teams, and AI-powered health monitoring insights.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/[0.02] border border-white/5 rounded-2xl p-8 flex flex-col gap-3 text-left hover:bg-white/[0.02] transition-colors"
            >
              <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-white">{step.title}</h4>
              <p className="text-[#cccccc] text-[14px] font-normal leading-[1.43] tracking-[-0.224px]">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
