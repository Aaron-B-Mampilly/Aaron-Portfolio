import { certifications } from '../data/certifications.js'
import { Section, SectionHeader } from './ui/Section.jsx'

export default function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeader
        eyebrow="Accreditation"
        number="05."
        title="Certifications"
        description="Industry credentials verifying my knowledge in CS fundamentals and Azure Cloud AI."
      />

      <div className="mx-auto max-w-[900px]">
        {certifications.map((cert) => (
          <div
            key={cert.title}
            className="mb-4 flex flex-col items-start gap-4 rounded-lg border border-edge bg-panel p-6 transition-all duration-[250ms] hover:scale-[1.01] hover:border-primary hover:bg-primary/5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-5"
          >
            <div className="flex items-center gap-6">
              <div className="flex size-[42px] shrink-0 items-center justify-center rounded-lg border border-primary bg-primary/10 font-mono font-bold text-primary">
                {cert.badge}
              </div>
              <div>
                <h4 className="font-display text-[1.1rem] font-bold text-ink">{cert.title}</h4>
                <p className="mt-0.5 font-mono text-[0.8rem] text-accent">{cert.authority}</p>
              </div>
            </div>
            <span className="rounded border border-white/8 px-3 py-1 font-mono text-[0.8rem] whitespace-nowrap text-ink-muted">
              Credential Verified
            </span>
          </div>
        ))}
      </div>
    </Section>
  )
}
