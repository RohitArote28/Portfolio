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
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5">
            <span className="text-[#9A82D6]">06</span> Measuring success
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        {/* Intro */}
        <div className="mb-12 max-w-2xl">
          <h3 className="text-white font-semibold text-[16px] mb-2">Success Metrics</h3>
          <p className="text-[#d1d1d6] text-[15.5px] leading-relaxed">
            To evaluate the effectiveness of the redesign, I defined key UX metrics aligned with the project's goals.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-[#121214] rounded-xl p-6 md:p-8 flex flex-col gap-2 border-l-[4px] border-l-[#f0b5aa] border-t border-r border-b border-white/5 shadow-lg"
            >
              <h4 className="text-white font-bold text-[13px] uppercase tracking-wide">{metric.title}</h4>
              <p className="text-[#a1a1aa] text-[14px] leading-relaxed">
                {metric.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
