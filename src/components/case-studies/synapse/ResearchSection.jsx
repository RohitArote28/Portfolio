import { motion } from 'framer-motion'
import {
  RiCompass3Line,
  RiChat1Line,
  RiMegaphoneLine,
  RiHistoryLine,
  RiPlayListLine,
  RiClapperboardLine
} from 'react-icons/ri'

export default function ResearchSection() {
  const cards = [
    {
      icon: RiCompass3Line,
      title: "Personalized Discovery",
      text: "Understanding how users discover new artists, albums, and genres."
    },
    {
      icon: RiChat1Line,
      title: "Music Consumption",
      text: "Analyzing daily listening habits across different moods and activities."
    },
    {
      icon: RiMegaphoneLine,
      title: "Social Listening",
      text: "Exploring how friends can connect through collaborative music experiences."
    },
    {
      icon: RiHistoryLine,
      title: "AI in Music",
      text: "Researching opportunities for AI-driven recommendations and smart assistance."
    },
    {
      icon: RiPlayListLine,
      title: "Playlist Behavior",
      text: "Understanding how users organize, revisit, and manage their music libraries."
    },
    {
      icon: RiClapperboardLine,
      title: "Artist Exploration",
      text: "Learning how users discover new artists beyond individual songs."
    }
  ]

  return (
    <section className="py-16">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-content-primary font-bold text-3xl mb-3"><span className="text-[#7e22ce] dark:text-[#9A82D6]">01</span> Research</h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>
        <p className="text-content-primary/80 text-[15px] mb-12 max-w-5xl leading-relaxed">
          Researched user behaviors, modern streaming platforms, and emerging AI trends to understand how people discover, enjoy, and share music today.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-black/[0.04] dark:bg-white/[0.02] rounded-xl py-3 px-6 md:py-4 md:px-8 flex flex-col gap-3 border-l-[3px] border-l-[#9A82D6] border border-background-border"
              >
                <div className="text-[#7e22ce] dark:text-[#9A82D6] text-xl mb-1">
                  <Icon />
                </div>
                <div>
                  <h4 className="text-content-primary font-semibold text-[15px] mb-2">{card.title}</h4>
                  <p className="text-content-secondary text-[13px] leading-relaxed">
                    {card.text}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Research Approach Section */}
        <div className="mt-32 flex flex-col items-center">
          <h3 className="text-content-primary font-medium text-[22px] mb-8 text-center">Research Approach</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl w-full px-4">
            {[
              "Competitive Analysis", "User Interviews",
              "Market Research", "User Journey Mapping",
              "Feature Benchmarking", "AI Trend Analysis"
            ].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="py-2.5 px-6 rounded-2xl bg-black/[0.04] dark:bg-white/[0.02] border border-background-border text-center text-content-primary/80 text-[14.5px] shadow-sm"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Key Insights Section */}
        <div className="mt-32 pb-10">
          <h3 className="text-content-primary font-medium text-[22px] mb-16 text-center">Key Insights</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 max-w-4xl mx-auto px-4">
            {/* User Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center w-full"
            >
              <div className="flex flex-col items-center mb-10 w-full">
                <h4 className="text-[#7e22ce] dark:text-[#9A82D6] font-medium text-[17px] mb-4">User</h4>
                <div className="w-[1.5px] h-6 bg-content-primary/60"></div>
              </div>
              <div className="flex justify-center w-full">
                <ul className="space-y-6 text-content-primary/90 dark:text-content-primary/90 dark:text-[#e5e5ea] text-[15px] flex flex-col items-start">
                  <li className="flex gap-2"><span>1)</span> <span>Want effortless music discovery.</span></li>
                  <li className="flex gap-2"><span>2)</span> <span>Enjoy personalized recommendations.</span></li>
                  <li className="flex gap-2"><span>3)</span> <span>Need faster access to favorite content.</span></li>
                  <li className="flex gap-2"><span>4)</span> <span>Love sharing music with friends.</span></li>
                  <li className="flex gap-2"><span>5)</span> <span>Prefer experiences that adapt over time.</span></li>
                </ul>
              </div>
            </motion.div>

            {/* Product Opportunities Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center w-full"
            >
              <div className="flex flex-col items-center mb-10 w-full">
                <h4 className="text-[#7e22ce] dark:text-[#9A82D6] font-medium text-[17px] mb-4">Product Opportunities</h4>
                <div className="w-[1.5px] h-6 bg-content-primary/60"></div>
              </div>
              <div className="flex justify-center w-full">
                <ul className="space-y-6 text-content-primary/90 dark:text-content-primary/90 dark:text-[#e5e5ea] text-[15px] flex flex-col items-start">
                  <li className="flex gap-2"><span>1)</span> <span>AI-driven personalization</span></li>
                  <li className="flex gap-2"><span>2)</span> <span>Social listening experiences</span></li>
                  <li className="flex gap-2"><span>3)</span> <span>Intelligent search</span></li>
                  <li className="flex gap-2"><span>4)</span> <span>Interactive music exploration</span></li>
                  <li className="flex gap-2"><span>5)</span> <span>Emotion-based recommendations</span></li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
