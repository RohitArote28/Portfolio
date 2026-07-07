import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AnimatePresence } from 'framer-motion'
import MainLayout from './layouts/MainLayout'
import PageTransition from './components/ui/PageTransition/PageTransition'

// Lazy-loaded page components
const HomePage = lazy(() => import('./pages/Home/HomePage'))
const SynapsePage = lazy(() => import('./pages/CaseStudy/SynapsePage'))
const YoutubeReimaginedPage = lazy(() => import('./pages/CaseStudy/YoutubeReimaginedPage'))
const FlowpayDashboardPage = lazy(() => import('./pages/CaseStudy/FlowpayDashboardPage'))
const CareplusPage = lazy(() => import('./pages/CaseStudy/CareplusPage'))
const AboutPage = lazy(() => import('./pages/About/AboutPage'))
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'))
const MissingResumePage = lazy(() => import('./pages/MissingResumePage'))

/**
 * Premium, minimal spinner matching the dark color palette
 */
function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] w-full bg-[#050505]">
      <div className="relative w-10 h-10">
        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-full border-2 border-[#8b5cf6]/30 animate-ping duration-1000" />
        {/* Spinner ring */}
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#8b5cf6] animate-spin" style={{ animationDuration: '0.6s' }} />
      </div>
    </div>
  )
}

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
          <Route path="/" element={<PageTransition><Suspense fallback={<LoadingFallback />}><HomePage /></Suspense></PageTransition>} />
          <Route path="/projects/synapse" element={<PageTransition><Suspense fallback={<LoadingFallback />}><SynapsePage /></Suspense></PageTransition>} />
          <Route path="/projects/youtube-reimagined" element={<PageTransition><Suspense fallback={<LoadingFallback />}><YoutubeReimaginedPage /></Suspense></PageTransition>} />
          <Route path="/projects/finance-dashboard" element={<PageTransition><Suspense fallback={<LoadingFallback />}><FlowpayDashboardPage /></Suspense></PageTransition>} />
          <Route path="/projects/careplus" element={<PageTransition><Suspense fallback={<LoadingFallback />}><CareplusPage /></Suspense></PageTransition>} />
          <Route path="/about" element={<PageTransition><Suspense fallback={<LoadingFallback />}><AboutPage /></Suspense></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Suspense fallback={<LoadingFallback />}><ContactPage /></Suspense></PageTransition>} />

          {/* Resume Placeholder Route */}
          <Route path="/Rohit_UIUX_Designer_Resume.pdf" element={<PageTransition><Suspense fallback={<LoadingFallback />}><MissingResumePage /></Suspense></PageTransition>} />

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
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  )
}

