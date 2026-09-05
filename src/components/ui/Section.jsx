import { useScrollReveal } from '../../hooks/useScrollReveal.js'

export function Section({ id, children }) {
  const { ref, revealed } = useScrollReveal()

  return (
    <section
      id={id}
      ref={ref}
      className={`relative py-20 transition-all duration-700 ease-out sm:py-32 ${
        revealed ? 'translate-y-0 opacity-100' : 'translate-y-9 opacity-0'
      }`}
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">{children}</div>
    </section>
  )
}

export function SectionHeader({ eyebrow, number, title, description }) {
  return (
    <div className="mb-16 max-w-[600px]">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mb-3 flex items-center gap-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-[2.25rem]">
        <span className="font-mono text-[1.2rem] font-normal text-accent">{number}</span>
        {title}
      </h2>
      <p className="text-[1.05rem] text-ink-muted">{description}</p>
    </div>
  )
}

export function Eyebrow({ children, className = '' }) {
  return (
    <div
      className={`mb-2 flex items-center gap-2 font-mono text-[0.8rem] tracking-[0.15em] text-accent uppercase ${className}`}
    >
      <span className="inline-block size-2 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
      {children}
    </div>
  )
}
