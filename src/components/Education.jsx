import { useEffect, useRef, useState } from 'react'
import { educationQueries } from '../data/education.js'
import { Section, SectionHeader } from './ui/Section.jsx'
import { TerminalWindow } from './ui/TerminalWindow.jsx'

export default function Education() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [pending, setPending] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const runQuery = (index) => {
    clearTimeout(timerRef.current)
    setActiveIndex(index)
    setPending(true)
    timerRef.current = setTimeout(() => setPending(false), 400)
  }

  const active = educationQueries[activeIndex]

  const tabs = (
    <div className="flex gap-2 border-b border-edge bg-panel-head px-4 pt-2">
      {educationQueries.map((item, index) => (
        <button
          key={item.query}
          type="button"
          onClick={() => runQuery(index)}
          className={`cursor-pointer rounded-t border border-b-0 px-4 py-2 font-mono text-[0.78rem] transition-all duration-[250ms] ${
            index === activeIndex
              ? 'border-edge bg-base font-medium text-accent'
              : 'border-transparent text-ink-muted hover:bg-white/3 hover:text-ink'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  )

  return (
    <Section id="education">
      <SectionHeader
        eyebrow="Academic Foundation"
        number="06."
        title="Education Record"
        description="Database query interactive view showing B.Tech & schooling records."
      />

      <TerminalWindow
        title="psql: aaron_portfolio_db (replica)"
        tabs={tabs}
        className="mx-auto max-w-[900px]"
      >
        <pre className="min-h-[250px] overflow-x-auto bg-base-grid p-6 font-mono text-[0.85rem] text-ink-soft">
          {pending ? `Executing query \`${active.query}\` ...` : active.result}
        </pre>
      </TerminalWindow>
    </Section>
  )
}
