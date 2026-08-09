import { motion } from 'framer-motion'

export default function FlowpayNextStepsSection() {
  return (
    <section className="py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-semibold text-[34px] leading-[1.47] tracking-[-0.374px] mb-5">
            <span className="text-[#e3dac9]">06</span> Next steps
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pl-0 md:pl-24 max-w-4xl"
        >
          <p className="text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px] mb-8">
            The current version establishes a strong foundation for a modern financial management platform. Future iterations will expand the experience with investment analytics, recurring payments, AI-powered financial insights, personalized budgeting recommendations, and goal tracking.
          </p>
          <p className="text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
            As the platform grows, the existing design system will continue supporting new features while maintaining consistency across the entire product. The long-term vision is to create a flexible financial ecosystem that helps users better understand, manage, and improve their financial well-being
          </p>
        </motion.div>
      </div>
    </section>
  )
}
