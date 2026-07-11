import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { AnimatePresence } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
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
import ProjectsPage from './pages/Projects/ProjectsPage'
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
          <Route path="/projects" element={<PageTransition><ProjectsPage /></PageTransition>} />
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
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppRoutes />
        <Analytics />
      </BrowserRouter>
    </HelmetProvider>
  )
}

