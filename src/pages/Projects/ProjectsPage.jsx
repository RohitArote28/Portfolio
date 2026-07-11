import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import ProjectsSection from '../../components/sections/Projects/ProjectsSection'

export default function ProjectsPage() {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [])

    return (
        <div className="bg-[#080808] min-h-screen text-white pt-24 pb-12 relative overflow-hidden">
            <Helmet>
                <title>Projects | Rohit Arote | Product Designer Portfolio</title>
                <meta
                    name="description"
                    content="Explore the UI/UX and product design portfolio projects of Rohit Arote."
                />
            </Helmet>

            {/* Scattered Tech Grid Background */}
            <div
                className="absolute inset-0 pointer-events-none z-0"
                style={{
                    backgroundImage: `
            linear-gradient(to right, rgba(139, 92, 246, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(139, 92, 246, 0.15) 1px, transparent 1px)
          `,
                    backgroundSize: '100px 100px',
                    backgroundPosition: 'center top',
                    maskImage: `
            radial-gradient(ellipse at 50% 20%, black 0%, transparent 60%)
          `,
                    WebkitMaskImage: `
            radial-gradient(ellipse at 50% 20%, black 0%, transparent 60%)
          `
                }}
            />

            <div className="container max-w-[1000px] relative z-10 pt-10 pb-6 flex flex-col gap-2">
                <span className="text-[10px] md:text-[11px] font-bold tracking-[0.3em] text-[#8b5cf6] uppercase block">
                    Portfolio
                </span>
                <h1 className="text-[clamp(2.3rem,5vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-white mb-2">
                    Selected Projects
                </h1>
            </div>

            <div className="relative z-10">
                <ProjectsSection />
            </div>
        </div>
    )
}
