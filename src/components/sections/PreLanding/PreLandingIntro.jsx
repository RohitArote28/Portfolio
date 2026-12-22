import { useEffect, useState, useRef, useCallback, useMemo } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { PROJECTS } from '../../../constants/data'
import { introAudio } from '../../../utils/introAudio'

/**
 * Audio-Reactive Kinetic Showreel (GPU-driven, zero per-frame React re-renders):
 * - Act 1 (0 - 3800ms): Liquid contour, audio horizon & kinetic typewriter
 * - Act 2 (3800 - 10600ms): Counter-scrolling marquee typography + floating project mockups
 * - Act 3 (10600 - 12200ms): Concentric eclipse & typed signature lockup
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

const CHAPTER_SEGMENTS = [
  { label: 'Draft', start: 0, duration: ACT_1_END },
  { label: 'Synapse', start: ACT_1_END, duration: REEL_SLOT_MS },
  { label: 'YouTube', start: ACT_1_END + REEL_SLOT_MS, duration: REEL_SLOT_MS },
  { label: 'Flowpay', start: ACT_1_END + REEL_SLOT_MS * 2, duration: REEL_SLOT_MS },
  { label: 'Careplus', start: ACT_1_END + REEL_SLOT_MS * 3, duration: REEL_SLOT_MS },
]

/** Smooth breathing caret (GPU opacity only) */
function SmoothCaret({ className = '' }) {
  return (
    <motion.span
      aria-hidden="true"
      animate={{ opacity: [0.95, 0.15, 0.95] }}
      transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
      className={`inline-block w-[2px] h-[0.86em] ml-[3px] align-[-0.08em] bg-accent-primary will-change-[opacity] ${className}`}
    />
  )
}

/** Self-contained typewriter (only re-renders this tiny span, never the stage) */
function TypedLine({
  text,
  startMs = 0,
  msPerChar = 36,
  placeholder = '',
  showCursor = true,
  className = '',
}) {
  const [charCount, setCharCount] = useState(startMs === 0 ? 1 : 0)
  const started = charCount > 0

  useEffect(() => {
    let intervalId = null
    const startTimer = setTimeout(() => {
      let current = 1
      setCharCount(1)
      if (text.length <= 1) return
      intervalId = setInterval(() => {
        current += 1
        setCharCount(current)
        if (current >= text.length) {
          clearInterval(intervalId)
          intervalId = null
        }
      }, msPerChar)
    }, startMs)

    return () => {
      clearTimeout(startTimer)
      if (intervalId) clearInterval(intervalId)
    }
  }, [text, startMs, msPerChar])

  const isFinished = charCount >= text.length
  const visibleText = text.slice(0, Math.min(text.length, charCount))

  return (
    <span className={`inline ${className}`}>
      {!started && placeholder ? (
        <span className="text-content-primary/15 border-b border-dashed border-content-primary/20 pb-0.5 select-none">
          {placeholder}
        </span>
      ) : (
        <span>
          {visibleText}
          {showCursor && !isFinished && <SmoothCaret />}
        </span>
      )}
    </span>
  )
}

/** Self-contained letterpress rewrite (isolated re-renders) */
function LetterpressRewrite({ startMs = 850 }) {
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

  const [stepIdx, setStepIdx] = useState(-1)

  useEffect(() => {
    let intervalId = null
    const startTimer = setTimeout(() => {
      let current = 0
      setStepIdx(0)
      intervalId = setInterval(() => {
        current += 1
        if (current >= frames.length) {
          clearInterval(intervalId)
          intervalId = null
          return
        }
        setStepIdx(current)
      }, 40)
    }, startMs)

    return () => {
      clearTimeout(startTimer)
      if (intervalId) clearInterval(intervalId)
    }
  }, [frames, startMs])

  if (stepIdx < 0) {
    return (
      <span
        className="font-serif italic font-normal text-content-primary/20 md:text-transparent select-none"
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
    <span className="inline">
      <span className="text-content-primary">{plainPart}</span>
      <span className="font-serif italic font-normal text-accent-primary">{accentPart}</span>
      <SmoothCaret className="w-[2px] md:w-[2.5px] ml-1" />
    </span>
  )
}

/** Organic contour frame (GPU transform only on mobile, smooth morph on desktop) */
function LiquidMorphBackdrop({ energyMv, isMobile }) {
  const scale = useTransform(energyMv, [0, 1], [1, 1.09])
  const staticD =
    'M300,48 C445,62 550,162 538,300 C524,442 428,548 300,538 C172,526 52,432 62,300 C74,168 158,36 300,48 Z'

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      style={{ scale }}
      animate={{ rotate: 360 }}
      transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
      className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] md:w-[680px] md:h-[680px] opacity-[0.14] will-change-transform"
    >
      {isMobile ? (
        <path
          d={staticD}
          fill="none"
          stroke="rgba(var(--accent-primary), 0.9)"
          strokeWidth="1"
        />
      ) : (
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
      )}
    </motion.svg>
  )
}

