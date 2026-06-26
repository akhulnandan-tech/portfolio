import portfolio from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {portfolio.projects.map((project) => (
            <div key={project.title} className="project-card card">
              <div className="project-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="url(#projectGrad)" opacity="0.2" />
                  <path d="M16 30V18l8 6-8 6zm16-12v12l-8-6 8-6z" fill="url(#projectGrad)" />
                  <defs>
                    <linearGradient id="projectGrad" x1="0" y1="0" x2="48" y2="48">
                      <stop stopColor="#6366f1" />
                      <stop offset="1" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <a href={project.link} className="project-link">View Project &rarr;</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
