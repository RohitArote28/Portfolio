import { motion } from 'framer-motion'

export default function DefineSection() {
  const goals = [
    "Simplify music discovery",
    "Personalize every listening session",
    "Encourage social interaction",
    "Reduce navigation effort",
    "Create an immersive listening experience"
  ]

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5"><span className="text-[#9A82D6]">02</span> Define</h2>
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
            Design a music streaming platform that feels intelligent, personal, and collaborative
            by combining AI-powered recommendations with meaningful social experiences.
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

        {/* Core Features */}
        <div className="mt-24 pb-10 flex flex-col items-center">
          <div className="bg-[#121212] rounded-3xl p-8 md:p-14 w-full max-w-4xl border border-white/5 shadow-2xl">
            <h3 className="text-white font-semibold text-[18px] mb-12 text-center">Core Features</h3>

            <div className="flex flex-col gap-8">
              {[
                { title: "AI Discovery", desc: "Recommend music based on listening behavior, mood, and personal taste." },
                { title: "Interactive Lyrics", desc: "Enhance engagement with synchronized lyrics, artist information, and song credits." },
                { title: "AI Assistant", desc: "Help users discover music, build playlists, and receive personalized suggestions." },
                { title: "Smart Search", desc: "Search intelligently across songs, artists, albums, playlists, and genres." },
                { title: "Adaptive Personalization", desc: "Continuously improve recommendations through user behavior and listening patterns." },
                { title: "Jam With Friends", desc: "Create collaborative listening sessions with shared queues and live interaction." }
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="text-[15px] md:text-[16px] leading-relaxed"
                >
                  <span className="text-[#68dede] font-semibold">{feature.title}</span>
                  <span className="text-white/80"> : {feature.desc}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* User Journey */}
        <div className="mt-32 pb-20 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#296D8E] rounded-[24px] py-9 px-6 w-full max-w-[320px] flex flex-col items-center shadow-[0_0_40px_rgba(41,109,142,0.12)]"
          >
            <h3 className="text-white font-semibold text-[17px] mb-8 text-center tracking-wide">User Journey</h3>

            <div className="flex flex-col items-center gap-2.5 text-center">
              <div className="text-white text-[15px] font-medium">Discover Music</div>
              <div className="text-[#ff2a2a] text-md font-light">↓</div>

              <div className="text-white text-[15px] font-medium leading-snug">Personalized<br />Recommendations</div>
              <div className="text-[#ff2a2a] text-md font-light">↓</div>

              <div className="text-white text-[15px] font-medium">Play Music</div>
              <div className="text-[#ff2a2a] text-md font-light">↓</div>

              <div className="text-white text-[15px] font-medium">Explore Artists</div>
              <div className="text-[#ff2a2a] text-md font-light">↓</div>

              <div className="text-white text-[15px] font-medium">Jam With Friends</div>
              <div className="text-[#ff2a2a] text-md font-light">↓</div>

              <div className="text-white text-[15px] font-medium">Save Favorites</div>
              <div className="text-[#ff2a2a] text-md font-light">↓</div>

              <div className="text-white text-[15px] font-medium">Return Daily</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
