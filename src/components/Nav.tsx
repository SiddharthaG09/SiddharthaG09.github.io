import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#benchmarks', label: 'Benchmarks' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#life', label: 'Life' },
  { href: '#contact', label: 'Contact' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open
          ? 'border-b border-ink/5 bg-bg/70 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1560px] items-center justify-between px-6">
        <a href="#top" className="font-mono text-sm tracking-tight text-ink transition-colors hover:text-copper">
          s.guntupalli<span className="text-copper">_</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] text-ink/60 transition-colors duration-300 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hidden text-[13px] text-ink/60 transition-colors duration-300 hover:text-ink sm:block"
          >
            GitHub ↗
          </a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-1.5 !text-[13px]">
            Resume
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink/70 transition-colors duration-300 hover:text-ink md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-ink/5 bg-bg/95 px-6 py-6 backdrop-blur-md md:hidden"
        >
          <ul className="space-y-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-[17px] text-ink/80 transition-colors duration-300 hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="block font-mono text-[13px] text-ink/60 transition-colors duration-300 hover:text-ink"
              >
                GitHub ↗
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
