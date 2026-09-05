import { Logo } from './Header.jsx'

const socials = [
  { label: 'in', title: 'LinkedIn', href: 'https://linkedin.com/in/aaron-b-mampilly' },
  { label: 'git', title: 'GitHub', href: 'https://github.com/aaron-b-mampilly' },
  { label: 'K', title: 'Kaggle', href: 'https://www.kaggle.com/aaron-b-mampilly' },
]

export default function Footer() {
  return (
    <footer className="border-t border-edge bg-[rgba(5,6,8,0.95)] px-0 pt-16 pb-8 text-ink-muted">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-8">
          <div>
            <Logo className="mb-4" />
            <div className="max-w-[320px] text-[0.95rem]">
              Designing smart data structures and machine learning workflows to bridge code and
              calculation.
            </div>
          </div>

          <div className="flex gap-5">
            {socials.map((social) => (
              <a
                key={social.title}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                title={social.title}
                className="flex size-10 items-center justify-center rounded-full border border-edge bg-panel text-[1.1rem] text-ink-soft transition-all duration-[250ms] hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-[0_0_8px_rgba(0,229,160,0.25)]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 border-t border-white/4 pt-8 text-center font-mono text-[0.8rem]">
          <span>© {new Date().getFullYear()} Aaron B Mampilly. All rights reserved.</span>
          <span>systemStatus: ACTIVE | ping: 24ms</span>
        </div>
      </div>
    </footer>
  )
}
