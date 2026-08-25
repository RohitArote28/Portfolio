import { motion } from 'framer-motion'

export default function CareplusSuccessSection() {
  const metrics = [
    { title: "APPOINTMENT COMPLETION", text: "Successful booking rate after initial search." },
    { title: "DOCTOR DISCOVERY", text: "Average time to find a relevant specialist." },
    { title: "Navigation Efficiency", text: "Reduction in user path clicks to critical info." },
    { title: "ACCESSIBILITY", text: "Full AA compliance for diverse patient needs." },
    { title: "TRUST & CREDIBILITY", text: "Measured through user trust perception surveys." },
    { title: "RESPONSIVE EXPERIENCE", text: "Feature parity across all tested breakpoints." },
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
            <span className="text-accent-primary">06</span> Measuring success
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        {/* Intro */}
        <div className="mb-9 md:mb-12 max-w-2xl">
          <h3 className="text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-content-primary mb-2">Success Metrics</h3>
          <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
            To evaluate the effectiveness of the redesign, I defined key UX metrics aligned with the project's goals.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-black/[0.04] dark:bg-white/[0.02] rounded-xl p-4 md:p-8 flex flex-col gap-2 border-l-[4px] border-l-[#c8ba9d] border-t border-r border-b border-background-border shadow-lg border border-background-border"
            >
              <h4 className="text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0] text-content-primary">{metric.title}</h4>
              <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px]">
                {metric.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
