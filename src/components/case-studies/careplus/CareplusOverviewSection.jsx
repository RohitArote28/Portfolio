import { motion } from 'framer-motion'

export default function CareplusOverviewSection() {
  const details = [
    { label: 'ROLE', value: 'Product Designer' },
    { label: 'TIMELINE', value: '5 Weeks' },
    { label: 'PLATFORM', value: 'Web & Mobile' },
    { label: 'TOOLS', value: 'Figma , Gemini' },
  ]

  return (
    <section className="py-16">
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-2 mb-6 md:mb-10 pl-0 md:pl-2"
        >
          <span className="text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]">
            PROJECT OVERVIEW
          </span>
          <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-5">
            Work overview
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {details.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl py-5 md:py-8 px-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-black/[0.04] dark:bg-white/[0.02] transition-colors"
            >
              <span className="text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0] text-content-secondary">
                {item.label}
              </span>
              <span className="text-[17px] text-content-primary font-[600] leading-[1.24] tracking-[-0.374px] mt-1">
                {item.value}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
