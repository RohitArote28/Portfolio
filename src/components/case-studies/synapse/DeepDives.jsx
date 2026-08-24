import { motion } from 'framer-motion'

function DeepScreen({ color, title, subtitle }) {
  return (
    <div className="w-full max-w-[220px] aspect-[9/19.5] rounded-[2rem] bg-black/[0.04] dark:bg-white/[0.02] border-[4px] border-[#161822] overflow-hidden flex flex-col relative shadow-mockup mx-auto border border-background-border">
      <div className={`absolute top-0 left-0 right-0 h-40 bg-gradient-to-b ${color} opacity-30`} />
      <div className="p-5 relative z-10 flex flex-col h-full mt-4">
         <div className="w-16 h-16 rounded bg-content-primary/20 mb-6 shadow-xl" />
         <h4 className="text-content-primary font-bold text-lg mb-1">{title}</h4>
         <p className="text-content-primary/50 text-[11px] mb-6">{subtitle}</p>
         
         <div className="flex flex-col gap-3">
           <div className="h-10 w-full bg-content-primary/5 rounded-lg flex items-center px-3 gap-3">
             <div className="w-6 h-6 rounded bg-content-primary/20" />
             <div className="h-2 w-1/2 bg-content-primary/20 rounded-full" />
           </div>
           <div className="h-10 w-full bg-content-primary/5 rounded-lg flex items-center px-3 gap-3">
             <div className="w-6 h-6 rounded bg-content-primary/20" />
             <div className="h-2 w-1/3 bg-content-primary/20 rounded-full" />
           </div>
         </div>
      </div>
    </div>
  )
}

export default function DeepDives() {
  return (
    <section className="py-24 border-t border-background-border overflow-hidden">
      <div className="container max-w-6xl">
        
        {/* Dynamic Theme Context */}
        <div className="mb-32">
          <h2 className="text-content-primary font-bold text-xl uppercase tracking-widest mb-4">Context-Aware Themes</h2>
          <p className="text-content-primary/60 text-sm mb-16 max-w-2xl leading-relaxed">
            The UI constantly shifts to reflect the core emotion of the track, pulling dominant colors from album artwork and applying them to glowing gradients, buttons, and typography highlights.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <motion.div initial={{ y: 20 }} whileInView={{ y: 0 }} transition={{ duration: 0.5 }}>
               <DeepScreen color="from-purple-500" title="Midnight" subtitle="Deep electronic focus" />
            </motion.div>
            <motion.div initial={{ y: 20 }} whileInView={{ y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
               <DeepScreen color="from-orange-500" title="Sunset" subtitle="Warm acoustic vibes" />
            </motion.div>
            <motion.div initial={{ y: 20 }} whileInView={{ y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
               <DeepScreen color="from-blue-500" title="Ocean" subtitle="Calm instrumental study" />
            </motion.div>
            <motion.div initial={{ y: 20 }} whileInView={{ y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
               <DeepScreen color="from-pink-500" title="Neon" subtitle="High energy pop" />
            </motion.div>
          </div>
        </div>

        {/* Colors & Typography Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 mb-32">
          
          {/* Colors */}
          <div>
            <h2 className="text-content-primary font-bold text-xl uppercase tracking-widest mb-8">Colors</h2>
            <p className="text-content-primary/50 text-sm mb-8 leading-relaxed">
              A deep, dark slate foundation allows neon accents to truly glow, creating a cybernetic but highly emotional aesthetic.
            </p>
            <div className="flex flex-col gap-4">
               {/* Swatch 1 */}
               <div className="flex items-center gap-4 p-2 pr-6 rounded-full bg-black/[0.04] dark:bg-white/[0.02] border border-background-border w-max">
                  <div className="w-10 h-10 rounded-full bg-black/[0.04] dark:bg-white/[0.02] border border-background-border" />
                  <div className="flex flex-col">
                    <span className="text-content-primary text-xs font-bold">Deep Space</span>
                    <span className="text-content-primary/40 text-[10px]">#0a0b10</span>
                  </div>
               </div>
               {/* Swatch 2 */}
               <div className="flex items-center gap-4 p-2 pr-6 rounded-full bg-black/[0.04] dark:bg-white/[0.02] border border-background-border w-max">
                  <div className="w-10 h-10 rounded-full bg-accent-primary" />
                  <div className="flex flex-col">
                    <span className="text-content-primary text-xs font-bold">Synapse Purple</span>
                    <span className="text-content-primary/40 text-[10px]">#e3dac9</span>
                  </div>
               </div>
               {/* Swatch 3 */}
               <div className="flex items-center gap-4 p-2 pr-6 rounded-full bg-black/[0.04] dark:bg-white/[0.02] border border-background-border w-max">
                  <div className="w-10 h-10 rounded-full bg-pink-500" />
                  <div className="flex flex-col">
                    <span className="text-content-primary text-xs font-bold">Neon Pink</span>
                    <span className="text-content-primary/40 text-[10px]">#ec4899</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Typography */}
          <div>
            <h2 className="text-content-primary font-bold text-xl uppercase tracking-widest mb-8">Typography</h2>
            <p className="text-content-primary/50 text-sm mb-8 leading-relaxed">
              Inter provides supreme legibility at small sizes for track details, while bold, tightly tracked headings give a premium editorial feel.
            </p>
            <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border rounded-3xl p-8 md:p-12 flex flex-col items-center justify-center relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 rounded-full blur-3xl" />
               <span className="text-content-primary font-bold text-[6rem] leading-none mb-4 tracking-tighter">Aa</span>
               <span className="text-content-primary/80 font-medium tracking-[0.2em] uppercase text-sm mb-8">Inter</span>
               
               <div className="w-full flex flex-col gap-4 text-content-primary/50 text-sm">
                 <div className="flex justify-between items-center border-b border-background-border pb-2">
                   <span className="font-bold text-content-primary text-lg">Heading 1</span>
                   <span>Bold, 32px</span>
                 </div>
                 <div className="flex justify-between items-center border-b border-background-border pb-2">
                   <span className="font-semibold text-content-primary/80 text-base">Heading 2</span>
                   <span>Semibold, 24px</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="font-normal text-content-primary/60">Body Text</span>
                   <span>Regular, 14px</span>
                 </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
