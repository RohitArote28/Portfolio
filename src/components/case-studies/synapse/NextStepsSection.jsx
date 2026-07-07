import { motion } from 'framer-motion'

export default function NextStepsSection() {
  return (
    <section className="py-24 bg-[#050508]">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5">
            <span className="text-white">07</span> Next steps
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto flex flex-col gap-8 md:pl-8 lg:pl-16 mt-16"
        >
          <p className="text-[#d1d1d6] text-[16px] leading-relaxed">
            The current product establishes a strong foundation for AI-powered music streaming. Future iterations will continue expanding personalization, collaboration, and intelligent music experiences.
          </p>
          <p className="text-[#d1d1d6] text-[16px] leading-relaxed">
            Future development will explore voice-powered AI interactions, wearable integration, collaborative playlist editing, concert discovery, contextual mood detection, cross-device continuity, and more advanced recommendation models.
          </p>
          <p className="text-[#d1d1d6] text-[16px] leading-relaxed">
            The long-term vision is to build a music platform that understands every listener personally, making music discovery feel natural, social, and uniquely tailored to each individua
          </p>
        </motion.div>
      </div>
    </section>
  )
}
