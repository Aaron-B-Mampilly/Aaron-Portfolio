import { useState } from 'react'
import { Button } from './ui/Button.jsx'
import { Section, SectionHeader } from './ui/Section.jsx'

const FORM_ENDPOINT = `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`

const channels = [
  {
    icon: '📧',
    label: 'Mail channel',
    value: 'aaronbmampilly@gmail.com',
    href: 'mailto:aaronbmampilly@gmail.com',
  },
  { icon: '📞', label: 'Phone channel', value: '+91 99612 88421', href: 'tel:+919961288421' },
  { icon: '📍', label: 'Geographic Origin', value: 'Kochi, Kerala, India' },
]

const emptyForm = { name: '', email: '', message: '' }

const fieldClasses =
  'rounded-md border border-edge bg-[rgba(8,9,12,0.8)] px-4 py-[0.85rem] font-body text-[0.95rem] text-ink transition-all duration-[250ms] focus:border-accent focus:shadow-[0_0_10px_rgba(0,229,160,0.15)] focus:outline-none'

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle')
  const [log, setLog] = useState([])

  const updateField = (field) => (event) => setForm({ ...form, [field]: event.target.value })

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('sending')
    setLog([
      `aaron@portfolio:~$ submit-form --name "${form.name}" --email "${form.email}"`,
      '[INFO] Validating packet headers...',
      '[INFO] Transmitting payload to aaronbmampilly@gmail.com ...',
    ])

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) throw new Error(`server responded ${response.status}`)

      setStatus('sent')
      setLog((lines) => [...lines, '[OK] Message delivered. Aaron will reply shortly.'])
      setForm(emptyForm)
    } catch (error) {
      setStatus('error')
      setLog((lines) => [
        ...lines,
        `[ERROR] Transmission failed: ${error.message}.`,
        '[HINT] Reach out directly at aaronbmampilly@gmail.com instead.',
      ])
    }
  }

  return (
    <Section id="contact">
      <SectionHeader
        eyebrow="Get in touch"
        number="07."
        title="Contact Packets"
        description="Reach out if you are interested in internship roles, collaborations, or technical questions."
      />

      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col gap-6">
          {channels.map((channel) => (
            <div
              key={channel.label}
              className="flex items-center gap-5 rounded-lg border border-edge bg-panel p-6"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-accent bg-accent/5 text-xl text-accent">
                {channel.icon}
              </div>
              <div>
                <div className="font-mono text-[0.78rem] text-ink-muted uppercase">
                  {channel.label}
                </div>
                <div className="text-base font-semibold text-ink">
                  {channel.href ? (
                    <a href={channel.href} className="transition-colors hover:text-accent">
                      {channel.value}
                    </a>
                  ) : (
                    channel.value
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-edge bg-panel p-10 backdrop-blur-[10px]">
          <form onSubmit={handleSubmit}>
            <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="form-name" className="font-mono text-[0.8rem] text-ink-soft">
                  Sender.name
                </label>
                <input
                  id="form-name"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={form.name}
                  onChange={updateField('name')}
                  className={fieldClasses}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="form-email" className="font-mono text-[0.8rem] text-ink-soft">
                  Sender.email
                </label>
                <input
                  id="form-email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={updateField('email')}
                  className={fieldClasses}
                />
              </div>
            </div>

            <div className="mb-6 flex flex-col gap-2">
              <label htmlFor="form-msg" className="font-mono text-[0.8rem] text-ink-soft">
                Payload.message
              </label>
              <textarea
                id="form-msg"
                required
                placeholder="Describe details here..."
                value={form.message}
                onChange={updateField('message')}
                className={`min-h-[120px] resize-y ${fieldClasses}`}
              />
            </div>

            <Button type="submit" disabled={status === 'sending'} className="w-full disabled:opacity-70">
              {status === 'sending' ? 'Transmitting...' : 'Send Connection Packet'}
            </Button>
          </form>

          {log.length > 0 && (
            <div className="mt-6 max-h-[120px] overflow-y-auto rounded border border-white/5 bg-base p-4 font-mono text-[0.78rem] text-ink-muted">
              {log.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
