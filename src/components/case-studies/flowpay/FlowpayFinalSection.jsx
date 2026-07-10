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
