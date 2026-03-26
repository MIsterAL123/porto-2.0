import useIntersectionObserver from '../hooks/useIntersectionObserver'

interface ExperienceItem {
  company: string
  role: string
  date: string
  bullets: string[]
}

const experiences: ExperienceItem[] = [
  {
    company: 'Northstar Studio',
    role: 'Senior Frontend Developer',
    date: '2024 - Present',
    bullets: [
      'Led the frontend rebuild of a SaaS dashboard with a design-token-driven component system.',
      'Improved perceived performance through route-level code splitting and animation simplification.',
      'Partnered with product and design to turn concept visuals into production-grade interfaces.',
    ],
  },
  {
    company: 'Canvas Collective',
    role: 'UI Engineer',
    date: '2022 - 2024',
    bullets: [
      'Built editorial landing pages and campaign microsites for luxury and lifestyle clients.',
      'Created reusable content blocks that cut delivery time across marketing launches.',
      'Maintained accessibility targets and responsive behavior across high-traffic launches.',
    ],
  },
  {
    company: 'Freelance',
    role: 'Frontend Designer Developer',
    date: '2021 - 2022',
    bullets: [
      'Delivered custom portfolio and business sites from information architecture to deployment.',
      'Defined visual systems and prototyped high-fidelity interactions directly in the browser.',
      'Helped clients refine positioning, content structure, and CTA clarity before launch.',
    ],
  },
]

function Experience() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>()

  return (
    <section id="experience" ref={ref}>
      <div className={`section-shell reveal ${isVisible ? 'is-visible' : ''}`}>
        <span className="eyebrow">Track Record</span>
        <h2 className="section-title mt-4">Experience</h2>

        <div className="relative py-4">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-border md:left-1/2" />
          {experiences.map((item, index) => {
            const isRight = index % 2 === 1

            return (
              <article key={`${item.company}-${item.role}`} className="relative mb-16">
                <span className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full bg-accent ring-4 ring-accent-dim md:left-1/2" />
                <div
                  className={`ml-8 w-full rounded-2xl border border-border bg-bg-card p-6 md:max-w-[480px] ${
                    isRight ? 'md:ml-auto md:mr-0' : 'md:mr-auto'
                  }`}
                >
                  <p className="font-display text-[1.125rem] font-bold text-text-primary">{item.company}</p>
                  <p className="mb-2 text-[0.875rem] text-accent">{item.role}</p>
                  <p className="mb-4 text-[0.75rem] text-text-muted">{item.date}</p>
                  <ul className="mt-4 space-y-2">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="relative pl-4 text-base leading-[1.6] text-text-muted">
                        <span className="absolute left-0 top-[0.7rem] h-1.5 w-1.5 rounded-full bg-accent" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience
