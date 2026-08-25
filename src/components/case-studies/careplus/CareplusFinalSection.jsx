import { motion } from 'framer-motion'

export default function CareplusFinalSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
            <span className="text-accent-primary">05</span> Final UI
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        {/* Final UI Image Placeholder without Carousel Arrows */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full flex items-center justify-center max-w-4xl mx-auto"
        >
          <div className="w-full rounded-2xl overflow-hidden border border-background-border relative bg-black/[0.04] dark:bg-white/[0.02]">
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />

            <img
              src="/careplus-final-ui.webp"
              alt="CarePlus Final UI"
              width={998}
              height={594}
              className="w-full h-auto min-h-[400px] object-cover relative z-10 transition-opacity duration-300 opacity-0"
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
          </div>
        </motion.div>

        {/* View Prototype Button */}
        <div className="w-full flex justify-center mt-9 md:mt-12 relative z-50">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href="https://www.figma.com/proto/bgRo6td2l79ReWkhpk1nYV/meddical?node-id=2017-5730&p=f&viewport=-534%2C183%2C0.08&t=id2snrJezxGYlJP1-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=2017%3A5730&page-id=2017%3A5695"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-content-primary/20 backdrop-blur-xl border border-background-border text-[14px] text-content-primary font-[600] leading-[1.29] tracking-[-0.224px] px-7 py-3 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:bg-content-primary/20 hover:border-content-primary/30 transition-colors"
          >
            <span>View Prototype</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
