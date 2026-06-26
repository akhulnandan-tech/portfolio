import portfolio from '../data/portfolio'

export default function About() {
  const { personal, about } = portfolio

  return (
    <section id="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="about-info">
              <div className="info-item">
                <span className="info-label">📍 Location</span>
                <span>{personal.location}</span>
              </div>
              <div className="info-item">
                <span className="info-label">📧 Email</span>
                <span>{personal.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">🌐 Languages</span>
                <span>{personal.languages}</span>
              </div>
            </div>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-number">{personal.experience}</span>
              <span className="stat-label">Years Exp.</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{personal.projectsCount}</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{personal.clientsCount}</span>
              <span className="stat-label">Clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
