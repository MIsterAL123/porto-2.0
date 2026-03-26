import useIntersectionObserver from '../hooks/useIntersectionObserver'

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '20+', label: 'Projects' },
  { value: '5+', label: 'Clients' },
]

function About() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>()

  return (
    <section id="about" ref={ref}>
      <div className={`section-shell reveal ${isVisible ? 'is-visible' : ''}`}>
        <span className="eyebrow">Profile</span>
        <h2 className="section-title mt-4">About</h2>
        <div className="grid gap-16 lg:grid-cols-[minmax(200px,390px)_minmax(0,1fr)] lg:items-start">
          <div className="relative mx-auto flex h-[20rem] min-h-[200px] min-w-[200px] w-full max-w-[24rem] items-center justify-center rounded-[1.5rem] border border-border bg-bg-card p-6 shadow-[var(--shadow-glow)] sm:h-[23rem]">
            <div className="absolute inset-0 rounded-[1.5rem] p-[1px] [background:linear-gradient(135deg,rgba(0,255,178,0.85),rgba(240,237,230,0.06),rgba(0,255,178,0.2))]">
              <div className="h-full w-full rounded-[calc(1.5rem-1px)] bg-bg-card" />
            </div>
            <div className="relative z-10 flex h-full w-full items-center justify-center rounded-[1.2rem] border border-border bg-[radial-gradient(circle_at_top,rgba(0,255,178,0.18),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0))]">
              <span className="font-display text-7xl font-extrabold tracking-[-0.08em] text-text-primary sm:text-8xl">AR</span>
            </div>
          </div>

          <div className="p-8">
            <p className="text-base leading-[1.7] text-text-muted">
              I work at the intersection of interface design and frontend engineering. My process starts with mood,
              hierarchy, and rhythm, then ends in performant React code that still feels human.
            </p>
            <p className="mt-5 text-base leading-[1.7] text-text-muted">
              Over the last few years I&apos;ve helped startups, personal brands, and product teams shape web
              experiences that convert better and look sharper across every breakpoint.
            </p>

            <div className="mt-8 flex flex-wrap gap-6">
              {stats.map((stat) => (
                <article
                  key={stat.label}
                  className="min-w-[120px] rounded-xl border border-border bg-bg-card p-5 [border-left:4px_solid_var(--accent)]"
                >
                  <p className="font-display text-[2rem] font-extrabold text-accent">{stat.value}</p>
                  <p className="mt-2 text-[0.8rem] tracking-[0.1em] text-text-muted uppercase">{stat.label}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
