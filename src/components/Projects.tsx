import useIntersectionObserver from '../hooks/useIntersectionObserver'

interface ProjectItem {
  category: string
  title: string
  description: string
  tech: string[]
  github: string
  demo: string
}

const projects: ProjectItem[] = [
  {
    category: 'SaaS Platform',
    title: 'Pulseboard Analytics',
    description: 'An executive dashboard with dense data hierarchy, responsive charts, and alert-driven workflows.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Recharts'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    category: 'Editorial Commerce',
    title: 'Maison Atelier',
    description: 'A high-contrast launch site for a fashion label blending storytelling, commerce entry points, and motion.',
    tech: ['Vite', 'React', 'CSS Motion', 'CMS'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    category: 'Creative Portfolio',
    title: 'Frame Narrative',
    description: 'Portfolio system for a visual studio with modular case studies, media-heavy layouts, and theme variants.',
    tech: ['Next.js', 'MDX', 'Motion Design', 'Vercel'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    category: 'Startup Marketing',
    title: 'Axis Launch Kit',
    description: 'Conversion-focused landing page system with A/B-ready blocks, reusable CTA modules, and fast iteration.',
    tech: ['React', 'Airtable', 'Tailwind', 'Figma'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    category: 'Internal Tooling',
    title: 'Ops Command Center',
    description: 'A control panel for operations teams with keyboard-first interactions and status visualization.',
    tech: ['TypeScript', 'React', 'Charts', 'Design Tokens'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    category: 'Company Profile',
    title: 'Clinic Premium',
    description: 'A premium profile site with clear service hierarchy, trust cues, and sharp responsive spacing.',
    tech: ['UI', 'Responsive', 'Branding'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
]

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.31 6.84 9.66.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.11 2.92.85.09-.67.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.09 0-1.13.39-2.05 1.03-2.77-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.06A9.32 9.32 0 0 1 12 6.93c.85 0 1.71.12 2.51.35 1.91-1.34 2.75-1.06 2.75-1.06.55 1.4.2 2.44.1 2.7.64.72 1.03 1.64 1.03 2.77 0 3.96-2.34 4.83-4.57 5.08.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.18.58.69.49A10.25 10.25 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M14 5h5v5" />
      <path d="M10 14 19 5" />
      <path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" />
    </svg>
  )
}

function Projects() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>()

  return (
    <section id="projects" ref={ref}>
      <div className={`section-shell reveal ${isVisible ? 'is-visible' : ''}`}>
        <span className="eyebrow">Selected Work</span>
        <h2 className="section-title mt-4">Projects</h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex min-h-[320px] flex-col rounded-2xl border border-border bg-bg-card p-6 transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_20px_40px_rgba(0,255,178,0.08)]"
            >
              <span className="mb-4 w-fit rounded-full bg-accent-dim px-3 py-1 text-xs tracking-[0.22em] text-accent uppercase">
                {project.category}
              </span>
              <h3 className="mb-3 font-display text-xl font-bold leading-tight text-text-primary">{project.title}</h3>
              <p className="mb-4 line-clamp-3 flex-grow text-sm leading-relaxed text-text-muted">{project.description}</p>
              <div className="mb-6 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-border bg-bg-secondary px-2 py-1 text-xs text-text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex gap-4 border-t border-border pt-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors duration-200 hover:text-accent"
                >
                  <GitHubIcon />
                  GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors duration-200 hover:text-accent"
                >
                  <LinkIcon />
                  Live Demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
