import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AnimatePresence } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import { lazy, Suspense, useState, useCallback, useEffect } from 'react'
import MainLayout from './layouts/MainLayout'
import PageTransition from './components/ui/PageTransition/PageTransition'
import PreLandingIntro from './components/sections/PreLanding/PreLandingIntro'

// Lazy loaded dynamically to optimize JS bundle sizing
const HomePage = lazy(() => import('./pages/Home/HomePage'))
const SynapsePage = lazy(() => import('./pages/CaseStudy/SynapsePage'))
const YoutubeReimaginedPage = lazy(() => import('./pages/CaseStudy/YoutubeReimaginedPage'))
const FlowpayDashboardPage = lazy(() => import('./pages/CaseStudy/FlowpayDashboardPage'))
const CareplusPage = lazy(() => import('./pages/CaseStudy/CareplusPage'))
const AboutPage = lazy(() => import('./pages/About/AboutPage'))
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

/**
 * AppRoutes — Sub-component that has access to React Router's useLocation hook.
 * Wraps routes inside AnimatePresence to trigger page exit & entry animations.
 */
function AppRoutes() {
  const location = useLocation()
  const [showIntro, setShowIntro] = useState(() => location.pathname === '/')
  const [portfolioReady, setPortfolioReady] = useState(() => location.pathname !== '/')

  // Warm HomePage + ProjectsSection chunks during the pre-landing animation
  useEffect(() => {
    if (showIntro) {
      import('./pages/Home/HomePage')
      import('./components/sections/Projects/ProjectsSection')
    }
  }, [showIntro])

  const handleRevealStart = useCallback(() => {
    setPortfolioReady(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false)
  }, [])

  return (
    <>
      {showIntro && (
        <PreLandingIntro
          onRevealStart={handleRevealStart}
          onComplete={handleIntroComplete}
        />
      )}

      {portfolioReady && (
        <MainLayout>
          <AnimatePresence mode="wait">
            <Suspense fallback={<div className="min-h-screen w-full bg-background-default" />}>
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
                <Route path="/projects/synapse" element={<PageTransition><SynapsePage /></PageTransition>} />
                <Route path="/projects/youtube-reimagined" element={<PageTransition><YoutubeReimaginedPage /></PageTransition>} />
                <Route path="/projects/finance-dashboard" element={<PageTransition><FlowpayDashboardPage /></PageTransition>} />
                <Route path="/projects/careplus" element={<PageTransition><CareplusPage /></PageTransition>} />
                <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
                <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />

                {/* 404 */}
                <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
              </Routes>
            </Suspense>
          </AnimatePresence>
        </MainLayout>
      )}
    </>
  )
}

/**
 * App — Router & Provider shell.
 */
export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppRoutes />
        <Analytics />
      </BrowserRouter>
    </HelmetProvider>
  )
}

