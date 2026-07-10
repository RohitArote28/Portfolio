import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { RiMenu3Line, RiCloseLine } from 'react-icons/ri'
import { NAV_LINKS, PERSONAL } from '../../../constants/data'

const mobileMenuVariants = {
  hidden: { opacity: 0, x: '100%' },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, x: '100%', transition: { duration: 0.35 } },
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isActive = (href) => {
    // Strip the hash fragment before comparing so '/#projects' doesn't match '/about' etc.
    const path = href.split('#')[0] || '/'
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${scrolled
          ? 'bg-background-default/85 backdrop-blur-[20px] border-b border-white/5'
          : 'bg-transparent border-b border-transparent'
          }`}
      >
        <nav
          className="container h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link to="/" aria-label="Go to homepage" className="group">
            <img
              src="/s.jpg"
              alt="Rohit Arote Logo"
              width={40}
              height={40}
              className="w-10 h-10 object-contain transition-transform group-hover:scale-105 rounded-lg"
            />
          </Link>

          {/* Desktop nav (Centered Pill) */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
            <ul className="flex items-center gap-1 list-none bg-[#0a0b10] border border-white/10 rounded-full px-2 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-all ${isActive(link.href)
                      ? 'text-white bg-white/8'
                      : 'text-white/75 hover:text-white'
                      }`}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resume CTA */}
          <a
            href={PERSONAL.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex px-5 py-2 rounded-full bg-white text-[12px] font-bold text-black transition-all hover:bg-white/90 hover:scale-105"
          >
            Resume
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg bg-transparent text-content-secondary cursor-none hover:text-white"
            onClick={() => setMenuOpen(v => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <RiCloseLine size={22} /> : <RiMenu3Line size={22} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-40 bg-background-default/80 backdrop-blur-lg flex flex-col pt-24 px-6 pb-12"
          >
            <ul className="flex flex-col gap-2 list-none flex-1">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    to={link.href}
                    className="block p-4 text-2xl font-semibold text-content-secondary hover:text-content-primary"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            {/* Resume CTA at bottom of mobile menu */}
            <motion.a
              href={PERSONAL.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.08 + 0.1, duration: 0.4 }}
              className="mt-6 inline-flex items-center justify-center w-full px-5 py-3 rounded-full bg-white text-[13px] font-bold text-black transition-all hover:bg-white/90"
            >
              Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
