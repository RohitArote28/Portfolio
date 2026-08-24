import { motion } from 'framer-motion'

function ContextCard({ title, text, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-xl p-6 flex flex-col gap-3"
    >
      <div className="w-1.5 h-1.5 rounded-sm bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
      <h4 className="text-content-primary font-medium text-[13px] uppercase tracking-wide">{title}</h4>
      <p className="text-content-primary/50 text-[13px] leading-relaxed">
        {text}
      </p>
    </motion.div>
  )
}

function Pill({ text }) {
  return (
    <div className="px-5 py-2 rounded-full border border-background-border bg-black/[0.04] dark:bg-white/[0.02] text-[12px] font-medium text-content-primary/70 tracking-wide text-center">
      {text}
    </div>
  )
}

export default function ContextSection() {
  const cards = [
    { title: "Emotion-driven", text: "Sorting music by feelings and emotions rather than traditional genre boundaries." },
    { title: "Personalized", text: "A unique interface that adapts to the user's listening habits and time of day." },
    { title: "Adaptive UI", text: "Colors and typography shift dynamically based on the current track's mood." },
    { title: "Micro-interactions", text: "Fluid animations that respond to user touch, giving the app a tactile feel." },
    { title: "Context-aware", text: "Recommends playlists based on location, weather, and activity levels." },
    { title: "Seamless Playback", text: "Zero-latency transitions between tracks for an uninterrupted experience." },
  ]

  const pills = [
    "Adaptive", "Personalized", "Emotional", "Context-aware",
    "Dynamic", "Interactive", "Fluid", "Seamless"
  ]

  return (
    <section className="py-20">
      <div className="container max-w-5xl">
        <h2 className="text-content-primary font-bold text-3xl mb-4">Context</h2>
        <p className="text-content-primary/60 text-sm mb-12 max-w-2xl leading-relaxed">
          Most music apps sort by genre. This one sorts by emotion. I designed a mood-first music discovery experience — 120 screens, end-to-end, with micro-interactions that respond to how the user's day is actually going.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {cards.map((card, i) => (
            <ContextCard key={card.title} title={card.title} text={card.text} delay={i * 0.1} />
          ))}
        </div>

        <div className="flex flex-col items-center gap-6">
          <p className="text-content-primary font-medium text-sm tracking-widest uppercase">Key Features</p>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl">
            {pills.map((pill, i) => (
              <Pill key={i} text={pill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
