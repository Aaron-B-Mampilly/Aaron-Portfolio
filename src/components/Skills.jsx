import { skills } from '../data/skills.js'
import { Section, SectionHeader } from './ui/Section.jsx'
import { SkillTag } from './ui/SkillTag.jsx'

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
        {skills.map((group) => (
          <div
            key={group.title}
            className="rounded-lg border border-edge bg-panel p-7 transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-edge-accent hover:shadow-[0_10px_25px_rgba(0,229,160,0.05)]"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-md bg-accent/5 text-2xl text-accent">
                {group.icon}
              </div>
              <h3 className="font-display text-[1.15rem] font-bold text-ink">{group.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.tags.map((tag) => (
                <SkillTag key={tag}>{tag}</SkillTag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
