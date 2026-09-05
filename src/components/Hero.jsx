import { useTypewriter } from '../hooks/useTypewriter.js'
import { Button } from './ui/Button.jsx'
import { Eyebrow } from './ui/Section.jsx'

const roles = [
  'AI & Data Science Student',
  'Machine Learning Intern',
  'Full-Stack Dev Explorer',
  'Python Developer',
]

const nodeArt = `   [ML ENGINE] ──── (RAG pipeline)
       │                 │
       ▼                 ▼
[TensorFlow] ──► (Feature Eng)
       │                 │
       ▼                 ▼
 [ChromaDB]  ◄── [Ollama Local]
       │                 │
       └───► [FastAPI] ◄─┘
            │
            ▼
        [React UI]`

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-8 px-5 text-center sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:text-left">
        <div>
          <Eyebrow className="justify-center lg:justify-start">Initialize system</Eyebrow>

          <h1 className="mb-4 font-display text-[2.5rem] leading-[1.1] font-bold tracking-tight sm:text-[3.8rem]">
            Hello, I&apos;m <br />
            <span className="bg-gradient-to-br from-accent to-primary bg-clip-text text-transparent">
              Aaron B Mampilly
            </span>
          </h1>

          <div className="mb-6 flex h-[1.8rem] items-center justify-center font-mono text-[1.2rem] text-accent lg:justify-start">
            <span>{typed}</span>
            <span className="ml-[5px] inline-block h-[18px] w-2 animate-blink bg-accent" />
          </div>

          <p className="mx-auto mb-8 max-w-[580px] text-[1.1rem] text-ink-muted lg:mx-0">
            Final-year B.Tech Student in Artificial Intelligence and Data Science. I bridge the gap
            between heavy-duty engineering and smart, data-driven reasoning. Let&apos;s build
            something neural.
          </p>

          <div className="flex justify-center gap-5 lg:justify-start">
            <Button href="#projects">Browse Projects</Button>
            <Button href="#contact" variant="secondary">
              Get In Touch
            </Button>
          </div>
        </div>

        <div className="hidden justify-center lg:flex">
          <pre className="animate-float font-mono text-[0.72rem] leading-[1.25] text-primary opacity-85 select-none">
            {nodeArt}
          </pre>
        </div>
      </div>
    </section>
  )
}
