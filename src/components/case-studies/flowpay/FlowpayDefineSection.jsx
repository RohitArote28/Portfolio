import { motion } from 'framer-motion'

export default function FlowpayDefineSection() {
  const goals = [
    "Improve financial visibility",
    "Simplify budget management",
    "Organize transaction tracking",
    "Build a scalable interface"
  ]

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5">
            <span className="text-[#a38eee]">02</span> Define
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        {/* Product Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pl-0 md:pl-16 max-w-4xl mb-32"
        >
          <h3 className="text-white font-semibold text-[17px] mb-1">Product Vision</h3>
          <p className="text-[#d1d1d6] text-[18px] md:text-[20px] leading-snug tracking-wide">
            FlowPay is designed to simplify financial management by bringing budgets, transactions, savings, and analytics into one organized workspace. The focus is on helping users quickly understand their finances and confidently make better financial decisions.
          </p>
        </motion.div>

        {/* Design Goals */}
        <div className="flex flex-col items-center mb-10">
          <h3 className="text-white font-medium text-[22px] mb-10 text-center">Design goals</h3>
          <div className="flex flex-col gap-4 w-full max-w-[500px]">
            {goals.map((goal, i) => (
              <motion.div
                key={goal}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="py-5 px-6 rounded-2xl bg-gradient-to-b from-[#3a3a3e] to-[#2c2c30] border border-white/5 text-center text-white/90 text-[15px] shadow-sm"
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
