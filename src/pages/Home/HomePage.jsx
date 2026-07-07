import { Helmet } from 'react-helmet-async'
import HeroSection     from '../../components/sections/Hero/HeroSection'
import ProjectsSection from '../../components/sections/Projects/ProjectsSection'
import { PERSONAL }    from '../../constants/data'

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
        <title>{PERSONAL.name} — Product Designer & UX Strategist</title>
        <meta
          name="description"
          content="Portfolio of Rohit Arote — a product designer who brings digital ideas to life with design and strategy."
        />
        <meta property="og:title"       content={`${PERSONAL.name} — Portfolio`} />
        <meta property="og:description" content="Bringing digital ideas to life with design and strategy." />
        <meta property="og:type"        content="website" />
        <meta name="twitter:card"       content="summary_large_image" />
        <meta name="twitter:title"      content={`${PERSONAL.name} — Portfolio`} />
        <link rel="canonical"           href="https://rohitarote.com" />
      </Helmet>

      <HeroSection />
      <ProjectsSection />
    </>
  )
}
