import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const LINKS = [
  { href: '#about', label: 'About us' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#book', label: 'Book now' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="nav"
      data-scrolled={scrolled}
    >
      <div className="nav-inner container">
        <a href="#top" className="nav-logo">LUMI</a>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="nav-mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        .nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 50;
          padding: 26px 0;
          transition: padding 0.5s ease, background 0.5s ease, box-shadow 0.5s ease;
        }
        .nav[data-scrolled="true"] {
          padding: 14px 0;
          background: rgba(247, 241, 230, 0.86);
          backdrop-filter: blur(14px);
          box-shadow: 0 1px 0 var(--line);
        }
        .nav-inner { display: flex; align-items: center; justify-content: space-between; }
        .nav-logo { font-family: var(--font-display); font-size: 22px; letter-spacing: 0.18em; }
        .nav-links {
          display: flex; gap: 36px; font-size: 12.5px;
          letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-soft);
        }
        .nav-links a { position: relative; padding-bottom: 4px; }
        .nav-links a::after {
          content: ''; position: absolute; left: 0; bottom: 0;
          width: 0; height: 1px; background: var(--ink);
          transition: width 0.35s ease;
        }
        .nav-links a:hover { color: var(--ink); }
        .nav-links a:hover::after { width: 100%; }
        .nav-toggle {
          display: none; flex-direction: column; gap: 5px;
          background: none; border: none; padding: 8px;
        }
        .nav-toggle span { width: 22px; height: 1px; background: var(--ink); }
        .nav-mobile { display: none; }
        @media (max-width: 860px) {
          .nav-links { display: none; }
          .nav-toggle { display: flex; }
          .nav-mobile {
            display: flex; flex-direction: column; gap: 20px;
            padding: 24px var(--gutter) 32px; background: var(--cream);
            font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em;
            border-top: 1px solid var(--line);
          }
        }
      `}</style>
    </motion.header>
  )
}