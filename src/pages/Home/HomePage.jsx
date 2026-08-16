import React, { Suspense } from 'react'
import { Helmet } from 'react-helmet-async'
import HeroSection from '../../components/sections/Hero/HeroSection'

const ProjectsSection = React.lazy(() => import('../../components/sections/Projects/ProjectsSection'))
const ScrubTextSection = React.lazy(() => import('../../components/sections/ScrubText/ScrubTextSection'))

/**
 * HomePage
 * ────────
 * Root page — renders Hero + Projects.
 * SEO meta tags via react-helmet-async.
 */
export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Rohit Arote | UI/UX & Product Designer Portfolio</title>
        <meta
          name="description"
          content="Explore the portfolio of Rohit Arote, a UI/UX and Product Designer creating intuitive digital experiences, interaction design, case studies, and modern web interfaces."
        />
        <meta name="robots" content="index, follow" />
        {/* Removed below-the-fold preload to maximize mobile LCP */}
        <meta property="og:title" content="Rohit Arote | UI/UX & Product Designer Portfolio" />
        <meta property="og:description" content="Explore the portfolio of Rohit Arote, a UI/UX and Product Designer creating intuitive digital experiences, interaction design, case studies, and modern web interfaces." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://rohitarote.in/og-image.jpg" />
        <meta property="og:image:secure_url" content="https://rohitarote.in/og-image.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Rohit Arote | UI/UX Designer" />
        <meta name="twitter:description" content="Premium UI/UX Portfolio" />
        <meta name="twitter:image" content="https://rohitarote.in/og-image.jpg" />
        <link rel="canonical" href="https://rohitarote.in/" />
      </Helmet>

      <HeroSection />
      <Suspense fallback={null}>
        <ScrubTextSection />
        <ProjectsSection />
      </Suspense>
    </>
  )
}
