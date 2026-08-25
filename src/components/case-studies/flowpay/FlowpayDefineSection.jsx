import { motion } from 'framer-motion'

export default function FlowpayDefineSection() {
  const goals = [
    "Improve financial visibility",
    "Simplify budget management",
    "Organize transaction tracking",
    "Build a scalable interface"
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-content-primary font-semibold text-[34px] leading-[1.47] tracking-[-0.374px] mb-3">
            <span className="text-accent-primary">02</span> Define
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        {/* Product Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pl-0 md:pl-16 max-w-4xl mb-32"
        >
          <h3 className="text-content-primary font-semibold text-[17px] leading-[1.24] tracking-[-0.374px] mb-1">Product Vision</h3>
          <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
            FlowPay is designed to simplify financial management by bringing budgets, transactions, savings, and analytics into one organized workspace. The focus is on helping users quickly understand their finances and confidently make better financial decisions.
          </p>
        </motion.div>

        {/* Design Goals */}
        <div className="flex flex-col items-center mb-6 md:mb-10">
          <h3 className="text-content-primary font-semibold text-[21px] leading-[1.19] tracking-[0.231px] mb-6 md:mb-10 text-center">Design goals</h3>
          <div className="flex flex-col gap-3 md:gap-4 w-full max-w-[500px]">
            {goals.map((goal, i) => (
              <motion.div
                key={goal}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="py-5 px-4 md:px-6 rounded-2xl bg-gradient-to-b from-black/[0.04] to-black/[0.01] dark:from-[#3a3a3e] dark:to-[#2c2c30] border border-background-border text-center text-content-primary font-semibold text-[17px] leading-[1.24] tracking-[-0.374px] shadow-sm"
              >
                {goal}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
