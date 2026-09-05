import { useEffect, useState } from 'react'

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-1.5 font-display text-2xl font-bold ${className}`}>
      <span className="text-primary">[</span>
      <span className="text-ink">aaron.m</span>
      <span className="text-primary">]</span>
      <span className="animate-pulse-glow text-accent">_</span>
    </div>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 z-[100] w-full border-b backdrop-blur-[12px] transition-all duration-300 ${
        scrolled
          ? 'border-accent/20 bg-[rgba(8,9,12,0.9)] py-2'
          : 'border-primary/12 bg-[rgba(10,12,16,0.7)]'
      }`}
    >
      <div className="mx-auto flex h-18 w-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a href="#hero">
          <Logo />
        </a>

        <button
          type="button"
          className="z-[101] flex cursor-pointer flex-col gap-[5px] lg:hidden"
          aria-label="Toggle Navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span
            className={`block h-0.5 w-[25px] bg-ink transition-all duration-[250ms] ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`}
          />
          <span
            className={`block h-0.5 w-[25px] bg-ink transition-all duration-[250ms] ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block h-0.5 w-[25px] bg-ink transition-all duration-[250ms] ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`}
          />
        </button>

        <nav>
          <ul
            className={`fixed top-18 flex h-[calc(100vh-4.5rem)] w-3/4 list-none flex-col justify-start gap-8 border-l border-edge bg-[rgba(10,12,16,0.98)] p-8 pt-16 backdrop-blur-[15px] transition-[right] duration-[400ms] ease-bounce lg:static lg:h-auto lg:w-auto lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none ${
              menuOpen ? 'right-0' : 'right-[-100%]'
            }`}
          >
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="relative py-1 text-[0.9rem] font-medium text-ink-muted transition-all duration-[250ms] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-accent after:transition-[width] after:duration-300 after:content-[''] hover:text-ink hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/assets/resume.pdf"
                download="Aaron_B_Mampilly_Resume.pdf"
                onClick={() => setMenuOpen(false)}
                className="rounded border border-accent bg-transparent px-4 py-2 font-mono text-[0.8rem] font-semibold text-accent transition-all duration-[250ms] hover:bg-accent/8 hover:shadow-[0_0_15px_rgba(0,229,160,0.2)]"
              >
                Resume.pdf
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
