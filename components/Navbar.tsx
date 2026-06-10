'use client'

import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

const navLinks = [
  { href: '#', label: 'Home', active: true },
  { href: '#about', label: 'The Coach' },
  { href: '#packages', label: 'Packages' },
  { href: '#results', label: 'Results' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }

  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.style.overflow = next ? 'hidden' : ''
  }

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <a href="#" className="brand">
            <span className="b-main">Grooms Get Ready</span>
            <span className="b-sub">Personal Training</span>
          </a>
          <div className="nav-links">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className={l.active ? 'active' : undefined}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="nav-cta">
            <a href="#enquire" className="btn btn-gold">
              Enquire <span className="arr">&rarr;</span>
            </a>
            <button className="nav-toggle" aria-label="Menu" onClick={toggleMenu}>
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.3 }}
              />
              <motion.span
                animate={menuOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
                transition={{ duration: reduced ? 0 : 0.2 }}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.3 }}
              />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
          >
            {navLinks.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                onClick={closeMenu}
                initial={{ opacity: 0, y: reduced ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="#enquire"
              onClick={closeMenu}
              initial={{ opacity: 0, y: reduced ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : navLinks.length * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              Enquire
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