/** Act 1: Liquid morph lens, audio horizon & live typewriter */
function ActOneExperimental({ energyMv, isMobile }) {
  return (
    <motion.div
      key="act-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.985 }}
      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      className="absolute inset-0 flex items-center justify-center px-6 sm:px-10 md:px-14 overflow-hidden"
    >
      <LiquidMorphBackdrop energyMv={energyMv} isMobile={isMobile} />

      <div className="relative z-10 w-full max-w-[340px] sm:max-w-[560px] md:max-w-[980px] mx-auto flex flex-col items-center text-center">
        <div className="mb-5 md:mb-6 flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-4 gap-y-1 text-[9.5px] sm:text-[11px] font-mono uppercase tracking-[0.14em] sm:tracking-[0.22em] text-content-secondary">
          <TypedLine
            text="ROHIT AROTE"
            placeholder="[ AUTHOR ]"
            startMs={120}
            msPerChar={32}
            showCursor={false}
          />
          <span className="text-content-muted">/</span>
          <TypedLine
            text="PRODUCT DESIGNER"
            placeholder="[ DISCIPLINE ]"
            startMs={450}
            msPerChar={26}
            showCursor={false}
          />
        </div>

        <div className="w-full space-y-1.5 md:space-y-2">
          <div className="text-[clamp(1.6rem,5.5vw,4.5rem)] font-bold tracking-[-0.03em] md:tracking-[-0.04em] leading-[1.12] md:leading-[1.06] text-content-primary text-balance">
            <TypedLine
              text="Turning complex ideas"
              placeholder="Turning complex ideas"
              startMs={320}
              msPerChar={28}
              showCursor={false}
            />
          </div>

          <h2 className="text-[clamp(1.5rem,5.2vw,4.4rem)] font-bold tracking-[-0.025em] md:tracking-[-0.035em] leading-[1.18] md:leading-[1.1] min-h-[2.4em] md:min-h-[1.3em] text-balance">
            <LetterpressRewrite startMs={850} />
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.15, ease: EASE_EDITORIAL }}
          className="mt-9 md:mt-12 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-8 gap-y-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] sm:tracking-[0.2em] text-content-secondary"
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

