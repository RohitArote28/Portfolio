import { motion } from 'framer-motion'

export default function FlowpayNextStepsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-content-primary font-semibold text-[34px] leading-[1.47] tracking-[-0.374px] mb-3">
            <span className="text-accent-primary">06</span> Next steps
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pl-0 md:pl-24 max-w-4xl"
        >
          <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] mb-6 md:mb-8">
            The current version establishes a strong foundation for a modern financial management platform. Future iterations will expand the experience with investment analytics, recurring payments, AI-powered financial insights, personalized budgeting recommendations, and goal tracking.
          </p>
          <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
            As the platform grows, the existing design system will continue supporting new features while maintaining consistency across the entire product. The long-term vision is to create a flexible financial ecosystem that helps users better understand, manage, and improve their financial well-being
          </p>
        </motion.div>
      </div>
    </section>
  )
}
