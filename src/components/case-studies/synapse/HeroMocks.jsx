import { motion } from 'framer-motion'
import { RiPlayFill, RiPauseFill, RiSkipBackFill, RiSkipForwardFill, RiHeartLine, RiSearchLine, RiHome5Fill, RiCompass3Line, RiUserLine } from 'react-icons/ri'

function MobileScreen({ children, className = '' }) {
  return (
    <div className={`relative w-full max-w-[280px] aspect-[9/19.5] rounded-[2.5rem] bg-black/[0.04] dark:bg-white/[0.02] border-[6px] border-[#161822] overflow-hidden shadow-mockup ${className}`}>
      {/* Notch / Dynamic Island placeholder */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40%] h-6 bg-black/[0.04] dark:bg-white/[0.02] rounded-b-3xl z-50 border border-background-border" />
      {children}
    </div>
  )
}

function ScreenOne() {
  return (
    <MobileScreen>
      <div className="flex flex-col h-full px-5 pt-12 pb-6 relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-content-primary font-bold text-lg">Synapse</h2>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-primary to-pink-500" />
        </div>

        {/* Featured Card */}
        <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-pink-500/20 to-accent-primary/20 border border-background-border p-4 flex flex-col justify-end mb-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=400&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay" />
          <div className="relative z-10">
            <h3 className="text-content-primary font-bold text-xl">Feist - My Moon</h3>
            <p className="text-content-primary/60 text-xs mt-1">New Album Release</p>
          </div>
          <button className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-accent-primary text-content-primary flex items-center justify-center shadow-[0_0_15px_rgba(227,218,201,0.6)] z-10">
            <RiPlayFill size={20} />
          </button>
        </div>

        {/* List items */}
        <div className="flex flex-col gap-4">
          <h4 className="text-content-primary/80 font-semibold text-sm">Recommended for you</h4>
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-content-primary/5 border border-background-border" />
              <div className="flex-1">
                <div className="h-3 w-3/4 bg-content-primary/20 rounded-full mb-2" />
                <div className="h-2 w-1/2 bg-content-primary/20 rounded-full" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Nav */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0a0b10] to-transparent flex items-end justify-center pb-6">
          <div className="flex items-center justify-between w-full px-8 text-content-primary/40">
            <RiHome5Fill size={24} className="text-accent-primary drop-shadow-[0_0_8px_rgba(227,218,201,0.8)]" />
            <RiSearchLine size={24} />
            <RiCompass3Line size={24} />
            <RiUserLine size={24} />
          </div>
        </div>
      </div>
    </MobileScreen>
  )
}

function ScreenTwo() {
  return (
    <MobileScreen className="mt-8 md:mt-16">
      <div className="absolute inset-0 bg-gradient-to-b from-accent-primary/20 via-[#0a0b10] to-[#0a0b10]" />
      <div className="flex flex-col h-full px-6 pt-16 pb-10 relative z-10">

        {/* Top bar */}
        <div className="flex justify-between items-center mb-10 text-content-primary/60">
          <div className="w-6 h-6 flex flex-col justify-center gap-1">
            <div className="w-full h-0.5 bg-current rounded" />
            <div className="w-2/3 h-0.5 bg-current rounded" />
          </div>
          <span className="text-xs font-medium tracking-widest uppercase">Now Playing</span>
          <RiHeartLine size={20} />
        </div>

        {/* Album Art (Circular) */}
        <div className="w-full aspect-square rounded-full bg-gradient-to-br from-indigo-500/40 to-purple-600/40 border-[4px] border-[#1a1c29] mb-10 relative overflow-hidden shadow-[0_0_40px_rgba(227,218,201,0.3)]">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1493225457124-a1a2a5f52281?q=80&w=400&auto=format&fit=crop')] bg-cover bg-center opacity-70 mix-blend-luminosity" />
          {/* Center hole */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/[0.04] dark:bg-white/[0.02] border-2 border-[#1a1c29] border border-background-border" />
        </div>

        {/* Song Info */}
        <div className="text-center mb-8">
          <h2 className="text-content-primary font-bold text-2xl mb-1">Lost in Time</h2>
          <p className="text-content-primary/50 text-sm">Synthetic Dreams</p>
        </div>

        {/* Scrubber */}
        <div className="w-full flex items-center gap-3 mb-8">
          <span className="text-content-primary/40 text-[10px]">1:24</span>
          <div className="flex-1 h-1 bg-content-primary/20 rounded-full relative">
            <div className="absolute top-0 left-0 w-1/3 h-full bg-accent-primary rounded-full shadow-[0_0_10px_rgba(227,218,201,0.8)]" />
          </div>
          <span className="text-content-primary/40 text-[10px]">4:02</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-8 text-content-primary">
          <RiSkipBackFill size={28} className="text-content-primary/60" />
          <button className="w-16 h-16 rounded-full bg-accent-primary flex items-center justify-center shadow-[0_0_20px_rgba(227,218,201,0.5)]">
            <RiPauseFill size={32} />
          </button>
          <RiSkipForwardFill size={28} className="text-content-primary/60" />
        </div>

      </div>
    </MobileScreen>
  )
}

function ScreenThree() {
  return (
    <MobileScreen>
      <div className="flex flex-col h-full px-5 pt-14 pb-6 relative z-10 bg-black/[0.04] dark:bg-white/[0.02] border border-background-border">

        {/* Search */}
        <div className="w-full h-10 rounded-full bg-content-primary/5 border border-background-border flex items-center px-4 mb-8 text-content-primary/40">
          <RiSearchLine size={18} className="mr-3" />
          <span className="text-xs">Search artists, songs...</span>
        </div>

        {/* Browse Categories */}
        <h4 className="text-content-primary/80 font-semibold text-sm mb-4">Browse All</h4>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="h-24 rounded-xl bg-gradient-to-br from-orange-500/80 to-red-600/80 p-3 relative overflow-hidden">
            <span className="text-content-primary font-bold text-sm">Podcasts</span>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-content-primary/20 rounded-full blur-md" />
          </div>
          <div className="h-24 rounded-xl bg-gradient-to-br from-blue-500/80 to-indigo-600/80 p-3 relative overflow-hidden">
            <span className="text-content-primary font-bold text-sm">Live Events</span>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-content-primary/20 rounded-full blur-md" />
          </div>
        </div>

        {/* Recent Searches */}
        <h4 className="text-content-primary/80 font-semibold text-sm mb-4">Recent</h4>
        <div className="flex flex-col gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-content-primary/5 flex items-center justify-center text-content-primary/30">
                  <RiSearchLine size={16} />
                </div>
                <div className="h-3 w-24 bg-content-primary/20 rounded-full" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </MobileScreen>
  )
}

export default function HeroMocks() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-12 w-full py-10">
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <ScreenOne />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
        <ScreenTwo />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
        <ScreenThree />
      </motion.div>
    </div>
  )
}
