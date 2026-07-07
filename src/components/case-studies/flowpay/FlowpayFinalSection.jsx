import { motion } from 'framer-motion'
import { RiArrowLeftLine, RiArrowRightLine } from 'react-icons/ri'

export default function FlowpayFinalSection() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5">
            <span className="text-[#a38eee]">04</span> Final UI
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        {/* Final Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pl-0 md:pl-16 max-w-4xl mb-16"
        >
          <h3 className="text-white font-semibold text-[17px] mb-1">Final Experience</h3>
          <p className="text-[#d1d1d6] text-[18px] md:text-[20px] leading-snug tracking-wide">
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
          <div className="w-full min-h-[400px] md:min-h-[600px] rounded-2xl overflow-hidden border border-white/5 relative bg-[#121214]">
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
              <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-[15px] font-medium text-white/70">Missing Image</span>
              <span className="text-[13px] opacity-75 mt-2 max-w-[300px]">
                Save your image as <strong className="text-white font-semibold">flowpay-final-ui.png</strong> in the <strong className="text-white font-semibold">public</strong> folder to display it here.
              </span>
            </div>

            <img
              src="/flowpay-final-ui.png"
              alt="FlowPay Final UI"
              className="max-w-full max-h-[70vh] md:max-h-[800px] w-auto h-auto object-contain relative z-10 transition-opacity duration-300 opacity-0"
              onError={(e) => { e.target.style.display = 'none'; }}
              onLoad={(e) => { e.target.style.opacity = '1'; if (e.target.parentElement) { e.target.parentElement.style.width = 'fit-content'; e.target.parentElement.style.margin = '0 auto'; e.target.parentElement.style.minHeight = 'auto'; } }}
            />
          </div>
        </motion.div>

        {/* View Prototype Button */}
        <div className="w-full flex justify-center mt-12">
          <a
            href="https://www.figma.com/proto/vFUz3Jtf9SmUoOB3Ih4ovD/fintech?node-id=4-1705&viewport=598%2C1848%2C0.28&t=iY4SSkzJfQoTNkPl-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=21%3A2019"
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
