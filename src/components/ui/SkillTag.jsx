import { skillMarks } from '../../data/skillIcons.js'

export function SkillTag({ children }) {
  const mark = skillMarks[children]
  const Icon = mark?.Icon

  return (
    <span className="inline-flex items-center gap-2 rounded border border-edge bg-primary/6 px-3 py-1.5 font-mono text-[0.78rem] text-ink-soft transition-all duration-[250ms] hover:border-primary hover:bg-primary/15 hover:text-ink">
      {Icon && <Icon className="size-3.5 shrink-0" style={{ color: mark.color }} />}
      {children}
    </span>
  )
}
