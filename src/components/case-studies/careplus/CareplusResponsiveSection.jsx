import { motion } from 'framer-motion'

export default function CareplusResponsiveSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl">
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
            <span className="text-accent-primary">04</span> Responsive Design
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-full rounded-[2rem] overflow-hidden border border-background-border relative bg-black/[0.04] dark:bg-white/[0.02] min-h-[400px] md:min-h-[700px] shadow-2xl flex items-center justify-center max-w-5xl mx-auto"
        >
          {/* Missing Image Placeholder */}
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />

          <img
            src="/careplus-responsive.webp"
            alt="Responsive Design Mockup"
            width={1210}
            height={837}
            className="w-full h-auto object-cover relative z-10 transition-opacity duration-300 opacity-0"
            onError={(e) => { e.target.style.opacity = '0'; }}
            onLoad={(e) => {
              e.target.style.opacity = '1';
              e.target.style.minHeight = 'auto';
              if (e.target.previousElementSibling) {
                e.target.previousElementSibling.style.display = 'none';
              }
              if (e.target.parentElement) {
                e.target.parentElement.style.backgroundColor = 'transparent';
                e.target.parentElement.style.borderColor = 'transparent';
                e.target.parentElement.style.border = 'none';
              }
            }}
          />
        </motion.div>
      </div>
    </section>
  )
}
