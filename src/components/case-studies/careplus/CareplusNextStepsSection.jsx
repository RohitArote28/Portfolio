import { motion } from 'framer-motion'

export default function CareplusNextStepsSection() {
  const steps = [
    { title: "Patient Portal", text: "Secure dashboard for managing prescriptions and health data." },
    { title: "Digital Records", text: "Seamless integration with hospital EMR systems for real-time history." }
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
            <span className="text-accent-primary">07</span> Next steps
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h3 className="text-[2.5rem] md:text-[3rem] font-bold text-content-primary tracking-tight mb-6 md:mb-8">
            The Future of CarePlus
          </h3>
          <p className="text-content-secondary text-[16px] md:text-[18px] leading-relaxed">
            Following the initial rollout, we aim to integrate a personalized Patient Portal allowing for secure access to medical records, direct messaging with care teams, and AI-powered health monitoring insights.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 max-w-3xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-2xl p-5 md:p-8 flex flex-col gap-3 text-left hover:bg-black/[0.04] dark:bg-white/[0.02] transition-colors"
            >
              <h4 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary">{step.title}</h4>
              <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px]">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
