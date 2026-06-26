import portfolio from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-links">
          {portfolio.social.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          ))}
        </div>
        <p className="footer-copy">&copy; {year} {portfolio.personal.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
