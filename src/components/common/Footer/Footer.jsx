import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  RiMailLine,
  RiLinkedinBoxLine,
  RiWhatsappLine,
  RiFilePdfLine,
  RiTwitterXLine,
} from 'react-icons/ri'
import { FOOTER_LINKS, PERSONAL } from '../../../constants/data'

const CONNECT_ICONS = {
  Email: RiMailLine,
  Linkedin: RiLinkedinBoxLine,
  Twitter: RiTwitterXLine,
  WhatsApp: RiWhatsappLine,
  Resume: RiFilePdfLine,
  Contact: RiMailLine,
}

function FooterLink({ link, withIcon = false }) {
  const isExternal =
    link.href.startsWith('http') ||
    link.href.startsWith('mailto') ||
    link.href.endsWith('.pdf')

  const Icon = withIcon ? CONNECT_ICONS[link.label] : null

  const inner = (
    <span className="inline-flex items-center gap-2">
      {Icon && <Icon size={13} className="shrink-0 opacity-50 group-hover:opacity-100 transition-opacity" />}
      {link.label}
    </span>
  )

  const cls =
    'group text-[13px] text-content-primary/75 hover:text-content-primary transition-colors duration-200'

  return isExternal ? (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cls}
    >
      {inner}
    </a>
  ) : (
    <Link to={link.href} className={cls}>
      {inner}
    </Link>
  )
}

function FooterColumn({ title, links, withIcons = false }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-content-primary">
        {title}
      </p>
      <ul className="flex flex-col gap-3 list-none">
        {links.map((link) => (
          <li key={link.label}>
            <FooterLink link={link} withIcon={withIcons} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="relative border-t border-background-border bg-background-default"
    >
      {/* Purple glow on the border */}
      <div
        aria-hidden="true"
        className="absolute top-[-1px] left-1/2 -translate-x-1/2 w-[40%] h-px bg-gradient-to-r from-transparent via-accent-primary/50 to-transparent"
      />

      <div className="container py-16">
        {/* ── Main grid: brand left | links right ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12 md:gap-8"
        >
          {/* Brand column */}
          <div className="flex flex-col gap-4 md:pr-8">
            <Link to="/" aria-label="Go to homepage">
              <img
                src="/s.jpg"
                alt={`${PERSONAL.name} Logo`}
                width={36}
                height={36}
                className="w-9 h-9 object-contain rounded-lg"
              />
            </Link>
            <p className="text-[13px] text-content-primary/80 leading-relaxed max-w-[220px]">
              {PERSONAL.headline}
            </p>
            <p className="text-[11px] text-content-primary/60 mt-auto">
              &copy; {new Date().getFullYear()} {PERSONAL.name}
            </p>
          </div>

          {/* Link columns */}
          <FooterColumn title="Pages" links={FOOTER_LINKS.pages} />
          <FooterColumn title="Projects" links={FOOTER_LINKS.projects} />
          <FooterColumn title="Let's Connect" links={FOOTER_LINKS.connect} withIcons />
        </motion.div>

        {/* ── Bottom bar ── */}
        <div className="mt-12 pt-6 border-t border-background-border flex flex-wrap justify-between items-center gap-2">
          <p className="text-[11px] text-content-primary/60">
            All rights reserved.
          </p>
          <p className="text-[11px] text-content-primary/60">
            Built in Figma, coded by hand.
          </p>
        </div>
      </div>
    </footer>
  )
}
