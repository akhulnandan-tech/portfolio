import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import portfolio from '../data/portfolio'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="logo">{portfolio.personal.name}</Link>
        <nav className="nav">
          {portfolio.nav.map((link) =>
            link.href.startsWith('/') ? (
              <Link key={link.href} to={link.href} className="nav-link">
                {link.label}
              </Link>
            ) : (
              <a key={link.href} href={isHome ? link.href : `/${link.href}`} className="nav-link">
                {link.label}
              </a>
            )
          )}
        </nav>
      </div>
    </header>
  )
}
