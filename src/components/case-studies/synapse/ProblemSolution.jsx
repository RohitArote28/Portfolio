
export default function ProblemSolution() {
  return (
    <section className="py-20 border-t border-background-border">
      <div className="container max-w-4xl">

        {/* Problem vs Solution Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-32">
          {/* Problem */}
          <div className="flex flex-col gap-6">
            <h3 className="text-red-500 font-bold text-sm tracking-widest uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              The Problem
            </h3>
            <ul className="flex flex-col gap-4 text-content-primary/60 text-sm leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-content-primary/30 shrink-0" />
                Users feel overwhelmed by algorithmic curation that lacks emotional context.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-content-primary/30 shrink-0" />
                Static playlists do not adapt to the changing moods of the user throughout the day.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-content-primary/30 shrink-0" />
                Current interfaces are cluttered and distract from the pure listening experience.
              </li>
            </ul>
          </div>

          {/* Solution */}
          <div className="flex flex-col gap-6">
            <h3 className="text-green-500 font-bold text-sm tracking-widest uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              The Solution
            </h3>
            <ul className="flex flex-col gap-4 text-content-primary/60 text-sm leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-content-primary/30 shrink-0" />
                A context-aware engine that prioritizes emotional resonance over traditional genres.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-content-primary/30 shrink-0" />
                Dynamic UI themes that shift seamlessly to match the mood of the current track.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-content-primary/30 shrink-0" />
                Minimalist, gesture-driven interface designed for frictionless interaction.
              </li>
            </ul>
          </div>
        </div>

        {/* Highlighted Solution Text Block */}
        <div className="mb-32">
          <h2 className="text-content-primary font-bold text-3xl mb-8">Solution</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            <div className="px-4 py-1.5 rounded-full bg-content-primary/5 border border-background-border text-content-primary/60 text-xs">Emotion First</div>
            <div className="px-4 py-1.5 rounded-full bg-content-primary/5 border border-background-border text-content-primary/60 text-xs">Adaptive Themes</div>
            <div className="px-4 py-1.5 rounded-full bg-content-primary/5 border border-background-border text-content-primary/60 text-xs">Micro-interactions</div>
          </div>

          <div className="bg-black/[0.04] dark:bg-white/[0.02] border border-background-border p-8 md:p-12 rounded-2xl">
            <p className="text-content-primary/60 text-[15px] leading-loose md:text-lg md:leading-loose">
              The app is designed around a core philosophy: <span className="text-[#065f46] dark:text-[#0284c7] dark:text-cyan-400 font-medium">music is fundamentally emotional</span>.
              Instead of relying on rigid genres, the interface utilizes <span className="text-[#065f46] dark:text-[#059669] dark:text-green-400 font-medium">context-aware intelligence</span> to serve
              tracks that align with the user's current mood, time of day, and activity.
              <br /><br />
              The visual language employs <span className="text-accent-primary font-medium">dynamic color mapping</span>, where the entire UI
              subtly shifts its palette to reflect the album artwork, creating a deeply immersive and <span className="text-[#9d174d] dark:text-pink-400 font-medium">personalized listening sanctuary</span>.
            </p>
          </div>
        </div>

        {/* App Flowchart Diagram Recreation */}
        <div className="flex flex-col items-center">
          <div className="bg-[#121c2d] border border-blue-500/30 p-12 rounded-3xl w-full max-w-2xl flex flex-col items-center gap-8 relative overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.15)]">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent pointer-events-none" />

            <div className="text-center mb-4 relative z-10">
              <h4 className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-1">User Flow</h4>
              <p className="text-[#94a3b8] text-xs">Dynamic Onboarding Sequence</p>
            </div>

            <div className="flex flex-col items-center gap-3 w-full relative z-10">
              {/* Node 1 */}
              <div className="px-6 py-3 rounded-full bg-blue-500/20 border border-blue-400/50 text-blue-100 text-sm font-medium">
                Launch App
              </div>

              {/* Arrow */}
              <div className="w-px h-6 bg-blue-500/50" />
              <div className="w-2 h-2 rounded-full bg-blue-400" />

              {/* Node 2 */}
              <div className="px-6 py-3 rounded-full bg-blue-500/20 border border-blue-400/50 text-blue-100 text-sm font-medium">
                Context Analysis (Time, Location)
              </div>

              {/* Arrow */}
              <div className="w-px h-6 bg-blue-500/50" />
              <div className="w-2 h-2 rounded-full bg-blue-400" />

              {/* Node 3 */}
              <div className="px-6 py-3 rounded-full bg-blue-500/20 border border-blue-400/50 text-blue-100 text-sm font-medium">
                Generate Mood Palette
              </div>

              {/* Arrow */}
              <div className="w-px h-6 bg-blue-500/50" />
              <div className="w-2 h-2 rounded-full bg-blue-400" />

              {/* Node 4 */}
              <div className="px-6 py-3 rounded-full bg-[#203a60] border border-blue-400 text-white font-bold text-sm shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                Immersive Discovery View
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
