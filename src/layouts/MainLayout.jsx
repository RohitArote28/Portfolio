import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import Navbar from '../components/common/Navbar/Navbar'
import Footer from '../components/common/Footer/Footer'
import ChatWidget from '../components/common/ChatWidget'
import { useLenis } from '../hooks/useLenis'

/**
 * MainLayout
 * ──────────
 * Wraps every page with:
 *  • Thin scroll progress bar
 *  • Lenis smooth scroll
 *  • Navbar
 *  • Main content area
 *  • Footer
 *  • Scroll-to-top on route change
 *  • Global Clipboard Copy toast for email handlers
 */
export default function MainLayout({ children }) {
  useLenis()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const { scrollYProgress } = useScroll()
  const [toast, setToast] = useState({ visible: false, message: '' })
  const [showGreeting, setShowGreeting] = useState(true)
  const [isChatOpen, setIsChatOpen] = useState(false)

  // Icon fading system
  const [iconOpacity, setIconOpacity] = useState(1)
  const [iconVisible, setIconVisible] = useState(true)

  useEffect(() => {
    if (!isHome) {
      setIconOpacity(1);
      setIconVisible(true);
      return;
    }

    // Keep the core functionality but safely handle missing elements via try/catch 
    // or standard DOM methods safely scoped.
    const handleScroll = () => {
      // Instead of brittle ID lookups that might fire before rendering, we use 
      // safer standard selectors with optional chaining and bounding checks
      const projectsEl = document.querySelector('#projects');
      const footerEl = document.querySelector('footer');

      let newOpacity = 1;
      let newVisible = true;

      if (projectsEl) {
        const top = projectsEl.getBoundingClientRect().top;
        if (top <= window.innerHeight * 0.75) {
          newOpacity = 0.3;
        }
      }

      if (footerEl && window.scrollY > 50) {
        const top = footerEl.getBoundingClientRect().top;
        if (top <= window.innerHeight - 50) {
          newVisible = false;
        }
      }

      setIconOpacity(newOpacity);
      setIconVisible(newVisible);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(handleScroll)
      : null;
    if (resizeObserver) {
      resizeObserver.observe(document.body);
    }

    // Run immediately on mount and on the next frame for initial stability
    handleScroll();
    const rafId = requestAnimationFrame(handleScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (resizeObserver) resizeObserver.disconnect();
    }
  }, [isHome]);

  useEffect(() => {
    // Increased the duration to 11 seconds (extra 5 seconds) before the tooltip automatically closes
    const timer = setTimeout(() => setShowGreeting(false), 11000)
    return () => clearTimeout(timer)
  }, [])

  // Smooth out the progress bar movement using a spring
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Global optimizer to enforce async image decoding and lazy loading on all images.
  // Optimizes paint routines and prevents frame drop stutters globally, especially on mobile.
  useEffect(() => {
    const optimizeImageNode = (node) => {
      if (node.nodeName === 'IMG') {
        if (!node.hasAttribute('decoding')) {
          node.setAttribute('decoding', 'async');
        }
        if (!node.hasAttribute('loading') && !node.classList.contains('no-lazy')) {
          node.setAttribute('loading', 'lazy');
        }
      }
    };

    const optimizeSubtree = (root) => {
      if (root.nodeName === 'IMG') {
        optimizeImageNode(root);
      } else if (root.getElementsByTagName) {
        const imgs = root.getElementsByTagName('img');
        for (let i = 0; i < imgs.length; i++) {
          optimizeImageNode(imgs[i]);
        }
      }
    };

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => optimizeSubtree(node));
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Initial check for server-rendered or static images
    optimizeSubtree(document.body);

    return () => observer.disconnect();
  }, []);

  // Global click observer to capture email triggers and copy to clipboard
  useEffect(() => {
    const handleMailtoClick = (e) => {
      const anchor = e.target.closest('a')
      if (anchor && anchor.href && anchor.href.startsWith('mailto:')) {
        const email = anchor.href.replace('mailto:', '').split('?')[0]
        navigator.clipboard.writeText(email)
          .then(() => {
            setToast({ visible: true, message: `Email copied to clipboard: ${email}` })
            setTimeout(() => {
              setToast({ visible: false, message: '' })
            }, 3000)
          })
          .catch(() => { })
      }
    }
    document.addEventListener('click', handleMailtoClick)
    return () => document.removeEventListener('click', handleMailtoClick)
  }, [])

  return (
    <>
      {/* ── Skip to content — visible ONLY on keyboard focus ── */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-[99999] focus:px-6 focus:py-2.5 focus:bg-content-primary focus:text-black focus:text-[13px] focus:font-bold focus:rounded-full focus:shadow-xl focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Thin scroll progress indicator bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-accent-primary origin-left z-[9999] shadow-[0_0_8px_rgba(227,218,201,0.5)] pointer-events-none"
        style={{ scaleX }}
      />

      {/* Subtle Grain / Noise Overlay — NO mix-blend to preserve GPU compositing for video */}
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.035] isolate"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none min-h-screen">
        {children}
      </main>
      <Footer />

      {/* Floating Rotating AI Icon (Only on Home Page) */}
      {isHome && (
        <div className="fixed bottom-6 right-6 z-[50] flex flex-col items-end pointer-events-none">

          {/* Timed Greeting Bubble */}
          <AnimatePresence>
            {showGreeting && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.9, originX: 0.8, originY: 1 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                className="relative mb-3 mr-2 bg-background-elevated/95 backdrop-blur-xl border border-background-border text-content-primary px-5 py-2.5 rounded-2xl shadow-lg dark:shadow-[0_0_25px_rgba(227,218,201,0.15)] text-[13px] font-medium tracking-tight whitespace-nowrap pointer-events-auto cursor-pointer"
                onClick={() => setShowGreeting(false)}
              >
                Ask me about Rohit's design work!
                {/* Tooltip Tail pointing at the avatar */}
                <div className="absolute -bottom-[7px] right-[24px] w-[14px] h-[14px] bg-background-elevated border-b border-r border-background-border rotate-45 z-[-1]" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* The Chat Box Popup Container */}
          <ChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

          <AnimatePresence>
            {!isChatOpen && iconVisible && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: iconOpacity }}
                exit={{ scale: 0, opacity: 0, pointerEvents: 'none' }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                onClick={(e) => {
                  e.stopPropagation(); // prevent immediate close
                  setIsChatOpen(true);
                  setShowGreeting(false);
                }}
                whileHover={{ scale: 1.05, opacity: 1 }}
                whileTap={{ scale: 0.95 }}
                className="relative w-[52px] h-[52px] md:w-[68px] md:h-[68px] rounded-full flex items-center justify-center shadow-lg bg-[#0c0d12] border border-background-border cursor-pointer backdrop-blur-md pointer-events-auto"
              >
                {/* Liquid / Jelly Edge Animation */}
                <motion.svg
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 w-full h-full text-accent-primary pointer-events-none drop-shadow-[0_0_8px_rgba(227,218,201,0.5)]"
                  viewBox="0 0 100 100"
                >
                  <motion.path
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ d: "M 50, 2 C 76.5, 2 98, 23.5 98, 50 C 98, 76.5 76.5, 98 50, 98 C 23.5, 98 2, 76.5 2, 50 C 2, 23.5 23.5, 2 50, 2 Z" }}
                    animate={{
                      d: [
                        "M 50, 2 C 76.5, 2 98, 23.5 98, 50 C 98, 76.5 76.5, 98 50, 98 C 23.5, 98 2, 76.5 2, 50 C 2, 23.5 23.5, 2 50, 2 Z",
                        "M 50, 5 C 78, 2 95, 26 95, 50 C 95, 78 72, 98 50, 95 C 22, 92 5, 74 5, 50 C 5, 26 22, 8 50, 5 Z",
                        "M 50, 2 C 74, 5 98, 22 98, 50 C 98, 74 78, 97 50, 98 C 26, 99 2, 78 2, 50 C 2, 22 26, -1 50, 2 Z",
                        "M 50, 4 C 76, 2 94, 25 96, 50 C 98, 76 74, 96 50, 96 C 24, 96 4, 76 4, 50 C 4, 25 24, 6 50, 4 Z",
                        "M 50, 2 C 76.5, 2 98, 23.5 98, 50 C 98, 76.5 76.5, 98 50, 98 C 23.5, 98 2, 76.5 2, 50 C 2, 23.5 23.5, 2 50, 2 Z"
                      ]
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </motion.svg>

                {/* Image */}
                <img
                  src="/ai-icon.webp?v=2"
                  alt="AI Assistant"
                  className="no-lazy w-[88%] h-[88%] object-cover rounded-full pointer-events-none"
                  loading="eager"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Floating Success Notification Toast */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 30, x: '-50%', scale: 0.95 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: 20, x: '-50%', scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-8 left-1/2 z-[99999] flex items-center gap-3 px-5 py-3 rounded-full border border-background-border bg-[#0c0d12]/95 backdrop-blur-md shadow-2xl text-[12px] font-medium text-content-primary tracking-wide"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}


