import { motion } from 'framer-motion'

export default function MeasuringSuccessSection() {
  const metrics = [
    {
      title: "Personalized Discovery",
      desc: "Users discover more relevant music through AI recommendations.."
    },
    {
      title: "User Engagement",
      desc: "Increase average listening sessions and daily activity."
    },
    {
      title: "Social Interaction",
      desc: "Encourage collaborative listening and shared playlists.."
    },
    {
      title: "Playlist Creation",
      desc: "Make organizing music effortless."
    },
    {
      title: "Recommendation Quality",
      desc: "Deliver more relevant suggestions over time."
    },
    {
      title: "User Retention",
      desc: "Create experiences users want to return to every day."
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-content-primary font-bold text-3xl mb-3">
            <span className="text-content-primary">06</span> Measuring success
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h3 className="text-content-primary font-bold text-[18px] mb-2">Success Metrics</h3>
            <p className="text-content-secondary text-[15.5px] leading-relaxed max-w-2xl">
              Success was measured by how effectively the product improves discovery, engagement, personalization, and long-term user satisfaction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-[12px] p-6 relative overflow-hidden flex flex-col justify-center min-h-[140px] shadow-lg"
              >
                {/* Left accent border */}
                <div className="absolute left-0 top-6 bottom-6 w-[3px] bg-[#ffb6b6] rounded-r-full" />

                <h4 className="text-content-primary font-bold text-[15px] mb-2 ml-2">{metric.title}</h4>
                <p className="text-content-secondary text-[14px] leading-relaxed ml-2">{metric.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
