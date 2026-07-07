import { motion } from 'framer-motion'

export default function TestingSection() {
  const goals = [
    "Validate navigation",
    "Evaluate music discovery",
    "Measure recommendation quality",
    "Test collaborative listening",
    "Improve usability"
  ]

  const feedback = [
    "Easy to navigate",
    "Personalized recommendations",
    "Modern visual language",
    "Engaging collaborative features",
    "Smooth user flow"
  ]

  return (
    <section className="py-24 bg-[#101010]">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5"><span className="text-white">04</span> Testing</h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#d1d1d6] text-[15px] md:text-[16px] leading-relaxed mb-16 max-w-3xl"
          >
            Validated the product with users to evaluate usability, navigation, personalization, and collaborative features.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mb-16">
            {/* Testing Goals */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <h3 className="text-white font-bold text-[20px] mb-8">Testing Goals</h3>
              <div className="flex flex-col gap-4 w-full max-w-[340px]">
                {goals.map((goal, idx) => (
                  <div
                    key={idx}
                    className="py-4 px-6 rounded-2xl border border-white/10 bg-gradient-to-b from-[#2a2a2c] to-[#1c1c1e] text-center text-[#e5e5ea] text-[15px] shadow-sm hover:border-white/20 transition-colors"
                  >
                    {goal}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Positive Feedback */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <h3 className="text-white font-bold text-[20px] mb-8">Positive Feedback</h3>
              <div className="flex flex-col gap-4 w-full max-w-[340px]">
                {feedback.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-4 px-6 rounded-2xl border border-white/10 bg-gradient-to-b from-[#2a2a2c] to-[#1c1c1e] text-center text-[#e5e5ea] text-[15px] shadow-sm hover:border-white/20 transition-colors"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-[#d1d1d6] text-[14.5px] leading-relaxed max-w-4xl"
          >
            Based on usability feedback, interactions were refined, navigation simplified, and recommendation flows improved to create a more seamless experience.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
