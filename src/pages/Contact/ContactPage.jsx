import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { RiMailLine, RiLinkedinBoxLine, RiArrowRightUpLine, RiMapPinLine, RiTwitterLine } from 'react-icons/ri'
import { PERSONAL } from '../../constants/data'

export default function ContactPage() {
  return (
    <div className="bg-transparent min-h-screen text-content-primary pt-32 pb-24 relative overflow-hidden flex flex-col justify-center">
      <Helmet>
        <title>Contact — {PERSONAL.name} | {PERSONAL.title}</title>
        <meta name="description" content={`Get in touch with ${PERSONAL.name} for product design work.`} />
      </Helmet>

      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] max-w-[800px] h-[40vh] pointer-events-none opacity-[0.15] mix-blend-screen">
        <div className="absolute inset-0 bg-accent-primary rounded-full blur-[120px]" />
      </div>

      <div className="container max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center mt-12 md:mt-0">

        {/* Left: Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 max-w-xl"
        >
          <span className="text-[11px] font-bold tracking-[0.25em] text-accent-primary uppercase">
            Get In Touch
          </span>
          <h1 className="text-[clamp(3rem,6vw,4.5rem)] font-bold leading-[1.1] tracking-tight text-content-primary">
            Let's build something exceptional.
          </h1>
          <p className="text-[16px] text-content-secondary leading-relaxed mt-2">
            I am currently open to new opportunities and strategic client engagements. Whether you're looking to redefine an existing product or launch a new vision, I'd love to hear from you.
          </p>

          <div className="flex items-center gap-2 mt-4 text-content-secondary text-[14px]">
            <RiMapPinLine className="text-accent-primary" size={18} />
            Based in India — Available Worldwide
          </div>
        </motion.div>

        {/* Right: Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 w-full max-w-md lg:ml-auto"
        >
          {/* Email Card */}
          <a
            href={`mailto:${PERSONAL.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-6 rounded-2xl bg-background-surface border border-background-border hover:border-accent-primary/30 hover:bg-content-primary/[0.03] transition-all duration-300 shadow-lg"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-content-primary/5 flex items-center justify-center text-accent-primary group-hover:scale-110 group-hover:bg-accent-primary/10 transition-transform">
                <RiMailLine size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold tracking-[0.1em] text-content-secondary uppercase mb-1">Email</span>
                <span className="text-[15px] font-medium text-content-primary group-hover:text-accent-primary transition-colors">{PERSONAL.email}</span>
              </div>
            </div>
            <RiArrowRightUpLine className="text-content-secondary group-hover:text-content-primary transition-colors group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
          </a>

          {/* LinkedIn Card */}
          <a
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-6 rounded-2xl bg-background-surface border border-background-border hover:border-accent-primary/30 hover:bg-content-primary/[0.03] transition-all duration-300 shadow-lg"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-content-primary/5 flex items-center justify-center text-accent-primary group-hover:scale-110 group-hover:bg-accent-primary/10 transition-transform">
                <RiLinkedinBoxLine size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold tracking-[0.1em] text-content-secondary uppercase mb-1">LinkedIn</span>
                <span className="text-[15px] font-medium text-content-primary group-hover:text-accent-primary transition-colors">rohit-arote-</span>
              </div>
            </div>
            <RiArrowRightUpLine className="text-content-secondary group-hover:text-content-primary transition-colors group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
          </a>

          {/* Twitter Card */}
          <a
            href={PERSONAL.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-6 rounded-2xl bg-background-surface border border-background-border hover:border-accent-primary/30 hover:bg-content-primary/[0.03] transition-all duration-300 shadow-lg"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-content-primary/5 flex items-center justify-center text-accent-primary group-hover:scale-110 group-hover:bg-accent-primary/10 transition-transform">
                <RiTwitterLine size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold tracking-[0.1em] text-content-secondary uppercase mb-1">Twitter / X</span>
                <span className="text-[15px] font-medium text-content-primary group-hover:text-accent-primary transition-colors">@Rohit_Arote_</span>
              </div>
            </div>
            <RiArrowRightUpLine className="text-content-secondary group-hover:text-content-primary transition-colors group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
          </a>
        </motion.div>
      </div>
    </div>
  )
}
