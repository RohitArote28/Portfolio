// Project data -- single source of truth for all project cards

export const PROJECTS = [
  {
    id: 'synapse',
    slug: 'synapse',
    title: 'SYNAPSE',
    description:
      'A mood-first music experience that makes discovering, sharing, and enjoying music feel more personal through AI-powered recommendations and collaborative listening.',
    tags: ['50+ Screens', 'AI Personalization', 'UX Research'],
    video: '/videos/homepage/synapse.mp4',
    image: '/synapse-splash.webp',
    align: 'right', // text block is on the right, preview on the left
    caseStudy: '/projects/synapse',
  },
  {
    id: 'youtube',
    slug: 'youtube-reimagined',
    title: 'Youtube Reimagined',
    description:
      'Redesigned the YouTube experience by improving comment discovery, moderation, and community engagement through AI-assisted features.',
    tags: ['90% Task Success', '29% Faster'],
    video: '/videos/homepage/youtube.mp4',
    image: '/youtube-final-ui-mock.webp',
    align: 'left', // text block is on the left, preview on the right
    caseStudy: '/projects/youtube-reimagined',
  },
  {
    id: 'finance',
    slug: 'finance-dashboard',
    title: 'Flowpay Dashboard',
    description:
      'Designed a finance dashboard that transforms complex financial data into clear insights for budgeting, spending, and decision-making.',
    tags: ['Fintech UX', 'Data Visualization', 'Design System'],
    video: '/videos/homepage/flowpay.mp4',
    image: '/flowpay-final-ui.webp',
    align: 'right',
    caseStudy: '/projects/finance-dashboard',
  },
  {
    id: 'medical',
    slug: 'careplus',
    title: 'Careplus',
    description:
      'Designed a healthcare platform that helps patients quickly find doctors, book appointments, and access essential medical information.',
    tags: ['Accessibility', 'Responsive Design'],
    video: '/videos/homepage/careplus.mp4',
    image: '/careplus-final-ui.webp',
    align: 'left',
    caseStudy: '/projects/careplus',
  },
]

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const PERSONAL = {
  // ── YOUR PERSONAL DETAILS ──
  name: 'Rohit Arote',
  title: 'Product Designer',
  headline: 'Designing thoughtful UI/UX experiences that people love using.',
  subline: "I'm Rohit Arote, I design UI/UX experiences that improve usability through research, interaction design, and thoughtful visual systems.",
  tagline: 'Design driven by clarity, function, and precision.',

  // ── YOUR LINKS (PASTE YOUR URLs HERE) ──
  email: 'rohitarote28@gmail.com', // <-- PASTE YOUR EMAIL HERE
  linkedin: 'https://www.linkedin.com/in/rohit-arote-/', // <-- PASTE YOUR LINKEDIN URL HERE
  twitter: 'https://x.com/Rohit_Arote_',
  resumeUrl: '/Rohit_UIUX_Designer_Resume.pdf',
}

export const FOOTER_LINKS = {
  pages: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/#projects' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  projects: [
    { label: 'Synapse', href: '/projects/synapse' },
    { label: 'Reimagined Youtube', href: '/projects/youtube-reimagined' },
    { label: 'FlowPay (Dashboard)', href: '/projects/finance-dashboard' },
    { label: 'CarePlus', href: '/projects/careplus' },
  ],
  connect: [
    { label: 'Email', href: `mailto:${PERSONAL.email}` },
    { label: 'Linkedin', href: PERSONAL.linkedin },
    { label: 'Twitter', href: PERSONAL.twitter },
    { label: 'Contact', href: '/contact' },
    { label: 'Resume', href: PERSONAL.resumeUrl },
  ],
}

