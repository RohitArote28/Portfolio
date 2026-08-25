import { motion } from 'framer-motion'

export default function FlowpaySuccessSection() {
  const cards = [
    {
      title: "Clear Financial Overview",
      text: "Users discover more relevant music through AI recommendations.."
    },
    {
      title: "Clear Financial Overview",
      text: "Financial information is organized into clear visual sections that improve understanding at a glance."
    },
    {
      title: "Simplified Budget Tracking",
      text: "Progress indicators help users monitor spending and manage monthly budgets more effectively."
    },
    {
      title: "Efficient Transaction Management",
      text: "Search, filters, and categorized records reduce the time required to find financial information"
    },
    {
      title: "Improved Data Visualization",
      text: "Charts and KPI cards make spending trends and financial performance easier to interpret."
    },
    {
      title: "Consistent Design System",
      text: "Reusable components create a cohesive experience across every dashboard screen."
    }
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-content-primary font-semibold text-[34px] leading-[1.47] tracking-[-0.374px] mb-3">
            <span className="text-accent-primary">05</span> Measuring success
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        {/* Success Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-9 md:mb-12"
        >
          <h3 className="text-content-primary font-semibold text-[15px] mb-2">Success Metrics</h3>
          <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] max-w-4xl">
            The project focused on creating a dashboard that improves usability, readability, and financial awareness while maintaining a scalable interface for future growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-black/[0.04] dark:bg-white/[0.02] rounded-2xl py-4 px-4 md:py-5 md:px-8 flex flex-col gap-3 border-l-[4px] border-l-[#e3dac9] border-t border-r border-b border-background-border border border-background-border"
            >
              <div>
                <h4 className="text-content-primary font-semibold text-[17px] leading-[1.24] tracking-[-0.374px] mb-2">{card.title}</h4>
                <p className="text-content-secondary text-[14px] font-normal leading-[1.43] tracking-[-0.224px]">
                  {card.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
