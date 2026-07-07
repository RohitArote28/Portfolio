import { motion } from 'framer-motion'

export default function DesignSection() {
  return (
    <section className="py-24 bg-[#0d0d0f]">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12">
          <div className="h-[1px] w-full bg-white/10 mb-5" />
          <h2 className="text-white font-bold text-3xl mb-5"><span className="text-[#9A82D6]">03</span> Design</h2>
          <div className="h-[1px] w-full bg-white/10" />
        </div>

        <div className="max-w-6xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#d1d1d6] text-[15px] md:text-[16px] leading-relaxed mb-16 max-w-4xl"
          >
            Designed a scalable design system focused on clarity, emotional engagement, and seamless music exploration across the entire product experience
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
          >
            <h3 className="text-white font-bold text-[18px] mb-2">Onboarding Experience</h3>
            <p className="text-[#a1a1aa] text-[15.5px]">
              Helping new users personalize their music journey from the very first interaction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.2fr] gap-10 mt-10">
            {/* Left Column Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative bg-[#121214] rounded-3xl overflow-hidden flex items-center justify-center border border-white/5 w-full aspect-[349/756] image-hover-zoom"
            >
              {/* Missing Image Placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
                <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-[15px] font-medium text-white/70">Missing Image</span>
                <span className="text-[13px] opacity-75 mt-2 max-w-[250px]">
                  Save your image as <strong className="text-white font-semibold">synapse-splash.png</strong> in the <strong className="text-white font-semibold">public</strong> folder.
                </span>
              </div>
              <img
                src="/synapse-splash.png"
                alt="Synapse Splash Screen"
                className="w-full h-full object-cover relative z-10 transition-opacity duration-300 opacity-0"
                onError={(e) => { e.target.style.display = 'none'; }}
                onLoad={(e) => {
                  e.target.style.opacity = '1';
                  if (e.target.previousElementSibling) {
                    e.target.previousElementSibling.style.display = 'none';
                  }
                }}
              />
            </motion.div>

            {/* Right Column */}
            <div className="flex flex-col gap-10">
              {/* Right Top Image - ratio 794x405 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative bg-[#121214] rounded-3xl overflow-hidden flex items-center justify-center border border-white/5 w-full aspect-[794/405] image-hover-zoom"
              >
                {/* Missing Image Placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-6 z-0">
                  <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-[15px] font-medium text-white/70">Missing Image</span>
                  <span className="text-[13px] opacity-75 mt-2 max-w-[250px]">
                    Save your image as <strong className="text-white font-semibold">synapse-onboarding-screens.png</strong> in the <strong className="text-white font-semibold">public</strong> folder.
                  </span>
                </div>
                <img
                  src="/synapse-onboarding-screens.png"
                  alt="Synapse Onboarding Flow"
                  className="w-full h-full object-cover relative z-10 transition-opacity duration-300 opacity-0"
                  onError={(e) => { e.target.style.display = 'none'; }}
                  onLoad={(e) => {
                    e.target.style.opacity = '1';
                    if (e.target.previousElementSibling) {
                      e.target.previousElementSibling.style.display = 'none';
                    }
                  }}
                />
              </motion.div>

              {/* Text and Tags */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col mt-2"
              >
                <p className="text-[#d1d1d6] text-[15.5px] leading-relaxed mb-10 max-w-3xl">
                  The onboarding flow introduces the product through simple storytelling instead of lengthy explanations.
                  Users are guided toward personalization from the very first interaction, making recommendations feel relevant from day one.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Minimal onboarding", "Emotional storytelling",
                    "Clear value proposition", "Personalized setup",
                    "Fast account creation", "Multiple options"
                  ].map((tag) => (
                    <div
                      key={tag}
                      className="py-4 px-6 rounded-2xl border border-white/10 text-center text-[#e5e5ea] text-[14.5px] hover:bg-white/5 transition-colors"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Home Screen Section */}
        <div className="max-w-6xl mx-auto mt-32 pb-16">
          {/* Full-width Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h3 className="text-white font-bold text-[28px] md:text-[32px] tracking-tight">
              A Home Screen Designed Around You
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.9fr] gap-12 lg:gap-16 items-start">
            {/* Left Column Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-6"
            >
              <p className="text-[#d1d1d6] text-[15.5px] leading-relaxed mb-3">
                Instead of displaying generic playlists, the homepage adapts to each listener. AI recommendations,
                mood-based suggestions, trending releases, and collaborative experiences are surfaced dynamically,
                helping users discover music with less effort.
              </p>

              <div className="flex flex-col gap-5 text-[#d1d1d6] text-[15.5px] leading-relaxed">
                <p>Recommendations generated from listening behavior and preferences.</p>
                <p>Quick filters help users explore music based on their current mood.</p>
                <p>Real-time synchronized lyrics improve engagement.</p>
              </div>
            </motion.div>

            {/* Right Column - 3 Separate Mobile Mockups */}
            <div className="grid grid-cols-3 gap-3 md:gap-5 w-full">
              {[
                { label: "Screen 1", image: "synapse-home-screens-1.png" },
                { label: "Screen 2", image: "synapse-home-screens-2.png" },
                { label: "Screen 3", image: "synapse-home-screens-3.png" }
              ].map((screen, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * idx }}
                  className="relative bg-[#121214] rounded-2xl overflow-hidden flex items-center justify-center border border-white/5 w-full aspect-[282/611] hover:scale-[1.05] transition-transform duration-300 shadow-xl"
                >
                  {/* Missing Image Placeholder */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-3 z-0">
                    <svg className="w-8 h-8 mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-[11px] font-medium text-white/70">Missing Screen {idx + 1}</span>
                    <span className="text-[9px] opacity-75 mt-1 max-w-[120px]">
                      Save as <br /><strong className="text-white font-semibold">{screen.image}</strong>
                    </span>
                  </div>
                  <img
                    src={`/${screen.image}`}
                    alt={screen.label}
                    className="w-full h-full object-cover relative z-10 transition-opacity duration-300 opacity-0"
                    onError={(e) => { e.target.style.display = 'none'; }}
                    onLoad={(e) => {
                      e.target.style.opacity = '1';
                      if (e.target.previousElementSibling) {
                        e.target.previousElementSibling.style.display = 'none';
                      }
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Collaborative Listening Section */}
        <div className="max-w-6xl mx-auto mt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-10"
          >
            <div className="flex flex-col gap-4">
              <h3 className="text-white font-bold text-[28px] md:text-[32px]">
                Collaborative Listening(Jam with friends)
              </h3>
              <p className="text-[#d1d1d6] text-[16.5px] leading-relaxed max-w-3xl">
                Social listening transforms music into a shared experience. Users can invite friends, build collaborative queues, and enjoy synchronized playback in real time.
              </p>
            </div>

            {/* Images row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-4">
              {[
                { title: "Create Jam", image: "synapse-collaborative-1.png" },
                { title: "Invite Friends", image: "synapse-collaborative-2.png" },
                { title: "Shared Queue", image: "synapse-collaborative-3.png" },
                { title: "Real-Time Sync", image: "synapse-collaborative-4.png" }
              ].map((feature, idx) => (
                <div key={idx} className="relative bg-[#121214] rounded-2xl overflow-hidden flex items-center justify-center border border-white/5 w-full aspect-[282/611] image-hover-zoom">
                  {/* Missing Image Placeholder */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-4 z-0">
                    <svg className="w-8 h-8 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-[13px] font-medium text-white/70">Missing Image</span>
                    <span className="text-[11px] opacity-75 mt-1 max-w-[150px]">
                      Save as <br /><strong className="text-white font-semibold">{feature.image}</strong>
                    </span>
                  </div>
                  <img
                    src={`/${feature.image}`}
                    alt={feature.title}
                    className="w-full h-full object-cover relative z-10 transition-opacity duration-300 opacity-0"
                    onError={(e) => { e.target.style.display = 'none'; }}
                    onLoad={(e) => {
                      e.target.style.opacity = '1';
                      if (e.target.previousElementSibling) {
                        e.target.previousElementSibling.style.display = 'none';
                      }
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Text below row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-2">
              {[
                {
                  title: "Create Jam",
                  desc: "Start a collaborative listening session."
                },
                {
                  title: "Invite Friends",
                  desc: "Share through QR code or invite link."
                },
                {
                  title: "Shared Queue",
                  desc: "Friends contribute songs together."
                },
                {
                  title: "Real-Time Sync",
                  desc: "Everyone listens simultaneously."
                }
              ].map((feature, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <h4 className="text-white font-bold text-[16px]">{feature.title}</h4>
                  <p className="text-[#a1a1aa] text-[14.5px] leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* AI Assistant Section */}
        <div className="max-w-6xl mx-auto mt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-10"
          >
            <h3 className="text-white font-bold text-[28px] md:text-[32px]">
              AI Assistant(Synapse)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mt-4">
              {[
                {
                  title: "Music Discovery",
                  desc: "Find artists based on emotion or activity",
                  image: "synapse-ai-music-discovery.png",
                  textPosition: "bottom"
                },
                {
                  title: "Playlist Generation",
                  desc: "Generate playlists from moods or prompts.",
                  image: "synapse-ai-playlist-generation.png",
                  textPosition: "top"
                },
                {
                  title: "Smart Recommendations",
                  desc: "Continuously improve suggestions using listening behavior.",
                  image: "synapse-ai-smart-recommendations.png",
                  textPosition: "bottom"
                },
                {
                  title: "Conversational Search",
                  desc: "Interact naturally instead of relying on keywords.",
                  image: "synapse-ai-conversational-search.png",
                  textPosition: "top"
                }
              ].map((feature, idx) => (
                <div key={idx} className="flex flex-col gap-6">

                  {feature.textPosition === 'top' && (
                    <div className="flex flex-col gap-2">
                      <h4 className="text-white font-bold text-[16px]">{feature.title}</h4>
                      <p className="text-[#a1a1aa] text-[14.5px] leading-relaxed">{feature.desc}</p>
                    </div>
                  )}

                  <div className="relative bg-[#121214] rounded-2xl overflow-hidden flex items-center justify-center border border-white/5 w-full aspect-[282/611] image-hover-zoom">
                    {/* Missing Image Placeholder */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#18181b] text-white/40 text-center p-4 z-0">
                      <svg className="w-8 h-8 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-[13px] font-medium text-white/70">Missing Image</span>
                      <span className="text-[11px] opacity-75 mt-1 max-w-[150px]">
                        Save as <br /><strong className="text-white font-semibold">{feature.image}</strong>
                      </span>
                    </div>
                    <img
                      src={`/${feature.image}`}
                      alt={feature.title}
                      className="w-full h-full object-cover relative z-10 transition-opacity duration-300 opacity-0"
                      onError={(e) => { e.target.style.display = 'none'; }}
                      onLoad={(e) => {
                        e.target.style.opacity = '1';
                        if (e.target.previousElementSibling) {
                          e.target.previousElementSibling.style.display = 'none';
                        }
                      }}
                    />
                  </div>

                  {feature.textPosition === 'bottom' && (
                    <div className="flex flex-col gap-2">
                      <h4 className="text-white font-bold text-[16px]">{feature.title}</h4>
                      <p className="text-[#a1a1aa] text-[14.5px] leading-relaxed">{feature.desc}</p>
                    </div>
                  )}

                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
