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
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-9 md:mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-content-primary mb-3">
            <span className="text-accent-primary">03</span> Design
          </h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        <div className="flex flex-col gap-32 max-w-5xl mx-auto">
          {/* Low-Fidelity Wireframes */}
          <div className="flex flex-col gap-3 md:gap-6 border-b border-background-border pb-16">
            <h3 className="text-content-primary font-[600] text-[21px] leading-[1.19] tracking-[0.231px]">Low-Fidelity Wireframes</h3>
            <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] max-w-3xl mb-4">
              Before developing high-fidelity user interfaces, I designed low-fidelity concepts. This mapping process allowed me to structure the patient appointment booking system, specialized doctor profiles, and specialized search directories for smooth navigation paths.
            </p>

            <div className="flex flex-col md:flex-row gap-3 md:gap-6 w-full mt-6">
              <img
                src="/low-fi%20careplus1.avif"
                alt="CarePlus Low-Fidelity Wireframe 1"
                className="flex-1 w-full h-auto object-contain rounded-[18px] image-hover-zoom"
              />
              <img
                src="/low-fi%20careplus2.avif"
                alt="CarePlus Low-Fidelity Wireframe 2"
                className="flex-1 w-full h-auto object-contain rounded-[18px] image-hover-zoom"
              />
            </div>
          </div>

          {blocks.map((block, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center gap-12 md:gap-16">

              {/* Image Placeholder (Left side) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="w-full md:w-[65%] rounded-2xl overflow-hidden relative min-h-[300px] md:min-h-[450px] flex items-center justify-center"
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
                <h3 className="text-content-primary font-[600] text-[21px] leading-[1.19] tracking-[0.231px] mb-6">
                  {block.id} {block.title}
                </h3>
                <p className="text-content-secondary text-[17px] font-normal leading-[1.47] tracking-[-0.374px] mb-6 md:mb-10">
                  {block.text}
                </p>

                <div className="flex flex-wrap gap-3">
                  {block.tags.map((tag, tIndex) => (
                    <span
                      key={tIndex}
                      className="px-4 py-2.5 rounded-full bg-black/[0.04] dark:bg-white/[0.02] border border-background-border text-content-secondary text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]"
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
