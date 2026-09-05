import { skills } from '../data/skills.js'
import { Section, SectionHeader } from './ui/Section.jsx'
import { SkillTile } from './ui/SkillTile.jsx'

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Capabilities"
        number="02."
        title="Technical Stack"
        description="Programming languages, frameworks, and datasets technologies I build with."
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
        {skills.map((group, index) => (
          <div
            key={group.title}
            className="rounded-lg border border-edge bg-panel p-7 transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-edge-accent hover:shadow-[0_10px_25px_rgba(0,229,160,0.05)]"
          >
            <div className="mb-6">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-edge bg-gradient-to-br from-primary/20 to-accent/5 text-xl shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
                  {group.icon}
                </div>
                <div>
                  <div className="font-mono text-[0.65rem] tracking-[0.2em] text-accent uppercase">
                    {String(index + 1).padStart(2, '0')} — {group.tags.length} tools
                  </div>
                  <h3 className="font-display text-[1.2rem] leading-tight font-bold tracking-tight text-ink">
                    {group.title}
                  </h3>
                </div>
              </div>
              <div className="mt-4 h-px w-full bg-gradient-to-r from-primary/60 via-edge to-transparent" />
            </div>

            <div className="grid grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-x-3 gap-y-5">
              {group.tags.map((tag) => (
                <SkillTile key={tag} name={tag} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
