import { motion } from 'framer-motion'

export default function FlowpayFinalSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-content-primary font-semibold text-[34px] leading-[1.47] tracking-[-0.374px] mb-3">
            <span className="text-accent-primary">04</span> Final UI
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        {/* Final Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pl-0 md:pl-16 max-w-4xl mb-12 md:mb-16"
        >
          <h3 className="text-content-primary font-semibold text-[17px] leading-[1.24] tracking-[-0.374px] mb-1">Final Experience</h3>
          <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px]">
            The final interface delivers a polished and scalable finance dashboard that balances functionality with simplicity. Every screen follows a consistent visual language, making financial information easier to explore, understand, and manage.
          </p>
        </motion.div>

        {/* Final UI Image Placeholder without Carousel Arrows */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full flex items-center justify-center"
        >
          <div className="w-full min-h-[400px] md:min-h-[600px] rounded-2xl overflow-hidden border border-background-border relative bg-black/[0.04] dark:bg-white/[0.02]">
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />

            <img
              src="/flowpay-final-ui.webp"
              alt="FlowPay Final UI"
              width={695}
              height={501}
              className="max-w-full max-h-[70vh] md:max-h-[800px] w-auto h-auto object-contain relative z-10 transition-opacity duration-300 opacity-0"
              onError={(e) => { e.target.style.display = 'none'; }}
              onLoad={(e) => { e.target.style.opacity = '1'; if (e.target.parentElement) { e.target.parentElement.style.width = 'fit-content'; e.target.parentElement.style.margin = '0 auto'; e.target.parentElement.style.minHeight = 'auto'; } }}
            />
          </div>
        </motion.div>

        {/* View Prototype Button */}
        <div className="w-full flex justify-center mt-9 md:mt-12 relative z-50">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            href="https://www.figma.com/proto/vFUz3Jtf9SmUoOB3Ih4ovD/fintech?node-id=4-1705&viewport=598%2C1848%2C0.28&t=iY4SSkzJfQoTNkPl-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=21%3A2019"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View FlowPay Prototype in Figma (opens in new tab)"
            className="flex items-center gap-2 bg-content-primary/20 backdrop-blur-xl border border-background-border text-content-primary text-[14px] font-medium px-7 py-3 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:bg-content-primary/20 hover:border-content-primary/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-content-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background-default"
          >
            <span>View Prototype</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-80" aria-hidden="true">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </motion.a>
        </div>

      </div>
    </section>
  )
}
