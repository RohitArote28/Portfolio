import { motion } from 'framer-motion'

export default function CareplusFinalSection() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-12 max-w-5xl mx-auto">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5">
            <span className="text-[#9A82D6]">05</span> Final UI
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        {/* Final UI Image Placeholder without Carousel Arrows */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full flex items-center justify-center max-w-4xl mx-auto"
        >
          <div className="w-full rounded-2xl overflow-hidden border border-white/5 relative bg-[#121214]">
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
        <div className="w-full flex justify-center mt-12">
          <a
            href="https://www.figma.com/proto/bgRo6td2l79ReWkhpk1nYV/meddical?node-id=2017-5730&p=f&viewport=-534%2C183%2C0.08&t=id2snrJezxGYlJP1-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=2017%3A5730&page-id=2017%3A5695"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#f4f4f5] text-[#09090b] text-[14px] font-semibold px-6 py-2.5 rounded-full hover:bg-white hover:scale-105 transition-all duration-300"
          >
            View Prototype
          </a>
        </div>
      </div>
    </section>
  )
}
