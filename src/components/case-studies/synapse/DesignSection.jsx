import { motion } from 'framer-motion'

export default function DesignSection() {
  return (
    <section className="py-24">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="mb-12 w-full max-w-[1000px] mx-auto">
          <div className="h-[1px] w-full bg-content-primary/20 mb-3" />
          <h2 className="text-content-primary font-bold text-3xl mb-3"><span className="text-[#7e22ce] dark:text-[#9A82D6]">03</span> Design</h2>
          <div className="h-[1px] w-full bg-content-primary/20" />
        </div>

        <div className="max-w-6xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-content-secondary text-[15px] md:text-[16px] leading-relaxed mb-16 max-w-4xl"
          >
            Designed a scalable design system focused on clarity, emotional engagement, and seamless music exploration across the entire product experience
          </motion.p>

          {/* Low-Fidelity Wireframes */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <h3 className="text-content-primary font-bold text-[18px] mb-2">Low-Fidelity Wireframes</h3>
            <p className="text-content-secondary text-[15px] leading-relaxed mb-6">
              Before committing to high-fidelity visual layouts, I sketched out early low-fidelity concepts. This phase allowed me to define content grids, map the placement of the conversational voice interface, and orchestrate the transition paths of the interactive collaborative listening features.
            </p>

            <div className="relative w-full flex items-center justify-center">
              {/* Missing Image Placeholder */}
              <div className="absolute inset-0 z-0 bg-transparent animate-pulse" />
              <img
                src="/synapse-low-fidelity-wireframe.avif"
                alt="Synapse Low-Fidelity Wireframes"
                width={1280}
                height={832}
                className="w-full h-auto object-cover relative z-10 transition-opacity duration-300 opacity-0 drop-shadow-[0_0_1px_rgba(20,20,20,0.15)] dark:drop-shadow-[0_0_1px_rgba(255,255,255,0.15)] image-hover-zoom"
                onError={(e) => { e.target.style.display = 'none'; }}
                onLoad={(e) => {
                  e.target.style.opacity = '1';
                  if (e.target.previousElementSibling) {
                    e.target.previousElementSibling.style.display = 'none';
                  }
                }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
          >
            <h3 className="text-content-primary font-bold text-[18px] mb-2">Onboarding Experience</h3>
            <p className="text-content-secondary text-[15.5px]">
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
              className="relative bg-black/[0.04] dark:bg-white/[0.02] rounded-3xl overflow-hidden flex items-center justify-center border border-background-border w-[65%] max-w-[220px] mx-auto lg:mx-0 lg:max-w-none lg:w-full aspect-[349/756] image-hover-zoom"
            >
              {/* Missing Image Placeholder */}
              <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
              <img
                src="/synapse-splash.webp"
                alt="Synapse Splash Screen"
                width={349}
                height={756}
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
                className="relative bg-black/[0.04] dark:bg-white/[0.02] rounded-3xl overflow-hidden flex items-center justify-center border border-background-border w-full aspect-[794/405] image-hover-zoom"
              >
                {/* Missing Image Placeholder */}
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
                <img
                  src="/synapse-onboarding-screens.avif"
                  alt="Synapse Onboarding Flow"
                  width={794}
                  height={405}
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
                <p className="text-content-secondary text-[15.5px] leading-relaxed mb-10 max-w-3xl">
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
                      className="py-4 px-6 rounded-2xl border border-background-border text-center text-content-primary/90 dark:text-content-primary/90 dark:text-[#e5e5ea] text-[14.5px] hover:bg-content-primary/5 transition-colors"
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
            <h3 className="text-content-primary font-bold text-[28px] md:text-[32px] tracking-tight">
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
              <p className="text-content-secondary text-[15.5px] leading-relaxed mb-3">
                Instead of displaying generic playlists, the homepage adapts to each listener. AI recommendations,
                mood-based suggestions, trending releases, and collaborative experiences are surfaced dynamically,
                helping users discover music with less effort.
              </p>

              <div className="flex flex-col gap-5 text-content-secondary text-[15.5px] leading-relaxed">
                <p>Recommendations generated from listening behavior and preferences.</p>
                <p>Quick filters help users explore music based on their current mood.</p>
                <p>Real-time synchronized lyrics improve engagement.</p>
              </div>
            </motion.div>

            {/* Right Column - 3 Separate Mobile Mockups */}
            <div className="grid grid-cols-3 gap-3 md:gap-5 w-full">
              {[
                { label: "Screen 1", image: "synapse-home-screens-1.webp" },
                { label: "Screen 2", image: "synapse-home-screens-2.webp" },
                { label: "Screen 3", image: "synapse-home-screens-3.webp" }
              ].map((screen, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * idx }}
                  className="relative bg-black/[0.04] dark:bg-white/[0.02] rounded-2xl overflow-hidden flex items-center justify-center border border-background-border w-full aspect-[282/611] hover:scale-[1.05] transition-transform duration-300 shadow-xl"
                >
                  {/* Missing Image Placeholder */}
                  <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
                  <img
                    src={`/${screen.image}`}
                    alt={screen.label}
                    width={201}
                    height={436}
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
              <h3 className="text-content-primary font-bold text-[28px] md:text-[32px]">
                Collaborative Listening(Jam with friends)
              </h3>
              <p className="text-content-secondary text-[16.5px] leading-relaxed max-w-3xl">
                Social listening transforms music into a shared experience. Users can invite friends, build collaborative queues, and enjoy synchronized playback in real time.
              </p>
            </div>

            {/* Images row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-4">
              {[
                { title: "Create Jam", image: "synapse-collaborative-1.webp" },
                { title: "Invite Friends", image: "synapse-collaborative-2.webp" },
                { title: "Shared Queue", image: "synapse-collaborative-3.webp" },
                { title: "Real-Time Sync", image: "synapse-collaborative-4.webp" }
              ].map((feature, idx) => (
                <div key={idx} className="relative bg-black/[0.04] dark:bg-white/[0.02] rounded-2xl overflow-hidden flex items-center justify-center border border-background-border w-full aspect-[282/611] image-hover-zoom">
                  {/* Missing Image Placeholder */}
                  <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
                  <img
                    src={`/${feature.image}`}
                    alt={feature.title}
                    width={216}
                    height={467}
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
                  <h4 className="text-content-primary font-bold text-[16px]">{feature.title}</h4>
                  <p className="text-content-secondary text-[14.5px] leading-relaxed">{feature.desc}</p>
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
            <h3 className="text-content-primary font-bold text-[28px] md:text-[32px]">
              AI Assistant(Synapse)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mt-4">
              {[
                {
                  title: "Music Discovery",
                  desc: "Find artists based on emotion or activity",
                  image: "synapse-ai-music-discovery.webp",
                  textPosition: "top"
                },
                {
                  title: "Playlist Generation",
                  desc: "Generate playlists from moods or prompts.",
                  image: "synapse-ai-playlist-generation.webp",
                  textPosition: "top"
                },
                {
                  title: "Smart Recommendations",
                  desc: "Continuously improve suggestions using listening behavior.",
                  image: "synapse-ai-smart-recommendations.webp",
                  textPosition: "top"
                },
                {
                  title: "Conversational Search",
                  desc: "Interact naturally instead of relying on keywords.",
                  image: "synapse-ai-conversational-search.webp",
                  textPosition: "top"
                }
              ].map((feature, idx) => (
                <div key={idx} className="flex flex-col gap-6 w-[65%] max-w-[220px] mx-auto sm:max-w-none sm:w-full">

                  {feature.textPosition === 'top' && (
                    <div className="flex flex-col gap-2 md:min-h-[90px] lg:min-h-[105px]">
                      <h4 className="text-content-primary font-bold text-[16px]">{feature.title}</h4>
                      <p className="text-content-secondary text-[14.5px] leading-relaxed">{feature.desc}</p>
                    </div>
                  )}

                  <div className="relative bg-black/[0.04] dark:bg-white/[0.02] rounded-2xl overflow-hidden flex items-center justify-center border border-background-border w-full aspect-[282/611] image-hover-zoom">
                    {/* Missing Image Placeholder */}
                    <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#121214] via-[#262626] to-[#121214] bg-[length:200%_100%] animate-pulse" />
                    <img
                      src={`/${feature.image}`}
                      alt={feature.title}
                      width={282}
                      height={611}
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
                      <h4 className="text-content-primary font-bold text-[16px]">{feature.title}</h4>
                      <p className="text-content-secondary text-[14.5px] leading-relaxed">{feature.desc}</p>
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
