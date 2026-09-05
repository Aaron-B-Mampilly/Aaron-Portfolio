import { experience } from '../data/experience.js'
import { Section, SectionHeader } from './ui/Section.jsx'
import { SkillTag } from './ui/SkillTag.jsx'

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="Professional History"
        number="03."
        title="Work Experience"
        description="My professional training opportunities in corporate industries."
      />

      <div className="relative mx-auto max-w-[800px] pl-10 before:absolute before:top-0 before:bottom-0 before:left-2 before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-accent before:content-['']">
        {experience.map((job) => (
          <div key={`${job.company}-${job.period}`} className="relative mb-16 last:mb-0">
            <span className="absolute top-1 -left-10 z-[2] size-[18px] -translate-x-1/2 rounded-full border-[3px] border-accent bg-base shadow-[0_0_10px_rgba(0,229,160,0.25)]" />

            <div className="rounded-lg border border-edge bg-panel p-8 backdrop-blur-[10px] transition-colors duration-[250ms] hover:border-primary">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-[1.35rem] font-bold text-ink">{job.role}</h3>
                  <div className="mt-1 font-mono text-[0.9rem] text-accent">{job.company}</div>
                </div>
                <span className="rounded border border-white/5 bg-white/3 px-3 py-1 font-mono text-[0.85rem] text-ink-muted">
                  {job.period}
                </span>
              </div>

              <ul className="list-none">
                {job.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="relative mb-3 pl-6 text-ink-soft before:absolute before:top-0 before:left-0 before:font-mono before:font-bold before:text-primary before:content-['>']"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <SkillTag key={tag}>{tag}</SkillTag>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
