import portfolio from '../data/portfolio'

export default function Hero() {
  const { personal } = portfolio

  return (
    <section id="hero" className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-greeting">{personal.greeting}</p>
          <h1 className="hero-name">{personal.name}</h1>
          <h2 className="hero-title">{personal.title}</h2>
          <p className="hero-desc">{personal.description}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-avatar">
            <svg width="280" height="280" viewBox="0 0 280 280" fill="none">
              <circle cx="140" cy="140" r="130" fill="url(#avatarGrad)" />
              <circle cx="140" cy="110" r="50" fill="#1e293b" />
              <ellipse cx="140" cy="220" rx="70" ry="55" fill="#1e293b" />
              <defs>
                <linearGradient id="avatarGrad" x1="0" y1="0" x2="280" y2="280">
                  <stop stopColor="#6366f1" />
                  <stop offset="1" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
