import { useEffect, useState } from 'react'

const roles = ['Frontend Developer', 'UI/UX Enthusiast', 'React Specialist']

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const speed = isDeleting ? 55 : 95

    if (!isDeleting && displayText === currentRole) {
      const timeout = window.setTimeout(() => setIsDeleting(true), 1300)
      return () => window.clearTimeout(timeout)
    }

    if (isDeleting && displayText === '') {
      const timeout = window.setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((index) => (index + 1) % roles.length)
      }, 120)

      return () => window.clearTimeout(timeout)
    }

    const timeout = window.setTimeout(() => {
      setDisplayText((current) =>
        isDeleting ? currentRole.slice(0, current.length - 1) : currentRole.slice(0, current.length + 1),
      )
    }, speed)

    return () => window.clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <header
      id="home"
      className="grain-overlay relative flex min-h-screen items-center overflow-hidden px-6 pb-24 pt-32 lg:px-24"
    >
      <div className="section-shell grid gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(340px,0.9fr)] lg:items-center">
        <div className="max-w-3xl">
          <span className="eyebrow fade-up" style={{ animationDelay: '0ms' }}>
            Jakarta-based designer developer
          </span>
          <h1
            className="hero-title fade-up mt-6 max-w-4xl text-text-primary"
            style={{ animationDelay: '100ms' }}
          >
            Hi, I&apos;m Arya.
            <span className="mt-3 block text-text-muted">I build polished web products with sharp interaction detail.</span>
          </h1>
          <div
            className="fade-up mt-7 text-lg text-text-primary sm:text-xl"
            style={{ animationDelay: '200ms' }}
          >
            <span className="typewriter font-display text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
              {displayText}
            </span>
          </div>
          <p
            className="fade-up mt-7 max-w-2xl text-base leading-8 text-text-muted sm:text-lg"
            style={{ animationDelay: '300ms' }}
          >
            I craft responsive interfaces for ambitious brands, balancing visual restraint with moments of energy,
            motion, and precision. The goal is simple: make products feel expensive to use.
          </p>
          <div
            className="fade-up mt-10 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: '400ms' }}
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-4 text-sm font-medium tracking-[0.2em] text-black uppercase transition duration-200 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,255,178,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              View Projects
            </a>
            <a
              href="/Arya-Portfolio-CV.pdf"
              className="inline-flex items-center justify-center rounded-full border border-accent px-7 py-4 text-sm font-medium tracking-[0.2em] text-accent uppercase transition duration-200 hover:scale-[1.02] hover:bg-accent-dim focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              download
            >
              Download CV
            </a>
          </div>
        </div>

        <div
          className="fade-up relative mx-auto flex h-[24rem] w-full max-w-[30rem] items-center justify-center lg:h-[34rem]"
          style={{ animationDelay: '500ms' }}
        >
          <div className="absolute inset-0 rounded-full border border-white/8 bg-[radial-gradient(circle_at_center,rgba(0,255,178,0.13),rgba(0,0,0,0)_60%)] blur-md" />
          <div className="absolute h-[82%] w-[82%] rounded-full border border-accent/30" style={{ animation: 'rotate-slow 22s linear infinite' }} />
          <div className="absolute h-[62%] w-[62%] rounded-full border border-white/12" style={{ animation: 'rotate-slow 16s linear infinite reverse' }} />
          <svg
            viewBox="0 0 500 500"
            className="relative h-full w-full"
            aria-hidden="true"
            style={{ animation: 'float 8s ease-in-out infinite' }}
          >
            <circle cx="250" cy="250" r="198" fill="none" stroke="rgba(0,255,178,0.18)" strokeWidth="2" />
            <circle cx="250" cy="250" r="136" fill="none" stroke="rgba(240,237,230,0.16)" strokeWidth="1.5" />
            <circle cx="318" cy="170" r="56" fill="rgba(0,255,178,0.1)" />
            <circle cx="182" cy="320" r="72" fill="rgba(240,237,230,0.06)" />
            <path
              d="M112 238C165 140 287 110 372 162"
              fill="none"
              stroke="rgba(0,255,178,0.65)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M148 330C214 393 332 384 392 280"
              fill="none"
              stroke="rgba(240,237,230,0.42)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </header>
  )
}

export default Hero
