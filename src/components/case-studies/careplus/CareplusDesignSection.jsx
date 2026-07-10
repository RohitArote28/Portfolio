import { motion } from 'framer-motion'

export default function CareplusDesignSection() {
  const blocks = [
    {
      id: "01",
      title: "Homepage Experience",
      text: "A welcoming interface that provides immediate access to emergency services and primary discovery paths.",
      tags: ["HERO SECTION", "SERVICES GRID", "TRUST SIGNALS"],
      imageName: "careplus-homepage.webp"
    },
    {
      id: "02",
      title: "Doctor Directory",
      text: "Advanced filtering and comprehensive specialist profiles to ensure patients find the best match for their needs.",
      tags: ["SEARCH", "DEPARTMENTS", "PROFILES", "AVAILABILITY"],
      imageName: "careplus-directory.webp"
    },
    {
      id: "03",
      title: "Appointment Booking",
      text: "A streamlined reservation system with real-time calendar synchronization and instant confirmation.",
      tags: ["BOOKING FLOW", "CALENDAR VIEW", "CONFIRMATION"],
      imageName: "careplus-booking.webp"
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
          {/* Low-Fidelity Wireframes */}
          <div className="flex flex-col gap-6 border-b border-white/5 pb-16">
            <h3 className="text-white font-bold text-[22px]">Low-Fidelity Wireframes</h3>
            <p className="text-[#a1a1aa] text-[15.5px] leading-relaxed max-w-3xl mb-4">
              Before developing high-fidelity user interfaces, I designed low-fidelity concepts. This mapping process allowed me to structure the patient appointment booking system, specialized doctor profiles, and specialized search directories for smooth navigation paths.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="w-full rounded-2xl overflow-hidden border border-white/5 relative bg-[#121214] aspect-[1154/458] shadow-lg flex items-center justify-center image-hover-zoom"
            >
              <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
              <img
                src="/careplus-low-fidelity-wireframe.webp"
                alt="CarePlus Low-Fidelity Wireframes"
                width={1154}
                height={458}
                className="w-full h-auto object-cover relative z-10 transition-opacity duration-300 opacity-0"
                onError={(e) => { e.target.style.opacity = '0'; }}
                onLoad={(e) => {
                  e.target.style.opacity = '1';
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
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
                <img
                  src={`/${block.imageName}`}
                  alt={block.title}
                  width={787}
                  height={490}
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
