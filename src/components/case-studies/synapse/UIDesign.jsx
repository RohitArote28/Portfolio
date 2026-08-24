import { motion } from 'framer-motion'
import { RiPlayFill } from 'react-icons/ri'

function SmallAppScreen({ title, subtitle, color }) {
  return (
    <div className="w-full max-w-[200px] aspect-[9/19.5] rounded-[2rem] bg-black/[0.04] dark:bg-white/[0.02] border-[4px] border-[#161822] overflow-hidden flex flex-col relative shadow-mockup border border-background-border">
      <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${color} opacity-20`} />
      <div className="p-4 relative z-10 flex flex-col h-full">
         <div className="w-8 h-8 rounded-full bg-content-primary/20 mb-4" />
         <h4 className="text-content-primary font-bold text-sm">{title}</h4>
         <p className="text-content-primary/40 text-[10px] mb-4">{subtitle}</p>
         
         <div className="flex-1 rounded-xl bg-content-primary/5 border border-background-border mt-2 flex flex-col gap-2 p-3">
           <div className="h-2 w-3/4 bg-content-primary/20 rounded-full" />
           <div className="h-2 w-1/2 bg-content-primary/20 rounded-full" />
           <div className="mt-4 flex gap-2">
             <div className="w-6 h-6 rounded bg-content-primary/20" />
             <div className="w-6 h-6 rounded bg-content-primary/20" />
             <div className="w-6 h-6 rounded bg-content-primary/20" />
           </div>
         </div>
      </div>
    </div>
  )
}

export default function UIDesign() {
  return (
    <section className="py-24 border-t border-background-border">
      <div className="container max-w-5xl">
        <h2 className="text-content-primary font-bold text-3xl mb-4">UI Design</h2>
        <p className="text-content-primary/60 text-sm mb-16 max-w-2xl leading-relaxed">
          The visual interface balances bold aesthetics with extreme usability. We created a custom design system that relies on glowing accents and deeply immersive dark backgrounds to let the album artwork shine.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-8 lg:gap-16 items-center">
          
          {/* Logo Showcase Mockup */}
          <div className="w-full aspect-[4/5] bg-gradient-to-br from-[#120a1f] to-[#0a0510] rounded-3xl border border-accent-primary/20 flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_50px_rgba(227,218,201,0.15)] group">
            
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise-pattern-with-subtle-cross-lines.png')] opacity-20 mix-blend-overlay" />
            
            {/* Custom CSS Logo Art ("VA" shaped wave) */}
            <div className="relative w-48 h-48 mb-8 z-10">
               <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_20px_rgba(227,218,201,0.8)]">
                  <path d="M 10 90 Q 30 10 50 50 T 90 10" fill="transparent" stroke="url(#gradient)" strokeWidth="8" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="50%" stopColor="#e3dac9" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
               </svg>
            </div>
            
            <h3 className="text-content-primary font-bold tracking-[0.2em] uppercase text-xl relative z-10">Synapse</h3>
            <p className="text-content-primary/40 text-xs mt-2 relative z-10">Adaptive Music Engine</p>

            <button className="absolute bottom-8 w-12 h-12 rounded-full bg-content-primary/20 backdrop-blur-md border border-background-border flex items-center justify-center text-content-primary opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-content-primary/20 hover:scale-105">
              <RiPlayFill size={24} />
            </button>
          </div>

          {/* Context Screens Side */}
          <div className="flex gap-4 md:gap-8 justify-center items-center">
            <motion.div initial={{ y: 20 }} whileInView={{ y: 0 }} transition={{ duration: 0.5 }}>
               <SmallAppScreen title="Discovery" subtitle="Mood-based curation" color="from-purple-500" />
            </motion.div>
            <motion.div initial={{ y: 40 }} whileInView={{ y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
               <SmallAppScreen title="Library" subtitle="Your saved emotions" color="from-blue-500" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
