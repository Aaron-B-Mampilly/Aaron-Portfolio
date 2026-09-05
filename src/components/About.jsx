import { Section, SectionHeader } from './ui/Section.jsx'
import { TerminalWindow } from './ui/TerminalWindow.jsx'

const profileTable = `+-------------------+---------------------------------------------------+
| Attribute         | Value                                             |
+-------------------+---------------------------------------------------+
| Name              | Aaron B Mampilly                                  |
| Focus             | GenAI & LLMs, ML Engineering, Computer Vision      |
| Location          | Kochi, Kerala, India                              |
| Current State     | Final-Year B.Tech Student (Graduating 2027)       |
| Contact           | aaronbmampilly@gmail.com | +91-99612-88421        |
+-------------------+---------------------------------------------------+`

function Command({ children }) {
  return (
    <p>
      <span className="mr-2 text-accent">$</span>
      <span className="font-medium text-ink">{children}</span>
    </p>
  )
}

export default function About() {
  return (
    <Section id="about">
      <SectionHeader
        eyebrow="Biography"
        number="01."
        title="Who_Am_I?"
        description="A brief introduction to my professional background and focal interest."
      />

      <TerminalWindow title="aaron@portfolio: ~/about_me" className="mx-auto max-w-[900px]">
        <div className="overflow-x-auto p-6 font-mono text-sm text-ink-soft">
          <Command>cat summary.txt</Command>
          <div className="mt-2 mb-6 leading-relaxed">
            Final-year B.Tech student in Artificial Intelligence and Data Science with hands-on
            experience in software development, machine learning, cloud technologies, and backend
            development. Proficient in Python, SQL, and modern frameworks, with experience building
            scalable applications, REST APIs, and automation solutions through projects and
            internships. Passionate about solving real-world problems and developing reliable,
            high-quality software.
          </div>

          <Command>./details.sh</Command>
          <div className="mt-2 mb-6 leading-relaxed">
            <div className="text-accent [text-shadow:0_0_10px_rgba(0,229,160,0.25)]">
              # RUNNING PROFILE INTERPRETER...
            </div>
            <pre>{profileTable}</pre>
          </div>

          <Command>echo $MISSION</Command>
          <div className="mt-2 mb-6 leading-relaxed">
            &quot;Utilizing computer intelligence to design products that optimize complex processes
            and bring tangible value to end users.&quot;
          </div>

          <p>
            <span className="mr-2 text-accent">aaron@portfolio:~$</span>
            <span className="inline-block h-[14px] w-2 animate-blink bg-accent align-middle" />
          </p>
        </div>
      </TerminalWindow>
    </Section>
  )
}
