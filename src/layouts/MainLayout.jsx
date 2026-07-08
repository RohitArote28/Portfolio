import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import Navbar from '../components/common/Navbar/Navbar'
import Footer from '../components/common/Footer/Footer'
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
      {/* Thin scroll progress indicator bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#8b5cf6] origin-left z-[9999] shadow-[0_0_8px_rgba(139,92,246,0.5)] pointer-events-none"
        style={{ scaleX }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />

      {/* Floating Success Notification Toast */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 30, x: '-50%', scale: 0.95 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: 20, x: '-50%', scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-8 left-1/2 z-[99999] flex items-center gap-3 px-5 py-3 rounded-full border border-white/10 bg-[#0c0d12]/95 backdrop-blur-md shadow-2xl text-[12px] font-medium text-white tracking-wide"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}


