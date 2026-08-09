import { motion } from 'framer-motion'
import {
  RiPieChart2Line,
  RiWallet3Line,
  RiBarChartBoxLine,
  RiCodeSSlashLine,
  RiLayoutMasonryLine,
  RiPaletteLine
} from 'react-icons/ri'

export default function FlowpayGoalsSection() {
  const cards = [
    {
      icon: RiPieChart2Line,
      title: "Clear Financial Overview",
      text: "Present balances, spending, and savings in a way that's instantly understandable."
    },
    {
      icon: RiWallet3Line,
      title: "Easy Budget Tracking",
      text: "Help users monitor monthly budgets through clear progress indicators and spending summaries."
    },
    {
      icon: RiBarChartBoxLine,
      title: "Better Spending Insights",
      text: "Visualize income and expenses with meaningful charts that reveal financial patterns."
    },
    {
      icon: RiCodeSSlashLine,
      title: "Reusable UI Components",
      text: "Create reusable components that support future dashboard expansion."
    },
    {
      icon: RiLayoutMasonryLine,
      title: "Responsive Dashboard Layout",
      text: "Reduce friction by organizing financial tools into a simple, predictable layout."
    },
    {
      icon: RiPaletteLine,
      title: "Modern Visual System",
      text: "Ensure the dashboard remains usable across different screen sizes and devices."
    }
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-semibold text-[34px] leading-[1.47] tracking-[-0.374px] mb-5">
            <span className="text-[#e3dac9]">01</span> Design Goals
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        <p className="text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px] mb-12 max-w-5xl">
          The goal of FlowPay was to design a modern financial dashboard that transforms complex financial information into a clean, easy-to-understand experience. Rather than overwhelming users with numbers, the interface prioritizes visual hierarchy, quick insights, and efficient workflows that support everyday financial decisions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white/[0.02] rounded-2xl py-4 px-6 md:py-5 md:px-8 flex flex-col gap-3 border-l-[4px] border-l-[#e3dac9] border-t border-r border-b border-white/5 border border-white/5"
              >
                <div className="text-[#e3dac9] text-[24px] mb-1">
                  <Icon />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-[17px] leading-[1.24] tracking-[-0.374px] mb-2">{card.title}</h4>
                  <p className="text-[#cccccc] text-[14px] font-normal leading-[1.43] tracking-[-0.224px] line-clamp-3">
                    {card.text}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
