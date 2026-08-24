import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { RiMenu3Line, RiCloseLine, RiSunLine, RiMoonLine, RiMoonClearLine } from 'react-icons/ri'
import { NAV_LINKS, PERSONAL } from '../../../constants/data'

const mobileMenuVariants = {
  hidden: { opacity: 0, x: '100%' },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, x: '100%', transition: { duration: 0.35 } },
}

/** MobileMenu — focusable, keyboard-trapped dialog overlay */
function MobileMenu({ menuOpen, NAV_LINKS, isActive, handleNavLinkClick, resumeUrl }) {
  const overlayRef = useRef(null)

  // Auto-focus the first link when menu opens
  useEffect(() => {
    if (menuOpen && overlayRef.current) {
      const first = overlayRef.current.querySelector('a, button')
      if (first) first.focus()
    }
  }, [menuOpen])

  // Focus trap — keep Tab cycling inside the overlay
  const handleKeyDown = (e) => {
    if (e.key !== 'Tab') return
    const focusable = overlayRef.current?.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])')
    if (!focusable || focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus() }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus() }
    }
  }

  return (
    <motion.div
      ref={overlayRef}
      variants={mobileMenuVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      role="dialog"
      id="mobile-menu"
      aria-modal="true"
      aria-label="Navigation menu"
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-40 bg-background-default/95 dark:bg-background-default/85 backdrop-blur-2xl flex flex-col pt-24 px-6 pb-12"
    >
      <ul className="flex flex-col gap-1 list-none">
        {NAV_LINKS.map((link, i) => {
          const active = isActive(link.href)
          return (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="w-full"
            >
              <Link
                to={link.href}
                onClick={() => handleNavLinkClick(link.href)}
                aria-current={active ? 'page' : undefined}
                className={`relative inline-block py-2.5 px-4 text-[22px] font-semibold transition-all ${active
                  ? 'text-content-primary'
                  : 'text-content-secondary hover:text-content-primary'
                  }`}
              >
                <span>{link.label}</span>
                {active && (
                  <span
                    className="absolute bottom-1 left-4 right-4 bg-accent-primary shadow-[0_0_8px_rgba(227,218,201,0.2)]"
                    style={{ height: '1.2px' }}
                  />
                )}
              </Link>
            </motion.li>
          )
        })}
      </ul>
      {/* Resume CTA immediately under navigation */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: NAV_LINKS.length * 0.08 + 0.1, duration: 0.4 }}
        className="mt-6 px-4"
      >
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download Resume (opens in new tab)"
          className="inline-flex items-center justify-center w-full px-5 py-3 rounded-full border border-background-border bg-transparent text-[13px] font-semibold text-content-primary/90 transition-all hover:bg-content-primary/10 hover:border-content-primary/40"
        >
          Resume
        </a>
      </motion.div>
    </motion.div>
  )
}



