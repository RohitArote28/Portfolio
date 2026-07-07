import { motion } from 'framer-motion'

export default function CareplusDesignSection() {
  const blocks = [
    {
      id: "01",
      title: "Homepage Experience",
      text: "A welcoming interface that provides immediate access to emergency services and primary discovery paths.",
      tags: ["HERO SECTION", "SERVICES GRID", "TRUST SIGNALS"],
      imageName: "careplus-homepage.png"
    },
    {
      id: "02",
      title: "Doctor Directory",
      text: "Advanced filtering and comprehensive specialist profiles to ensure patients find the best match for their needs.",
      tags: ["SEARCH", "DEPARTMENTS", "PROFILES", "AVAILABILITY"],
      imageName: "careplus-directory.png"
    },
    {
      id: "03",
      title: "Appointment Booking",
      text: "A streamlined reservation system with real-time calendar synchronization and instant confirmation.",
      tags: ["BOOKING FLOW", "CALENDAR VIEW", "CONFIRMATION"],
      imageName: "careplus-booking.png"
    }
  ]

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-12 max-w-5xl mx-auto">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5">
            <span className="text-[#9A82D6]">03</span> Design
          </h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        <div className="flex flex-col gap-32 max-w-5xl mx-auto">
          {blocks.map((block, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center gap-12 md:gap-16">

              {/* Image Placeholder (Left side) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="w-full md:w-[65%] rounded-2xl overflow-hidden border border-white/5 relative bg-[#121214] min-h-[300px] md:min-h-[450px] shadow-lg flex items-center justify-center"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
                  <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-[15px] font-medium text-white/70">Missing Image</span>
                  <span className="text-[13px] opacity-75 mt-2 max-w-[250px]">
                    Save your image as <strong className="text-white font-semibold">{block.imageName}</strong> in the <strong className="text-white font-semibold">public</strong> folder to display it here.
                  </span>
                </div>
                <img
                  src={`/${block.imageName}`}
                  alt={block.title}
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

              {/* Text Content (Right side) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-full md:w-[35%] flex flex-col items-start"
              >
                <h3 className="text-white font-medium text-[22px] mb-6">
                  {block.id} {block.title}
                </h3>
                <p className="text-[#a1a1aa] text-[15.5px] leading-relaxed mb-10">
                  {block.text}
                </p>

                <div className="flex flex-wrap gap-3">
                  {block.tags.map((tag, tIndex) => (
                    <span
                      key={tIndex}
                      className="px-4 py-2.5 rounded-full bg-[#1c1c1f] border border-white/5 text-[#d1d1d6] text-[11px] font-bold tracking-widest uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
