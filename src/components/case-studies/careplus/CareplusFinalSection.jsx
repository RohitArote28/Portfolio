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
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
              <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-[15px] font-medium text-white/70">Missing Image</span>
              <span className="text-[13px] opacity-75 mt-2 max-w-[300px]">
                Save your image as <strong className="text-white font-semibold">careplus-final-ui.png</strong> in the <strong className="text-white font-semibold">public</strong> folder to display it here.
              </span>
            </div>

            <img
              src="/careplus-final-ui.png"
              alt="CarePlus Final UI"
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
