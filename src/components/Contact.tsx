import { useState, type FormEvent } from 'react'
import useIntersectionObserver from '../hooks/useIntersectionObserver'

interface FormState {
  name: string
  email: string
  message: string
}

const initialState: FormState = {
  name: '',
  email: '',
  message: '',
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l2.92-2.92a5 5 0 0 0-7.07-7.07L11.72 5" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-2.92 2.92a5 5 0 0 0 7.07 7.07L12.28 19" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.31 6.84 9.66.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.11 2.92.85.09-.67.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.09 0-1.13.39-2.05 1.03-2.77-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.06A9.32 9.32 0 0 1 12 6.93c.85 0 1.71.12 2.51.35 1.91-1.34 2.75-1.06 2.75-1.06.55 1.4.2 2.44.1 2.7.64.72 1.03 1.64 1.03 2.77 0 3.96-2.34 4.83-4.57 5.08.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.18.58.69.49A10.25 10.25 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-14 w-14" aria-hidden="true">
      <path d="m5 13 4 4L19 7" />
    </svg>
  )
}

function Contact() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>()
  const [formState, setFormState] = useState<FormState>(initialState)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitted(true)
    setFormState(initialState)
  }

  const contactItems = [
    { label: 'arya@example.com', icon: <MailIcon /> },
    { label: 'linkedin.com/in/arya', icon: <LinkIcon /> },
    { label: 'github.com/arya', icon: <GitHubIcon /> },
  ]

  return (
    <section id="contact" ref={ref} className="bg-bg-secondary">
      <div className={`section-shell reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] text-text-primary">
              Have a sharp idea that deserves a sharper interface?
            </h2>
            <p className="mt-6 max-w-[400px] text-base leading-[1.7] text-text-muted">
              I&apos;m open to freelance work, long-term collaboration, and design-forward product builds with clear
              goals, tight execution, and refined interface detail.
            </p>
            <div className="mt-10">
              {contactItems.map((item) => (
                <div key={item.label} className="mb-5 flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-card text-accent">
                    {item.icon}
                  </div>
                  <p className="text-[0.875rem] text-text-primary">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-bg-card p-8">
            {isSubmitted ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <div className="text-accent">
                  <CheckIcon />
                </div>
                <p className="mt-5 font-display text-3xl font-bold text-text-primary">Message sent!</p>
                <p className="mt-3 text-sm text-text-muted">Your inquiry has been staged successfully on the UI.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-6">
                  <label htmlFor="name" className="mb-2 block text-xs tracking-[0.22em] text-text-muted uppercase">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formState.name}
                    onChange={(event) => setFormState((current) => ({ ...current, name: event.target.value }))}
                    className="w-full rounded-xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text-primary outline-none transition-all duration-200 focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-dim)]"
                    required
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="email" className="mb-2 block text-xs tracking-[0.22em] text-text-muted uppercase">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formState.email}
                    onChange={(event) => setFormState((current) => ({ ...current, email: event.target.value }))}
                    className="w-full rounded-xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text-primary outline-none transition-all duration-200 focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-dim)]"
                    required
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="mb-2 block text-xs tracking-[0.22em] text-text-muted uppercase">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(event) => setFormState((current) => ({ ...current, message: event.target.value }))}
                    className="min-h-[140px] w-full resize-none rounded-xl border border-border bg-bg-secondary px-4 py-3 text-sm text-text-primary outline-none transition-all duration-200 focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-dim)]"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 w-full rounded-xl bg-accent py-4 font-display text-sm font-bold tracking-[0.22em] text-[#0a0a0a] uppercase transition-opacity hover:opacity-90"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
