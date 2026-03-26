import useIntersectionObserver from '../hooks/useIntersectionObserver'

interface SkillCategory {
  title: string
  items: string[]
}

const categories: SkillCategory[] = [
  { title: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Interaction Systems'] },
  { title: 'Tools & DevOps', items: ['Vite', 'Git & GitHub', 'Playwright', 'CI/CD', 'Lighthouse'] },
  { title: 'Design', items: ['Figma', 'UX Systems', 'Motion Design', 'Design Tokens', 'Wireframing'] },
]

function Skills() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>()

  return (
    <section id="skills" ref={ref}>
      <div className={`section-shell reveal ${isVisible ? 'is-visible' : ''}`}>
        <span className="eyebrow">Capabilities</span>
        <h2 className="section-title mt-4">Skills</h2>
        <div className="grid gap-10 lg:grid-cols-3">
          {categories.map((category) => (
            <article key={category.title} className="mb-10 rounded-2xl border border-border bg-bg-card p-6">
              <p className="mb-4 text-[0.75rem] tracking-[0.15em] text-text-muted uppercase">{category.title}</p>
              <div className="flex flex-wrap gap-3">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-bg-card px-4 py-2 text-sm text-text-primary transition-all duration-200 hover:border-accent hover:shadow-[0_0_12px_var(--accent-dim)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
