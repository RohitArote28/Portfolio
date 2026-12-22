import { useEffect, useState, useRef, useCallback, useMemo } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { PROJECTS } from '../../../constants/data'
import { introAudio } from '../../../utils/introAudio'

/**
 * Experimental Audio-Reactive Kinetic Showreel (>= 10s before reveal):
 * - Act 1 (0 - 3800ms): Liquid SVG contour, hollow-stroke placeholders -> live kinetic typewriter
 * - Act 2 (3800 - 10600ms): Counter-scrolling giant marquee typography + 3D floating project mockups
 * - Act 3 (10600 - 12200ms): Audio-reactive concentric eclipse & typed signature lockup
 * - Act 4 (12200 - 13150ms): Luminous horizon slit + split architectural shutter reveal
 */
const ACT_1_END = 3800
const ACT_2_END = 10600
const REEL_SLOT_MS = (ACT_2_END - ACT_1_END) / 4 // 1700ms per project
const REVEAL_START_MS = 12200
const EXIT_DURATION_MS = 950

const EASE_EDITORIAL = [0.16, 1, 0.3, 1]

const PRELOAD_IMAGES = [
  '/phone mockup.avif',
  '/phone mock 2.avif',
  '/youtube-final-ui-mock.avif',
  '/flowpay-budget-management.webp',
  '/flowpay-transaction-management.webp',
  '/flowpay-final-ui.webp',
  '/careplus-final-ui.webp',
  '/careplus-booking.webp',
]

const EXHIBITION_PROJECTS = [
  {
    id: 'synapse',
    num: '01',
    displayWord: 'Synapse',
    marquee: 'SYNAPSE · AI MUSIC · MOOD DISCOVERY · ',
    placeholderTitle: 'Project_01',
    caption: 'Mood-first AI music discovery & collaborative listening.',
    placeholderCaption: 'Case study narrative',
    meta: '50+ Screens · AI Personalization · UX Research',
    layout: 'phones',
    images: [PROJECTS[0].image, PROJECTS[0].image2],
  },
  {
    id: 'youtube',
    num: '02',
    displayWord: 'YouTube',
    marquee: 'YOUTUBE REIMAGINED · COMMUNITY · CLARITY · ',
    placeholderTitle: 'Project_02',
    caption: 'Reimagined comment discovery & AI community moderation.',
    placeholderCaption: 'Case study narrative',
    meta: '90% Task Success · 29% Faster',
    layout: 'cinema',
    images: [PROJECTS[1].image],
  },
  {
    id: 'finance',
    num: '03',
    displayWord: 'Flowpay',
    marquee: 'FLOWPAY · FINTECH SYSTEMS · TELEMETRY · ',
    placeholderTitle: 'Project_03',
    caption: 'Complex financial telemetry distilled into calm clarity.',
    placeholderCaption: 'Case study narrative',
    meta: 'Fintech UX · Data Visualization · Design System',
    layout: 'deck',
    images: [PROJECTS[2].image, PROJECTS[2].image2, PROJECTS[2].image3],
  },
  {
    id: 'medical',
    num: '04',
    displayWord: 'Careplus',
    marquee: 'CAREPLUS · ACCESSIBLE HEALTHCARE · FLOW · ',
    placeholderTitle: 'Project_04',
    caption: 'Instant doctor discovery & frictionless care booking.',
    placeholderCaption: 'Case study narrative',
    meta: 'Accessibility · Responsive Design',
    layout: 'split',
    images: [PROJECTS[3].image, '/careplus-booking.webp'],
  },
]

/** Smooth breathing caret */
function SmoothCaret({ className = '' }) {
  return (
    <motion.span
      aria-hidden="true"
      animate={{ opacity: [0.95, 0.15, 0.95] }}
      transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
      className={`inline-block w-[2px] h-[0.88em] ml-[3px] align-[-0.08em] bg-accent-primary ${className}`}
    />
  )
}

