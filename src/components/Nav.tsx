import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#benchmarks', label: 'Benchmarks' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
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
        </div>
      </div>
    </header>
  )
}
