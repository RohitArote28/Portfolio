import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AnimatePresence } from 'framer-motion'
import MainLayout from './layouts/MainLayout'
import PageTransition from './components/ui/PageTransition/PageTransition'

// Statically imported page components to remove lazy loading
import HomePage from './pages/Home/HomePage'
import SynapsePage from './pages/CaseStudy/SynapsePage'
import YoutubeReimaginedPage from './pages/CaseStudy/YoutubeReimaginedPage'
import FlowpayDashboardPage from './pages/CaseStudy/FlowpayDashboardPage'
import CareplusPage from './pages/CaseStudy/CareplusPage'
import AboutPage from './pages/About/AboutPage'
import ContactPage from './pages/Contact/ContactPage'
import MissingResumePage from './pages/MissingResumePage'

/**
 * AppRoutes — Sub-component that has access to React Router's useLocation hook.
 * Wraps routes inside AnimatePresence to trigger page exit & entry animations.
 */
function AppRoutes() {
  const location = useLocation()

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
          <Route path="/projects/synapse" element={<PageTransition><SynapsePage /></PageTransition>} />
          <Route path="/projects/youtube-reimagined" element={<PageTransition><YoutubeReimaginedPage /></PageTransition>} />
          <Route path="/projects/finance-dashboard" element={<PageTransition><FlowpayDashboardPage /></PageTransition>} />
          <Route path="/projects/careplus" element={<PageTransition><CareplusPage /></PageTransition>} />
          <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />

          {/* Resume Placeholder Route */}
          <Route path="/Rohit_UIUX_Designer_Resume.pdf" element={<PageTransition><MissingResumePage /></PageTransition>} />

          {/* 404 */}
          <Route path="*" element={<PageTransition><div className="pt-32 container text-content-secondary min-h-screen">Page not found.</div></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </MainLayout>
  )
}

/**
 * App — Router & Provider shell.
 */
export default function App() {
  useEffect(() => {
    // Prefetch all case study videos during idle time to make load speeds ultra-fast
    const prefetchVideos = () => {
      const videos = ['/videos/synapse.mp4', '/videos/youtube.mp4', '/videos/flowpay.mp4', '/videos/careplus.mp4']
      const fragment = document.createDocumentFragment()

      videos.forEach(src => {
        // Double check if already prefetched
        if (document.querySelector(`link[href="${src}"]`)) return
        const link = document.createElement('link')
        link.rel = 'prefetch'
        link.href = src
        link.as = 'video'
        link.type = 'video/mp4'
        fragment.appendChild(link)
      })

      document.head.appendChild(fragment)
    }

    // Run when browser is idle to prevent blocking the critical path
    if (window.requestIdleCallback) {
      window.requestIdleCallback(() => prefetchVideos())
    } else {
      const handleIdle = () => {
        setTimeout(prefetchVideos, 1500)
      }
      if (document.readyState === 'complete') {
        handleIdle()
      } else {
        window.addEventListener('load', handleIdle, { once: true })
      }
    }
  }, [])

  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  )
}

