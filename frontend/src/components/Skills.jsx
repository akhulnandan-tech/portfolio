import portfolio from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2>Skills & Tools</h2>
        <div className="skills-grid">
          {portfolio.skills.map((skill) => (
            <div key={skill.name} className="skill-card card">
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-level">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-bar-fill" style={{ width: `${skill.level}%`, background: skill.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