/** Timeline-synced typewriter with smooth fading ghost placeholder */
function TypedLine({
  text,
  elapsedMs,
  startMs,
  msPerChar = 36,
  placeholder = '',
  showCursor = true,
  className = '',
}) {
  const localElapsed = Math.max(0, elapsedMs - startMs)
  const charCount = Math.min(text.length, Math.floor(localElapsed / msPerChar))
  const isStarted = elapsedMs >= startMs
  const isFinished = charCount >= text.length
  const visibleText = text.slice(0, charCount)

  return (
    <span className={`relative inline-block ${className}`}>
      {placeholder && (
        <span
          className={`transition-opacity duration-500 ease-out text-content-primary/15 border-b border-dashed border-content-primary/20 pb-0.5 select-none ${
            isStarted ? 'opacity-0 absolute inset-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          {placeholder}
        </span>
      )}

      {isStarted && (
        <motion.span
          initial={{ opacity: 0.45 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          {visibleText}
          {showCursor && !isFinished && <SmoothCaret />}
        </motion.span>
      )}
    </span>
  )
}

/** Live letterpress rewrite over hollow-stroke ghost placeholder */
function LetterpressRewrite({ elapsedMs, startMs }) {
  const frames = useMemo(() => {
    const seq = []
    const prefix = 'into interfaces that '
    const draft = 'work'
    const finalSuffix = 'feel effortless.'

    for (let i = 1; i <= prefix.length + draft.length; i++) {
      seq.push({ text: (prefix + draft).slice(0, i), accentFrom: prefix.length })
    }
    for (let p = 0; p < 5; p++) {
      seq.push({ text: prefix + draft, accentFrom: prefix.length })
    }
    for (let b = draft.length - 1; b >= 0; b--) {
      seq.push({ text: prefix + draft.slice(0, b), accentFrom: prefix.length })
    }
    for (let j = 1; j <= finalSuffix.length; j++) {
      seq.push({ text: prefix + finalSuffix.slice(0, j), accentFrom: prefix.length })
    }
    return seq
  }, [])

  const msPerStep = 40
  const localElapsed = Math.max(0, elapsedMs - startMs)
  const stepIdx = elapsedMs < startMs
    ? -1
    : Math.min(frames.length - 1, Math.floor(localElapsed / msPerStep))

  if (stepIdx < 0) {
    return (
      <span
        className="font-serif italic font-normal text-transparent select-none"
        style={{ WebkitTextStroke: '1px rgba(var(--text-primary), 0.22)' }}
      >
        into interfaces that feel effortless.
      </span>
    )
  }

  const current = frames[stepIdx]
  const plainPart = current.text.slice(0, current.accentFrom)
  const accentPart = current.text.slice(current.accentFrom)

  return (
    <span className="relative inline">
      <span className="text-content-primary">{plainPart}</span>
      <span className="font-serif italic font-normal text-accent-primary">{accentPart}</span>
      <SmoothCaret className="w-[2.5px] ml-1" />
    </span>
  )
}

/** Audio-reactive SVG wave horizon running smoothly across the background */
function AudioHorizonWave({ elapsedMs, energy }) {
  const t = elapsedMs * 0.0022
  const amp = 6 + energy * 24

  const buildWavePath = (phaseOffset, ampScale) => {
    const points = []
    const steps = 24
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * 1200
      const env = Math.sin((i / steps) * Math.PI)
      const y = 40 + Math.sin(i * 0.55 + t + phaseOffset) * amp * ampScale * env
      points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    }
    return points.join(' ')
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 w-full h-[90px] opacity-35"
    >
      <path
        d={buildWavePath(0, 1)}
        fill="none"
        stroke="rgba(var(--accent-primary), 0.45)"
        strokeWidth="1"
      />
      <path
        d={buildWavePath(1.4, 0.58)}
        fill="none"
        stroke="rgba(var(--accent-primary), 0.2)"
        strokeWidth="0.75"
      />
    </svg>
  )
}

/** Organic SVG morphing liquid contour frame */
function LiquidMorphBackdrop({ energy }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      animate={{ rotate: 360, scale: 1 + energy * 0.08 }}
      transition={{
        rotate: { duration: 36, repeat: Infinity, ease: 'linear' },
        scale: { duration: 0.18, ease: 'easeOut' },
      }}
      className="pointer-events-none absolute w-[520px] h-[520px] md:w-[680px] md:h-[680px] opacity-[0.14]"
    >
      <motion.path
        fill="none"
        stroke="rgba(var(--accent-primary), 0.9)"
        strokeWidth="1"
        initial={{
          d: 'M300,60 C430,60 540,170 540,300 C540,430 430,540 300,540 C170,540 60,430 60,300 C60,170 170,60 300,60 Z',
        }}
        animate={{
          d: [
            'M300,60 C430,60 540,170 540,300 C540,430 430,540 300,540 C170,540 60,430 60,300 C60,170 170,60 300,60 Z',
            'M300,45 C450,75 555,155 535,300 C515,445 425,555 300,535 C175,515 45,425 65,300 C85,175 150,15 300,45 Z',
            'M300,70 C420,40 520,185 545,300 C570,415 415,530 300,545 C185,560 75,445 55,300 C35,155 180,100 300,70 Z',
            'M300,60 C430,60 540,170 540,300 C540,430 430,540 300,540 C170,540 60,430 60,300 C60,170 170,60 300,60 Z',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  )
}

/** Act 1: Liquid morph lens, audio horizon & live typewriter */
function ActOneExperimental({ elapsedMs, energy }) {
  return (
    <motion.div
      key="act-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.985 }}
      transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
      className="absolute inset-0 flex items-center justify-center px-6 md:px-14"
    >
      <LiquidMorphBackdrop energy={energy} />
      <AudioHorizonWave elapsedMs={elapsedMs} energy={energy} />

      <div className="relative z-10 w-full max-w-[980px] mx-auto flex flex-col items-start md:items-center text-left md:text-center">
        <div className="mb-6 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] sm:tracking-[0.22em] text-content-secondary">
          <TypedLine
            text="ROHIT AROTE"
            placeholder="[ AUTHOR ]"
            elapsedMs={elapsedMs}
            startMs={120}
            msPerChar={32}
            showCursor={false}
          />
          <span className="text-content-muted">/</span>
          <TypedLine
            text="PRODUCT DESIGNER"
            placeholder="[ DISCIPLINE ]"
            elapsedMs={elapsedMs}
            startMs={450}
            msPerChar={26}
            showCursor={false}
          />
        </div>

        <div className="space-y-1 md:space-y-2">
          <div className="text-[clamp(2.2rem,5.5vw,4.5rem)] font-bold tracking-[-0.04em] leading-[1.06] text-content-primary">
            <TypedLine
              text="Turning complex ideas"
              placeholder="Turning complex ideas"
              elapsedMs={elapsedMs}
              startMs={320}
              msPerChar={28}
              showCursor={false}
            />
          </div>

          <h2 className="text-[clamp(2.1rem,5.3vw,4.4rem)] font-bold tracking-[-0.035em] leading-[1.1] min-h-[1.3em]">
            <LetterpressRewrite elapsedMs={elapsedMs} startMs={850} />
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: elapsedMs > 2200 ? 1 : 0, y: elapsedMs > 2200 ? 0 : 12 }}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
          className="mt-12 flex flex-wrap items-center md:justify-center gap-x-8 gap-y-2 text-[11px] font-mono uppercase tracking-[0.2em] text-content-secondary"
        >
          <span>01 · Research</span>
          <span className="text-accent-primary/50">×</span>
          <span>02 · Motion</span>
          <span className="text-accent-primary/50">×</span>
          <span>03 · Systems</span>
        </motion.div>
      </div>
    </motion.div>
  )
}

/** Floating 3D mockups with scanning sheen on cinema frames */
function FloatingArtworkLayer({ project }) {
  if (project.layout === 'phones') {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <motion.img
          src={project.images[0]}
          alt={project.displayWord}
          initial={{ opacity: 0, y: 65, x: '6%', rotate: -9, scale: 0.85 }}
          animate={{ opacity: 1, y: -26, x: '17%', rotate: -5, scale: 0.95 }}
          transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
          className="shrink-0 w-[56%] sm:w-[46%] md:w-[40%] max-w-[380px] max-h-[270px] sm:max-h-[360px] md:max-h-[440px] h-auto object-contain drop-shadow-[0_36px_70px_rgba(0,0,0,0.55)] z-20 will-change-transform"
        />
        <motion.img
          src={project.images[1]}
          alt={`${project.displayWord} screen`}
          initial={{ opacity: 0, y: 85, x: '-6%', rotate: 11, scale: 0.88 }}
          animate={{ opacity: 1, y: 20, x: '-17%', rotate: 6, scale: 0.96 }}
          transition={{ duration: 1.0, delay: 0.08, ease: EASE_EDITORIAL }}
          className="shrink-0 -ml-[34px] sm:-ml-[44px] md:-ml-[50px] w-[56%] sm:w-[46%] md:w-[40%] max-w-[380px] max-h-[270px] sm:max-h-[360px] md:max-h-[440px] h-auto object-contain drop-shadow-[0_28px_55px_rgba(0,0,0,0.45)] z-10 will-change-transform"
        />
      </div>
    )
  }

  if (project.layout === 'deck') {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <motion.img
          src={project.images[0]}
          alt={`${project.displayWord} layer 1`}
          initial={{ opacity: 0, x: '4%', y: 30, rotate: 2, scale: 0.82 }}
          animate={{ opacity: 0.9, x: '22%', y: '-14%', rotate: 7, scale: 0.86 }}
          transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
          className="absolute w-[54%] max-w-[330px] rounded-xl border border-background-border/80 shadow-2xl object-contain will-change-transform"
        />
        <motion.img
          src={project.images[1]}
          alt={`${project.displayWord} layer 2`}
          initial={{ opacity: 0, x: '-4%', y: 30, rotate: -2, scale: 0.82 }}
          animate={{ opacity: 0.92, x: '-22%', y: '-4%', rotate: -7, scale: 0.88 }}
          transition={{ duration: 0.95, delay: 0.06, ease: EASE_EDITORIAL }}
          className="absolute w-[54%] max-w-[330px] rounded-xl border border-background-border/80 shadow-2xl object-contain will-change-transform"
        />
        <motion.img
          src={project.images[2]}
          alt={project.displayWord}
          initial={{ opacity: 0, y: 45, scale: 0.92 }}
          animate={{ opacity: 1, y: '10%', scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE_EDITORIAL }}
          className="relative z-20 w-[68%] max-w-[420px] rounded-xl border border-background-border shadow-[0_40px_80px_rgba(0,0,0,0.6)] object-contain will-change-transform"
        />
      </div>
    )
  }

  if (project.layout === 'split') {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <motion.img
          src={project.images[0]}
          alt={project.displayWord}
          initial={{ opacity: 0, x: '-16%', y: 12, scale: 0.92 }}
          animate={{ opacity: 1, x: '-9%', y: '-8%', scale: 1 }}
          transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
          className="w-[64%] max-w-[410px] rounded-xl border border-background-border shadow-[0_32px_68px_rgba(0,0,0,0.5)] object-contain will-change-transform"
        />
        <motion.img
          src={project.images[1]}
          alt={`${project.displayWord} booking`}
          initial={{ opacity: 0, x: '28%', y: '34%', scale: 0.88 }}
          animate={{ opacity: 1, x: '18%', y: '16%', scale: 0.96 }}
          transition={{ duration: 1.0, delay: 0.08, ease: EASE_EDITORIAL }}
          className="absolute w-[48%] max-w-[300px] rounded-xl border border-background-border shadow-[0_36px_72px_rgba(0,0,0,0.6)] object-contain z-20 will-change-transform"
        />
      </div>
    )
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.92, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
        className="relative w-[78%] max-w-[500px] rounded-2xl overflow-hidden border border-background-border shadow-[0_40px_90px_rgba(0,0,0,0.6)] bg-background-surface will-change-transform"
      >
        <motion.img
          src={project.images[0]}
          alt={project.displayWord}
          initial={{ scale: 1.09 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.7, ease: EASE_EDITORIAL }}
          className="w-full h-auto object-cover will-change-transform"
        />
        {/* Sweeping specular sheen across surface */}
        <motion.div
          aria-hidden="true"
          initial={{ x: '-120%' }}
          animate={{ x: '220%' }}
          transition={{ duration: 1.4, delay: 0.2, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
      </motion.div>
    </div>
  )
}

/** Counter-scrolling dual hollow marquee backdrop */
function KineticMarqueeRibbon({ text }) {
  const repeated = text.repeat(4)
  return (
    <div className="pointer-events-none select-none absolute inset-0 flex flex-col justify-center gap-6 overflow-hidden opacity-90">
      <motion.div
        animate={{ x: ['0%', '-25%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        className="font-serif italic text-[clamp(3.5rem,9vw,7.5rem)] leading-none whitespace-nowrap text-transparent"
        style={{ WebkitTextStroke: '1px rgba(var(--accent-primary), 0.16)' }}
      >
        {repeated}
      </motion.div>
      <motion.div
        animate={{ x: ['-25%', '0%'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className="font-serif italic text-[clamp(3.5rem,9vw,7.5rem)] leading-none whitespace-nowrap text-transparent"
        style={{ WebkitTextStroke: '1px rgba(var(--accent-primary), 0.11)' }}
      >
        {repeated}
      </motion.div>
    </div>
  )
}

/** Act 2: Counter-scrolling marquee + 3D floating project exhibition */
function ActTwoExhibition({ elapsedMs, stageRotateX, stageRotateY, energy }) {
  const reelElapsed = Math.max(0, elapsedMs - ACT_1_END)
  const activeIdx = Math.min(EXHIBITION_PROJECTS.length - 1, Math.floor(reelElapsed / REEL_SLOT_MS))
  const slideElapsed = reelElapsed - activeIdx * REEL_SLOT_MS
  const project = EXHIBITION_PROJECTS[activeIdx]

  const prevIdxRef = useRef(-1)
  useEffect(() => {
    if (activeIdx !== prevIdxRef.current) {
      prevIdxRef.current = activeIdx
      introAudio.playProjectTransition(activeIdx)
    }
  }, [activeIdx])

  return (
    <motion.div
      key="act-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={{ perspective: 1400 }}
    >
      <AudioHorizonWave elapsedMs={elapsedMs} energy={energy} />

      <motion.div
        style={{ rotateX: stageRotateX, rotateY: stageRotateY, transformStyle: 'preserve-3d' }}
        className="relative w-full h-full max-w-[1280px] mx-auto px-6 md:px-14 flex flex-col justify-center"
      >
        <AnimatePresence>
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.03, y: -18 }}
            transition={{ duration: 0.62, ease: EASE_EDITORIAL }}
            className="absolute inset-0 flex flex-col justify-center items-center px-6 md:px-14"
          >
            {/* Layer 1: Dual counter-scrolling kinetic typography */}
            <KineticMarqueeRibbon text={project.marquee} />

            {/* Layer 2: Floating 3D Mockups */}
            <div className="relative z-10 w-full h-[290px] sm:h-[360px] md:h-[420px]">
              <FloatingArtworkLayer project={project} />
            </div>

            {/* Layer 3: Editorial typed caption */}
            <div className="relative z-30 mt-3 md:mt-5 w-full max-w-[820px] flex flex-col md:flex-row md:items-end justify-between gap-3 border-t border-background-border/60 pt-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <span className="font-serif italic text-[18px] text-accent-primary">
                    {project.num}
                  </span>
                  <h2 className="font-serif text-[26px] md:text-[32px] leading-none text-content-primary">
                    <TypedLine
                      text={project.displayWord}
                      placeholder={project.placeholderTitle}
                      elapsedMs={slideElapsed}
                      startMs={90}
                      msPerChar={34}
                    />
                  </h2>
                </div>
                <p className="text-[13.5px] md:text-[15px] text-content-secondary min-h-[22px]">
                  <TypedLine
                    text={project.caption}
                    placeholder={project.placeholderCaption}
                    elapsedMs={slideElapsed}
                    startMs={360}
                    msPerChar={17}
                    showCursor={false}
                  />
                </p>
              </div>

              <span className="font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-content-muted sm:whitespace-nowrap">
                {project.meta}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

/** Act 3: Audio-reactive concentric eclipse rings + typed signature */
function ActThreeEclipse({ elapsedMs, energy }) {
  const actElapsed = Math.max(0, elapsedMs - ACT_2_END)

  useEffect(() => {
    introAudio.playSignatureSwell()
  }, [])

  return (
    <motion.div
      key="act-3"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
    >
      {/* Audio-reactive outer & inner concentric rings */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: 1 + energy * 0.14, opacity: 0.25 + energy * 0.25 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="pointer-events-none absolute w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] rounded-full border border-accent-primary/45 shadow-[0_0_90px_rgba(227,218,201,0.14)]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: 0.84 + energy * 0.08, opacity: 0.18 + energy * 0.15 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[330px] sm:h-[330px] rounded-full border border-dashed border-accent-primary/40"
      />

      <div className="relative z-10 flex flex-col items-center">
        <h2 className="font-serif italic text-[3.2rem] sm:text-[4.4rem] md:text-[5.5rem] leading-none tracking-tight text-content-primary min-h-[1.1em]">
          <TypedLine
            text="rohit arote."
            placeholder="rohit arote."
            elapsedMs={actElapsed}
            startMs={140}
            msPerChar={48}
          />
        </h2>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: actElapsed > 620 ? 1 : 0 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="mt-4 h-[1px] w-full max-w-[320px] origin-center bg-gradient-to-r from-transparent via-accent-primary to-transparent"
        />

        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.26em] text-content-secondary min-h-[18px]">
          <TypedLine
            text="Portfolio · Selected Works"
            placeholder="Portfolio"
            elapsedMs={actElapsed}
            startMs={660}
            msPerChar={24}
            showCursor={false}
          />
        </p>
      </div>
    </motion.div>
  )
}

/** Traditional speaker icon for muted / sound-on states */
function SoundIcon({ muted }) {
  if (muted) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <line x1="22" y1="9" x2="16" y2="15" />
        <line x1="16" y1="9" x2="22" y2="15" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

export default function PreLandingIntro({ onRevealStart, onComplete }) {
  const [elapsedMs, setElapsedMs] = useState(0)
  const [audioEnergy, setAudioEnergy] = useState(0)
  const [coords, setCoords] = useState({ x: '0.00', y: '0.00' })
  const [isExiting, setIsExiting] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  const hasExitedRef = useRef(false)
  const startRef = useRef(null)
  const elapsedRef = useRef(0)
  const exitTimerRef = useRef(null)

  // Interactive 3D camera tilt & spotlight driven by cursor
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const spotX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 600)
  const spotY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 400)
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 })
  const smoothSpotX = useSpring(spotX, { stiffness: 140, damping: 26 })
  const smoothSpotY = useSpring(spotY, { stiffness: 140, damping: 26 })

  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5])
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4])

  const handlePointerMove = (e) => {
    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    pointerX.set(nx)
    pointerY.set(ny)
    spotX.set(e.clientX)
    spotY.set(e.clientY)
    const fx = nx.toFixed(2)
    const fy = ny.toFixed(2)
    setCoords((prev) => (prev.x === fx && prev.y === fy ? prev : { x: fx, y: fy }))
  }

  const triggerExit = useCallback(() => {
    if (hasExitedRef.current) return
    hasExitedRef.current = true
    introAudio.playRevealChord()
    setIsExiting(true)
    onRevealStart?.()
    exitTimerRef.current = setTimeout(() => {
      onComplete?.()
    }, EXIT_DURATION_MS)
  }, [onRevealStart, onComplete])

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current)
    }
  }, [])

  // Preload project visuals
  useEffect(() => {
    PRELOAD_IMAGES.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  // Ensure audio starts muted by default on mount
  useEffect(() => {
    introAudio.setMuted(true)
  }, [])

  // Lock page scroll during intro
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  // Allow pressing Escape to skip the intro
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        triggerExit()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [triggerExit])

  // Master rAF clock + real-time audio analyser sampling
  useEffect(() => {
    let rafId
    const tick = (now) => {
      if (hasExitedRef.current) return
      if (startRef.current === null) startRef.current = now
      const elapsed = now - startRef.current
      elapsedRef.current = elapsed
      setElapsedMs(elapsed)
      const nextEnergy = introAudio.isReady() ? introAudio.getEnergy() : 0
      setAudioEnergy((prev) => (Math.abs(prev - nextEnergy) > 0.008 ? nextEnergy : prev))

      if (elapsed >= REVEAL_START_MS) {
        triggerExit()
        return
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [triggerExit])

  const handleToggleMute = async (e) => {
    e.stopPropagation()
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    introAudio.setMuted(nextMuted)

    if (!nextMuted) {
      const ok = await introAudio.unlock()
      if (ok) {
        const elapsed = elapsedRef.current
        if (elapsed < ACT_1_END) {
          introAudio.playOpeningSound()
        } else if (elapsed < ACT_2_END) {
          const reelElapsed = elapsed - ACT_1_END
          const activeIdx = Math.min(
            EXHIBITION_PROJECTS.length - 1,
            Math.floor(reelElapsed / REEL_SLOT_MS)
          )
          introAudio.playProjectTransition(activeIdx)
        } else {
          introAudio.playSignatureSwell()
        }
      }
    }
  }

  const progressPct = Math.min(100, (elapsedMs / REVEAL_START_MS) * 100)
  const currentSec = String(Math.min(12, Math.floor(elapsedMs / 1000))).padStart(2, '0')

  let activeAct = 'act-1'
  if (elapsedMs >= ACT_2_END) activeAct = 'act-3'
  else if (elapsedMs >= ACT_1_END) activeAct = 'act-2'

  return (
    <div
      role="region"
      aria-label="Portfolio motion introduction"
      onPointerMove={handlePointerMove}
      className={`fixed inset-0 z-[100000] overflow-hidden select-none ${
        isExiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Split Architectural Shutter Panels */}
      <motion.div
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={isExiting ? { y: '-100%' } : { y: '0%' }}
        transition={{ duration: EXIT_DURATION_MS / 1000, ease: [0.77, 0, 0.175, 1] }}
        className="absolute top-0 left-0 right-0 h-1/2 bg-background-default border-b border-accent-primary/25 will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={isExiting ? { y: '100%' } : { y: '0%' }}
        transition={{ duration: EXIT_DURATION_MS / 1000, ease: [0.77, 0, 0.175, 1] }}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-background-default border-t border-accent-primary/25 will-change-transform"
      />

      {/* Center horizon light slit when parting */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isExiting ? { scaleX: 1, opacity: [0, 0.9, 0] } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        className="pointer-events-none absolute top-1/2 left-0 right-0 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-transparent via-accent-primary to-transparent z-30"
      />

      {/* Foreground Stage */}
      <motion.div
        animate={isExiting ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className="relative z-10 w-full h-full flex flex-col justify-between text-content-primary"
      >
        {/* Interactive cursor magnetic glow */}
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothSpotX,
            y: smoothSpotY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="pointer-events-none fixed top-0 left-0 w-[420px] h-[420px] rounded-full bg-accent-primary/[0.065] blur-[100px]"
        />

        {/* Subtle grain overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Top hairline progress */}
        <div className="relative z-20 w-full h-[2px] bg-background-border/40">
          <div className="h-full bg-accent-primary" style={{ width: `${progressPct}%` }} />
        </div>

        {/* Top editorial bar */}
        <header className="relative z-20 flex items-center justify-between px-6 md:px-14 pt-6 md:pt-8">
          <div className="flex items-center gap-4">
            <span className="font-serif italic text-[24px] md:text-[28px] text-content-primary tracking-tight">
              rohit.
            </span>
            <span className="hidden md:inline-block font-mono text-[10px] tracking-[0.16em] text-content-muted">
              X {coords.x} · Y {coords.y}
            </span>
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute intro audio' : 'Mute intro audio'}
              aria-pressed={!isMuted}
              title={isMuted ? 'Unmute sound' : 'Mute sound'}
              className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-background-border bg-background-surface/60 backdrop-blur-md text-content-secondary hover:text-content-primary hover:border-content-primary/30 transition-colors cursor-pointer"
            >
              <SoundIcon muted={isMuted} />
            </button>

            <button
              type="button"
              onClick={triggerExit}
              className="px-3.5 py-1.5 rounded-full border border-background-border/70 hover:border-content-primary/30 text-[11px] font-medium tracking-[0.08em] uppercase text-content-secondary hover:text-content-primary transition-colors cursor-pointer"
            >
              Skip
            </button>
          </div>
        </header>

        {/* Main Center Stage */}
        <div className="relative z-20 flex-1 w-full">
          <AnimatePresence>
            {activeAct === 'act-1' && (
              <ActOneExperimental key="act-1" elapsedMs={elapsedMs} energy={audioEnergy} />
            )}
            {activeAct === 'act-2' && (
              <ActTwoExhibition
                key="act-2"
                elapsedMs={elapsedMs}
                stageRotateX={stageRotateX}
                stageRotateY={stageRotateY}
                energy={audioEnergy}
              />
            )}
            {activeAct === 'act-3' && (
              <ActThreeEclipse key="act-3" elapsedMs={elapsedMs} energy={audioEnergy} />
            )}
          </AnimatePresence>
        </div>

        {/* Bottom minimalist chapter strip */}
        <footer className="relative z-20 px-6 md:px-14 pb-7 md:pb-9 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2 sm:gap-3 flex-1 max-w-[460px]">
            {['Draft', 'Synapse', 'YouTube', 'Flowpay', 'Careplus'].map((label, idx) => {
              const segmentStart = idx === 0 ? 0 : ACT_1_END + (idx - 1) * REEL_SLOT_MS
              const segmentEnd = idx === 0 ? ACT_1_END : segmentStart + REEL_SLOT_MS
              const pct =
                elapsedMs <= segmentStart
                  ? 0
                  : elapsedMs >= segmentEnd
                    ? 100
                    : ((elapsedMs - segmentStart) / (segmentEnd - segmentStart)) * 100

              return (
                <div key={label} className="flex-1 flex flex-col gap-1.5">
                  <span
                    className={`hidden sm:block text-[9.5px] tracking-[0.12em] uppercase transition-colors duration-300 ${
                      pct > 0 && pct < 100 ? 'text-content-primary' : 'text-content-muted'
                    }`}
                  >
                    {label}
                  </span>
                  <div className="h-[2px] w-full bg-background-border/60 rounded-full overflow-hidden">
                    <div className="h-full bg-accent-primary" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>

          <span className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-content-secondary">
            00:{currentSec} / 00:12
          </span>
        </footer>
      </motion.div>
    </div>
  )
}
