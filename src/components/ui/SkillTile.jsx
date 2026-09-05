import { fallbackMonogram, skillMarks } from '../../data/skillIcons.js'

export function SkillTile({ name }) {
  const mark = skillMarks[name]
  const color = mark?.color ?? 'var(--color-primary)'
  const Icon = mark?.Icon

  return (
    <div className="group flex w-full flex-col items-center gap-2 text-center">
      <div
        className="flex size-14 items-center justify-center rounded-2xl border border-edge bg-gradient-to-br from-white/6 to-transparent shadow-[0_6px_16px_rgba(0,0,0,0.45)] transition-all duration-[250ms] ease-bounce group-hover:-translate-y-1 group-hover:border-edge-accent group-hover:shadow-[0_10px_24px_color-mix(in_srgb,var(--tile-glow)_35%,transparent)]"
        style={{ '--tile-glow': color }}
      >
        {Icon ? (
          <Icon className="size-8" style={{ color }} />
        ) : (
          <span className="font-mono text-[0.85rem] font-bold" style={{ color }}>
            {mark?.text ?? fallbackMonogram(name)}
          </span>
        )}
      </div>
      <span className="font-mono text-[0.68rem] leading-tight text-ink-muted transition-colors duration-[250ms] group-hover:text-ink">
        {name}
      </span>
    </div>
  )
}
