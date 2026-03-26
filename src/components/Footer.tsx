function Footer() {
  return (
    <footer className="border-t border-border px-4 py-8 md:px-6">
      <div className="section-shell flex flex-col gap-4 text-sm text-text-muted md:flex-row md:items-center md:justify-between">
        <p>&copy; 2026 Arya. Crafted with React and exact spacing.</p>
        <div className="flex items-center gap-5">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="transition-colors duration-200 hover:text-accent">
            GitHub
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="transition-colors duration-200 hover:text-accent">
            LinkedIn
          </a>
          <a href="https://x.com/" target="_blank" rel="noreferrer" className="transition-colors duration-200 hover:text-accent">
            X
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