/** Floating mockups optimized for locked 60fps on mobile GPUs */
function FloatingArtworkLayer({ project, isMobile }) {
  const imgProps = {
    decoding: 'async',
    loading: 'eager',
  }

  if (project.layout === 'phones') {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <motion.img
          {...imgProps}
          src={project.images[0]}
          alt={project.displayWord}
          initial={{ opacity: 0, y: 42, x: '6%', rotate: -7, scale: 0.88 }}
          animate={{ opacity: 1, y: -18, x: '15%', rotate: -4, scale: 0.96 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="shrink-0 w-[52%] sm:w-[46%] md:w-[40%] max-w-[380px] max-h-[250px] sm:max-h-[360px] md:max-h-[440px] h-auto object-contain md:drop-shadow-[0_36px_70px_rgba(0,0,0,0.55)] z-20 will-change-transform"
        />
        <motion.img
          {...imgProps}
          src={project.images[1]}
          alt={`${project.displayWord} screen`}
          initial={{ opacity: 0, y: 54, x: '-6%', rotate: 9, scale: 0.9 }}
          animate={{ opacity: 1, y: 16, x: '-15%', rotate: 5, scale: 0.96 }}
          transition={{ duration: 0.9, delay: 0.06, ease: EASE_EDITORIAL }}
          className="shrink-0 -ml-[30px] sm:-ml-[44px] md:-ml-[50px] w-[52%] sm:w-[46%] md:w-[40%] max-w-[380px] max-h-[250px] sm:max-h-[360px] md:max-h-[440px] h-auto object-contain md:drop-shadow-[0_28px_55px_rgba(0,0,0,0.45)] z-10 will-change-transform"
        />
      </div>
    )
  }

  if (project.layout === 'deck') {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <motion.img
          {...imgProps}
          src={project.images[0]}
          alt={`${project.displayWord} layer 1`}
          initial={{ opacity: 0, x: '4%', y: 20, rotate: 2, scale: 0.85 }}
          animate={{ opacity: 0.88, x: '20%', y: '-12%', rotate: 6, scale: 0.86 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="absolute w-[52%] max-w-[330px] rounded-xl border border-background-border/70 md:shadow-2xl object-contain will-change-transform"
        />
        <motion.img
          {...imgProps}
          src={project.images[1]}
          alt={`${project.displayWord} layer 2`}
          initial={{ opacity: 0, x: '-4%', y: 20, rotate: -2, scale: 0.85 }}
          animate={{ opacity: 0.9, x: '-20%', y: '-3%', rotate: -6, scale: 0.88 }}
          transition={{ duration: 0.85, delay: 0.05, ease: EASE_EDITORIAL }}
          className="absolute w-[52%] max-w-[330px] rounded-xl border border-background-border/70 md:shadow-2xl object-contain will-change-transform"
        />
        <motion.img
          {...imgProps}
          src={project.images[2]}
          alt={project.displayWord}
          initial={{ opacity: 0, y: 30, scale: 0.93 }}
          animate={{ opacity: 1, y: '10%', scale: 1 }}
          transition={{ duration: 0.82, delay: 0.08, ease: EASE_EDITORIAL }}
          className="relative z-20 w-[68%] max-w-[420px] rounded-xl border border-background-border shadow-xl md:shadow-[0_40px_80px_rgba(0,0,0,0.6)] object-contain will-change-transform"
        />
      </div>
    )
  }

  if (project.layout === 'split') {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <motion.img
          {...imgProps}
          src={project.images[0]}
          alt={project.displayWord}
          initial={{ opacity: 0, x: '-14%', y: 10, scale: 0.93 }}
          animate={{ opacity: 1, x: '-8%', y: '-7%', scale: 1 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="w-[62%] max-w-[410px] rounded-xl border border-background-border shadow-lg md:shadow-[0_32px_68px_rgba(0,0,0,0.5)] object-contain will-change-transform"
        />
        <motion.img
          {...imgProps}
          src={project.images[1]}
          alt={`${project.displayWord} booking`}
          initial={{ opacity: 0, x: '24%', y: '26%', scale: 0.9 }}
          animate={{ opacity: 1, x: '16%', y: '15%', scale: 0.96 }}
          transition={{ duration: 0.9, delay: 0.06, ease: EASE_EDITORIAL }}
          className="absolute w-[48%] max-w-[300px] rounded-xl border border-background-border shadow-xl md:shadow-[0_36px_72px_rgba(0,0,0,0.6)] object-contain z-20 will-change-transform"
        />
      </div>
    )
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <motion.div
        initial={
          isMobile
            ? { opacity: 0, y: 26, scale: 0.94 }
            : { opacity: 0, y: 40, scale: 0.92, rotateX: 8 }
        }
        animate={
          isMobile
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 1, y: 0, scale: 1, rotateX: 0 }
        }
        transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
        className="relative w-[84%] sm:w-[78%] max-w-[500px] rounded-2xl overflow-hidden border border-background-border shadow-xl md:shadow-[0_40px_90px_rgba(0,0,0,0.6)] bg-background-surface will-change-transform"
      >
        <motion.img
          {...imgProps}
          src={project.images[0]}
          alt={project.displayWord}
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: EASE_EDITORIAL }}
          className="w-full h-auto object-cover will-change-transform"
        />
        {!isMobile && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-120%' }}
            animate={{ x: '220%' }}
            transition={{ duration: 1.4, delay: 0.2, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent will-change-transform"
          />
        )}
      </motion.div>
    </div>
  )
}

/** Counter-scrolling dual marquee (GPU fill on mobile, hollow stroke on desktop) */
function KineticMarqueeRibbon({ text, isMobile }) {
  const repeated = text.repeat(isMobile ? 3 : 4)
  const shift = isMobile ? '-33.333%' : '-25%'

  return (
    <div className="pointer-events-none select-none absolute inset-0 flex flex-col justify-center gap-5 md:gap-6 overflow-hidden opacity-90">
      <motion.div
        animate={{ x: ['0%', shift] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        className={`font-serif italic text-[clamp(2.8rem,9vw,7.5rem)] leading-none whitespace-nowrap will-change-transform ${
          isMobile ? 'text-accent-primary/[0.085]' : 'text-transparent'
        }`}
        style={
          isMobile
            ? undefined
            : { WebkitTextStroke: '1px rgba(var(--accent-primary), 0.16)' }
        }
      >
        {repeated}
      </motion.div>
      <motion.div
        animate={{ x: [shift, '0%'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className={`font-serif italic text-[clamp(2.8rem,9vw,7.5rem)] leading-none whitespace-nowrap will-change-transform ${
          isMobile ? 'text-accent-primary/[0.06]' : 'text-transparent'
        }`}
        style={
          isMobile
            ? undefined
            : { WebkitTextStroke: '1px rgba(var(--accent-primary), 0.11)' }
        }
      >
        {repeated}
      </motion.div>
    </div>
  )
}

/** Act 2: Counter-scrolling marquee + floating project exhibition */
function ActTwoExhibition({ stageRotateX, stageRotateY, isMobile }) {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    introAudio.playProjectTransition(0)
    let idx = 0
    const intervalId = setInterval(() => {
      idx += 1
      if (idx >= EXHIBITION_PROJECTS.length) {
        clearInterval(intervalId)
        return
      }
      setActiveIdx(idx)
      introAudio.playProjectTransition(idx)
    }, REEL_SLOT_MS)

    return () => clearInterval(intervalId)
  }, [])

  const project = EXHIBITION_PROJECTS[activeIdx]

  return (
    <motion.div
      key="act-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={isMobile ? undefined : { perspective: 1400 }}
    >
      <motion.div
        style={
          isMobile
            ? undefined
            : { rotateX: stageRotateX, rotateY: stageRotateY, transformStyle: 'preserve-3d' }
        }
        className="relative w-full h-full max-w-[1280px] mx-auto px-5 sm:px-8 md:px-14 flex flex-col justify-center"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.98, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -14 }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            className="absolute inset-0 flex flex-col justify-center items-center px-5 sm:px-8 md:px-14 will-change-transform"
          >
            {/* Layer 1: Dual counter-scrolling kinetic typography */}
            <KineticMarqueeRibbon text={project.marquee} isMobile={isMobile} />

            {/* Layer 2: Floating Mockups */}
            <div className="relative z-10 w-full h-[260px] sm:h-[340px] md:h-[420px]">
              <FloatingArtworkLayer project={project} isMobile={isMobile} />
            </div>

            {/* Layer 3: Editorial typed caption */}
            <div className="relative z-30 mt-3 md:mt-5 w-full max-w-[340px] sm:max-w-[540px] md:max-w-[820px] flex flex-col items-center text-center md:flex-row md:items-end md:text-left justify-between gap-2.5 md:gap-3 border-t border-background-border/60 pt-4">
              <div className="flex flex-col items-center md:items-start gap-1">
                <div className="flex items-center justify-center md:justify-start gap-2.5 md:gap-3">
                  <span className="font-serif italic text-[17px] md:text-[18px] text-accent-primary">
                    {project.num}
                  </span>
                  <h2 className="font-serif text-[24px] sm:text-[28px] md:text-[32px] leading-none text-content-primary">
                    <TypedLine
                      text={project.displayWord}
                      placeholder={project.placeholderTitle}
                      startMs={70}
                      msPerChar={34}
                    />
                  </h2>
                </div>
                <p className="text-[13px] sm:text-[14px] md:text-[15px] leading-[1.45] text-content-secondary min-h-[38px] md:min-h-[22px] text-balance">
                  <TypedLine
                    text={project.caption}
                    placeholder={project.placeholderCaption}
                    startMs={300}
                    msPerChar={16}
                    showCursor={false}
                  />
                </p>
              </div>

              <span className="font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.1em] sm:tracking-[0.16em] text-content-muted sm:whitespace-nowrap text-balance">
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
function ActThreeEclipse({ energyMv }) {
  const outerScale = useTransform(energyMv, [0, 1], [1, 1.14])
  const innerScale = useTransform(energyMv, [0, 1], [0.84, 0.94])

  useEffect(() => {
    introAudio.playSignatureSwell()
  }, [])

  return (
    <motion.div
      key="act-3"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        style={{ scale: outerScale }}
        className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] md:w-[390px] md:h-[390px] rounded-full border border-accent-primary/45 opacity-30 md:shadow-[0_0_90px_rgba(227,218,201,0.14)] will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        style={{ scale: innerScale }}
        className="pointer-events-none absolute w-[225px] h-[225px] sm:w-[310px] sm:h-[310px] md:w-[330px] md:h-[330px] rounded-full border border-dashed border-accent-primary/40 opacity-20 will-change-transform"
      />

      <div className="relative z-10 w-full max-w-[340px] sm:max-w-none mx-auto flex flex-col items-center">
        <h2 className="font-serif italic text-[clamp(2.4rem,10vw,5.5rem)] leading-none tracking-tight text-content-primary min-h-[1.1em]">
          <TypedLine
            text="rohit arote."
            placeholder="rohit arote."
            startMs={140}
            msPerChar={48}
          />
        </h2>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, delay: 0.62, ease: EASE_EDITORIAL }}
          className="mt-4 h-[1px] w-full max-w-[240px] sm:max-w-[320px] origin-center bg-gradient-to-r from-transparent via-accent-primary to-transparent will-change-transform"
        />

        <p className="mt-5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.26em] text-content-secondary min-h-[18px]">
          <TypedLine
            text="Portfolio · Selected Works"
            placeholder="Portfolio"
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
  const [activeAct, setActiveAct] = useState('act-1')
  const [displaySec, setDisplaySec] = useState(0)
  const [coords, setCoords] = useState({ x: '0.00', y: '0.00' })
  const [isExiting, setIsExiting] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  )

  const hasExitedRef = useRef(false)
  const startTimeRef = useRef(null)
  const exitTimerRef = useRef(null)

  // Audio energy drives MotionValue directly (ZERO React re-renders)
  const energyMv = useMotionValue(0)
  const smoothEnergy = useSpring(energyMv, { stiffness: 180, damping: 24 })

  // Interactive 3D camera tilt & spotlight driven by desktop cursor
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

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const handlePointerMove = (e) => {
    if (isMobile || e.pointerType === 'touch') return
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

  // Preload AND decode project visuals so mobile doesn't stall mid-animation
  useEffect(() => {
    PRELOAD_IMAGES.forEach((src) => {
      const img = new Image()
      img.decoding = 'async'
      img.src = src
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {})
      }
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

  // Discrete timeline timers (only 3 act switches + 1Hz clock — ZERO per-frame renders)
  useEffect(() => {
    startTimeRef.current = performance.now()
    const t1 = setTimeout(() => setActiveAct('act-2'), ACT_1_END)
    const t2 = setTimeout(() => setActiveAct('act-3'), ACT_2_END)
    const t3 = setTimeout(() => triggerExit(), REVEAL_START_MS)

    let sec = 0
    const secInterval = setInterval(() => {
      sec = Math.min(12, sec + 1)
      setDisplaySec(sec)
    }, 1000)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearInterval(secInterval)
    }
  }, [triggerExit])

  // Audio-reactive MotionValue sampling ONLY when unmuted (zero React re-renders)
  useEffect(() => {
    if (isMuted) {
      energyMv.set(0)
      return
    }
    let rafId
    const sample = () => {
      if (hasExitedRef.current) return
      energyMv.set(introAudio.isReady() ? introAudio.getEnergy() : 0)
      rafId = requestAnimationFrame(sample)
    }
    rafId = requestAnimationFrame(sample)
    return () => cancelAnimationFrame(rafId)
  }, [isMuted, energyMv])

  const handleToggleMute = async (e) => {
    e.stopPropagation()
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    introAudio.setMuted(nextMuted)

    if (!nextMuted) {
      const ok = await introAudio.unlock()
      if (ok) {
        const elapsed = startTimeRef.current ? performance.now() - startTimeRef.current : 0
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

  const currentSec = String(displaySec).padStart(2, '0')

  return (
    <div
      role="region"
      aria-label="Portfolio motion introduction"
      onPointerMove={handlePointerMove}
      className={`fixed inset-0 z-[100000] overflow-hidden select-none ${
        isExiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Split Architectural Shutter Panels (seam border only during exit) */}
      <motion.div
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={isExiting ? { y: '-100%' } : { y: '0%' }}
        transition={{ duration: EXIT_DURATION_MS / 1000, ease: [0.77, 0, 0.175, 1] }}
        className={`absolute top-0 left-0 right-0 h-[50.5%] bg-background-default will-change-transform ${
          isExiting ? 'border-b border-accent-primary/25' : ''
        }`}
      />
      <motion.div
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={isExiting ? { y: '100%' } : { y: '0%' }}
        transition={{ duration: EXIT_DURATION_MS / 1000, ease: [0.77, 0, 0.175, 1] }}
        className={`absolute bottom-0 left-0 right-0 h-[50.5%] bg-background-default will-change-transform ${
          isExiting ? 'border-t border-accent-primary/25' : ''
        }`}
      />

      {/* Center horizon light slit when parting */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isExiting ? { scaleX: 1, opacity: [0, 0.9, 0] } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        className="pointer-events-none absolute top-1/2 left-0 right-0 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-transparent via-accent-primary to-transparent z-30 will-change-transform"
      />

      {/* Foreground Stage */}
      <motion.div
        animate={isExiting ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className="relative z-10 w-full h-full flex flex-col justify-between text-content-primary"
      >
        {/* Interactive cursor magnetic glow (desktop only) */}
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothSpotX,
            y: smoothSpotY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="hidden md:block pointer-events-none fixed top-0 left-0 w-[420px] h-[420px] rounded-full bg-accent-primary/[0.065] blur-[100px]"
        />

        {/* Subtle grain overlay (desktop only to avoid expensive mobile SVG filter repaints) */}
        <div
          className="hidden md:block absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Top hairline progress (pure GPU scaleX, zero React re-renders) */}
        <div className="relative z-20 w-full h-[2px] bg-background-border/40 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: REVEAL_START_MS / 1000, ease: 'linear' }}
            className="h-full w-full origin-left bg-accent-primary will-change-transform"
          />
        </div>

        {/* Top editorial bar */}
        <header className="relative z-20 flex items-center justify-between px-5 sm:px-8 md:px-14 pt-5 sm:pt-6 md:pt-8">
          <div className="flex items-center gap-4">
            <span className="font-serif italic text-[22px] sm:text-[26px] md:text-[28px] text-content-primary tracking-tight">
              rohit.
            </span>
            <span className="hidden md:inline-block font-mono text-[10px] tracking-[0.16em] text-content-muted">
              X {coords.x} · Y {coords.y}
            </span>
          </div>

          <div className="flex items-center gap-2.5 md:gap-4">
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute intro audio' : 'Mute intro audio'}
              aria-pressed={!isMuted}
              title={isMuted ? 'Unmute sound' : 'Mute sound'}
              className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-background-border bg-background-surface/70 md:backdrop-blur-md text-content-secondary hover:text-content-primary hover:border-content-primary/30 transition-colors cursor-pointer"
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
              <ActOneExperimental
                key="act-1"
                energyMv={smoothEnergy}
                isMobile={isMobile}
              />
            )}
            {activeAct === 'act-2' && (
              <ActTwoExhibition
                key="act-2"
                stageRotateX={stageRotateX}
                stageRotateY={stageRotateY}
                isMobile={isMobile}
              />
            )}
            {activeAct === 'act-3' && (
              <ActThreeEclipse key="act-3" energyMv={smoothEnergy} />
            )}
          </AnimatePresence>
        </div>

        {/* Bottom minimalist chapter strip (pure GPU scaleX, zero React re-renders) */}
        <footer className="relative z-20 px-5 sm:px-8 md:px-14 pb-6 sm:pb-7 md:pb-9 flex items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-2 sm:gap-3 flex-1 max-w-[460px]">
            {CHAPTER_SEGMENTS.map((seg, idx) => {
              const isActive =
                (idx === 0 && activeAct === 'act-1') ||
                (idx > 0 && activeAct === 'act-2')
              return (
                <div key={seg.label} className="flex-1 flex flex-col gap-1.5">
                  <span
                    className={`hidden sm:block text-[9.5px] tracking-[0.12em] uppercase transition-colors duration-300 ${
                      isActive ? 'text-content-primary' : 'text-content-muted'
                    }`}
                  >
                    {seg.label}
                  </span>
                  <div className="h-[2px] w-full bg-background-border/60 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        delay: seg.start / 1000,
                        duration: seg.duration / 1000,
                        ease: 'linear',
                      }}
                      className="h-full w-full origin-left bg-accent-primary will-change-transform"
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <span className="font-mono text-[10.5px] sm:text-[11px] tabular-nums tracking-[0.12em] sm:tracking-[0.14em] text-content-secondary whitespace-nowrap">
            00:{currentSec} / 00:12
          </span>
        </footer>
      </motion.div>
    </div>
  )
}
