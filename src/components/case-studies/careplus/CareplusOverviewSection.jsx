import { motion } from 'framer-motion'

export default function CareplusOverviewSection() {
  const details = [
    { label: 'ROLE', value: 'Product Designer' },
    { label: 'TIMELINE', value: '5 Weeks' },
    { label: 'PLATFORM', value: 'Web & Mobile' },
    { label: 'TOOLS', value: 'Figma , Gemini' },
  ]

  return (
    <section className="py-16 bg-[#0a0a0a]">
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-2 mb-10 pl-0 md:pl-2"
        >
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#a1a1aa] uppercase">
            PROJECT OVERVIEW
          </span>
          <h2 className="text-3xl font-semibold text-white tracking-tight">
            Work overview
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {details.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#121214] border border-white/5 rounded-xl py-8 px-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-[#18181b] transition-colors"
            >
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#e6a89c] font-bold">
                {item.label}
              </span>
              <span className="text-[15px] text-[#e4e4e7] font-medium mt-1">
                {item.value}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