export default function Navbar() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme')
      if (stored) return stored

      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
      if (prefersLight) return 'light'

      return 'dark'
    }
    return 'dark'
  })

  // Theme Sync
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', '#17150F')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', '#F7F5F0')
    }
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // Track initial active section before initial render to prevent jump
  const getInitialActiveSection = () => {
    if (location.pathname !== '/') return ''
    if (location.hash === '#projects') return 'projects'
    return 'home'
  }

  const [activeSection, setActiveSection] = useState(getInitialActiveSection)
  const isClickScrollingRef = useRef(false)
  const clickScrollTimeoutRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape' && menuOpen) setMenuOpen(false) }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [menuOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('')
      return
    }

    // Set scroll lock to ignore scroll updates during active transition
    isClickScrollingRef.current = true
    if (clickScrollTimeoutRef.current) clearTimeout(clickScrollTimeoutRef.current)
    clickScrollTimeoutRef.current = setTimeout(() => {
      isClickScrollingRef.current = false
    }, 1000)

    if (location.hash === '#projects') {
      setActiveSection('projects')
    } else {
      setActiveSection('home')
    }

    const determineActiveSection = () => {
      // Ignore scroll updates while animating
      if (isClickScrollingRef.current) return

      // Use fast, reflow-free window.scrollY check
      const threshold = window.innerHeight * 0.5
      if (window.scrollY >= threshold) {
        setActiveSection('projects')
      } else {
        setActiveSection('home')
      }
    }

    determineActiveSection()
    window.addEventListener('scroll', determineActiveSection, { passive: true })
    return () => {
      window.removeEventListener('scroll', determineActiveSection)
      if (clickScrollTimeoutRef.current) {
        clearTimeout(clickScrollTimeoutRef.current)
      }
    }
  }, [location.pathname, location.hash])

  const handleNavLinkClick = (linkHref) => {
    if (location.pathname !== '/') return

    if (linkHref === '/#projects') {
      setActiveSection('projects')
      isClickScrollingRef.current = true
      if (clickScrollTimeoutRef.current) clearTimeout(clickScrollTimeoutRef.current)
      clickScrollTimeoutRef.current = setTimeout(() => {
        isClickScrollingRef.current = false
      }, 1000)
    } else if (linkHref === '/') {
      setActiveSection('home')
      isClickScrollingRef.current = true
      if (clickScrollTimeoutRef.current) clearTimeout(clickScrollTimeoutRef.current)
      clickScrollTimeoutRef.current = setTimeout(() => {
        isClickScrollingRef.current = false
      }, 1000)
    }
  }

  const isActive = (href) => {
    const path = href.split('#')[0] || '/'
    if (location.pathname === '/') {
      if (href === '/') return activeSection === 'home'
      if (href === '/#projects') return activeSection === 'projects'
      if (path === '/') return false
    }
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 pt-[10px] transition-all duration-400 ${scrolled
          ? 'bg-background-default/85 backdrop-blur-[20px] border-b border-background-border'
          : 'bg-transparent border-b border-transparent'
          }`}
      >
        <nav
          className="container h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link to="/" aria-label="Go to homepage" className="group flex items-center pt-1">
            <span className="font-serif text-[28px] italic font-medium tracking-tight text-content-primary group-hover:text-content-primary/80 transition-colors">
              rohit.
            </span>
          </Link>

          {/* Desktop nav (Centered Pill) */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
            <ul className="flex items-center gap-1 list-none bg-background-default/75 backdrop-blur-xl border border-background-border rounded-full px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.5)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05)]">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href)
                return (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      onClick={() => handleNavLinkClick(link.href)}
                      className={`relative px-4 py-1.5 rounded-full text-[14px] font-medium transition-all ${active
                        ? 'text-content-primary bg-content-primary/8'
                        : 'text-content-primary/75 hover:text-content-primary'
                        }`}
                      aria-current={active ? 'page' : undefined}
                    >
                      <span className="relative z-10">{link.label}</span>
                      {active && (
                        <motion.span
                          layoutId="activeUnderline"
                          className="absolute bottom-1 left-4 right-4 bg-accent-primary z-0 shadow-[0_0_8px_rgba(227,218,201,0.2)]"
                          style={{ height: '1.2px' }}
                          transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.38 }}
                        />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Theme Toggle & Resume CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => { e.preventDefault(); toggleTheme(); }}
              aria-label="Toggle Theme"
              className="p-2 rounded-full border border-background-border bg-transparent text-content-primary transition-all hover:bg-background-default/5 dark:hover:bg-content-primary/10 relative overflow-hidden group"
            >
              <motion.div
                initial={false}
                animate={{ rotate: theme === 'dark' ? 180 : 0, scale: theme === 'dark' ? 1 : 1.1 }}
                transition={{ duration: 0.5, ease: "backOut" }}
                className="flex items-center justify-center text-accent-primary"
              >
                {theme === 'dark' ? <RiSunLine size={18} /> : <RiMoonClearLine size={18} />}
              </motion.div>
            </button>
            <a
              href={PERSONAL.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Resume (opens in new tab)"
              className="px-5 py-2 rounded-full border border-background-border bg-transparent text-[12px] font-semibold text-content-primary/90 transition-all hover:bg-background-default/5 dark:hover:bg-content-primary/10 hover:border-black/20 dark:hover:border-content-primary/40 hover:scale-105"
            >
              Resume
            </a>
          </div>

          {/* Mobile hamburger & Theme */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => { e.preventDefault(); toggleTheme(); }}
              aria-label="Toggle Theme"
              className="flex justify-center items-center p-2 rounded-full text-content-secondary hover:text-content-primary focus:outline-none"
            >
              <motion.div
                initial={false}
                animate={{ rotate: theme === 'dark' ? 180 : 0, scale: theme === 'dark' ? 1 : 1.1 }}
                transition={{ duration: 0.5, ease: "backOut" }}
                className="flex items-center justify-center text-accent-primary"
              >
                {theme === 'dark' ? <RiSunLine size={20} /> : <RiMoonClearLine size={20} />}
              </motion.div>
            </button>
            <button
              type="button"
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-transparent text-content-secondary hover:text-content-primary focus:outline-none"
              onClick={(e) => { e.preventDefault(); setMenuOpen(v => !v); }}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <RiCloseLine size={22} /> : <RiMenu3Line size={22} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            menuOpen={menuOpen}
            setMenuOpen={setMenuOpen}
            NAV_LINKS={NAV_LINKS}
            isActive={isActive}
            handleNavLinkClick={handleNavLinkClick}
            resumeUrl={PERSONAL.resumeUrl}
          />
        )}
      </AnimatePresence>
    </>
  )
}
