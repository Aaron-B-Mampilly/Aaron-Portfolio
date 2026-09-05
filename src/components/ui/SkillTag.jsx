export function SkillTag({ children }) {
  return (
    <span className="rounded border border-edge bg-primary/6 px-3 py-1.5 font-mono text-[0.78rem] text-ink-soft transition-all duration-[250ms] hover:border-primary hover:bg-primary/15 hover:text-ink">
      {children}
    </span>
  )
}
