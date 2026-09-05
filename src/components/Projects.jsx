import { projects } from '../data/projects.js'
import { Section, SectionHeader } from './ui/Section.jsx'

const agentNodes = [
  { label: 'User', className: 'border-primary text-primary' },
  { label: 'Coord', className: 'border-accent text-accent' },
  { label: 'Agent', className: 'border-highlight text-highlight' },
  { label: 'DB', className: 'border-accent text-accent' },
]

function AgentFlowVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-around">
      <span className="absolute z-[1] h-0.5 w-4/5 animate-flow bg-gradient-to-r from-accent to-primary shadow-[0_0_8px_rgba(0,229,160,0.25)]" />
      {agentNodes.map((node) => (
        <div
          key={node.label}
          className={`z-[2] flex size-[38px] items-center justify-center rounded-full border-2 bg-panel text-center font-mono text-[0.65rem] break-all shadow-[0_0_10px_rgba(0,229,160,0.25)] ${node.className}`}
        >
          {node.label}
        </div>
      ))}
    </div>
  )
}

function ForecastVisual() {
  return (
    <svg viewBox="0 0 300 120" className="h-4/5 w-[90%] pb-5" role="img" aria-label="Forecast trend line">
      <path
        d="M 10 90 L 60 70 L 110 80 L 160 40 L 210 50 L 260 20"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="260" cy="20" r="4" fill="var(--color-highlight)" />
      <text x="210" y="15" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9">
        Forecast
      </text>
    </svg>
  )
}

const visuals = {
  agents: AgentFlowVisual,
  forecast: ForecastVisual,
}

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Code Base"
        number="04."
        title="Featured Projects"
        description="A selection of my primary software engineering and AI projects."
      />

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-[repeat(auto-fit,minmax(380px,1fr))]">
        {projects.map((project) => {
          const Visual = visuals[project.visual]

          return (
            <div
              key={project.title}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-edge bg-panel transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-edge-accent hover:shadow-[0_15px_35px_rgba(0,229,160,0.05)]"
            >
              <div className="flex h-[180px] items-center justify-center overflow-hidden border-b border-edge bg-[radial-gradient(circle_at_center,rgb(20,24,38)_0%,var(--color-base)_100%)] px-3">
                <Visual />
              </div>

              <div className="flex grow flex-col p-8">
                <span className="mb-3 font-mono text-[0.8rem] text-primary">{project.tech}</span>
                <h3 className="mb-4 font-display text-[1.45rem] font-bold text-ink">{project.title}</h3>
                <p className="mb-6 grow text-[0.95rem] text-ink-muted">{project.description}</p>

                <ul className="mb-6 list-none">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="relative mb-2 pl-5 text-[0.88rem] text-ink-soft before:absolute before:left-0 before:text-accent before:content-['▫']"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-4">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded border border-accent/15 bg-accent/2 px-4 py-1.5 font-mono text-[0.8rem] font-medium text-accent transition-all duration-[250ms] hover:border-accent hover:bg-accent/8 hover:shadow-[0_0_10px_rgba(0,229,160,0.25)]"
                  >
                    <span>Code repository</span> ➔
                  </a>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
