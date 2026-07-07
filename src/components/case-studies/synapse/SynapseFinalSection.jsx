import { motion } from 'framer-motion'

export default function SynapseFinalSection() {
  return (
    <section className="py-24 bg-[#050508]">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5">
            <span className="text-white">05</span> Final UI
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        {/* Final Experience Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mb-16"
        >
          <p className="text-[#d1d1d6] text-[15px] md:text-[16px] leading-relaxed">
            The final experience combines AI-powered personalization, immersive visuals, and collaborative listening into a modern music platform designed for everyday use.
          </p>
        </motion.div>

        {/* Final UI Image Placeholder without Carousel Arrows */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full flex items-center justify-center max-w-4xl mx-auto"
        >
          <div className="w-full min-h-[400px] md:min-h-[600px] rounded-[32px] overflow-hidden border border-white/5 relative bg-[#121214]">
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
              <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-[15px] font-medium text-white/70">Missing Image</span>
              <span className="text-[13px] opacity-75 mt-2 max-w-[300px]">
                Save your image as <strong className="text-white font-semibold">synapse-final-ui.png</strong> in the <strong className="text-white font-semibold">public</strong> folder.
              </span>
            </div>

            <img
              src="/synapse-final-ui.png"
              alt="Synapse Final UI"
              className="max-w-full max-h-[70vh] md:max-h-[800px] w-auto h-auto object-contain relative z-10 transition-opacity duration-300 opacity-0"
              onError={(e) => { e.target.style.display = 'none'; }}
              onLoad={(e) => {
                e.target.style.opacity = '1';
                if (e.target.previousElementSibling) {
                  e.target.previousElementSibling.style.display = 'none';
                }
                if (e.target.parentElement) {
                  e.target.parentElement.style.width = 'fit-content';
                  e.target.parentElement.style.margin = '0 auto';
                  e.target.parentElement.style.minHeight = 'auto';
                  e.target.parentElement.style.backgroundColor = 'transparent';
                  e.target.parentElement.style.borderColor = 'transparent';
                }
              }}
            />
          </div>
        </motion.div>

        {/* View Prototype Button */}
        <div className="w-full flex justify-center -mt-[32px]">
          <a
            href="https://www.figma.com/proto/eIJ5bN6pvw5Hr4mavktbw8/ai-based-music-app?node-id=116-4096&p=f&viewport=3118%2C-1158%2C0.09&t=XixYiM6CCFmgWL6X-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=116%3A4012&page-id=0%3A1"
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
