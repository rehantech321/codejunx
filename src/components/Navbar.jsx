import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Menu, X, Mail } from 'lucide-react'

const navLinks = [
  { label: 'HOME', path: '/' },
  { label: 'SERVICES', path: '/services' },
  { label: 'PORTFOLIO', path: '/portfolio' },
  { label: 'CONTACT', path: '/contact' },
]

export default function Navbar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-2xl border-b border-white/5">
      <div className="flex justify-between items-center px-6 py-5 max-w-7xl mx-auto">
        <Link to="/" className="text-xl font-bold tracking-[0.15em] text-primary uppercase flex items-center font-headline-lg">
          CODEJUNX
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-label-mono text-[11px] uppercase tracking-[0.15em] transition-colors relative pb-1 ${
                isActive(link.path) ? 'text-white' : 'text-on-surface-variant hover:text-white'
              } ${isActive(link.path) ? 'after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-primary' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <Link to="/contact" className="hidden md:inline-flex">
            <Mail className="text-primary hover:text-white transition-colors" size={20} />
          </Link>
          <Link
            to="/contact"
            className="hidden md:inline-flex bg-primary text-on-primary px-5 py-2 font-label-mono text-[11px] uppercase font-bold transition-all duration-300 hover:brightness-110 active:scale-95 rounded-sm"
          >
            HIRE US
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container border border-white/5"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/5 bg-surface/95 backdrop-blur">
          <div className="px-6 py-4 grid gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`py-2 font-label-mono text-[11px] uppercase tracking-[0.15em] ${
                  isActive(link.path) ? 'text-primary' : 'text-on-surface-variant hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center justify-center bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-on-primary px-5 py-2 font-label-mono text-xs uppercase font-bold transition-all rounded"
            >
              HIRE US
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
