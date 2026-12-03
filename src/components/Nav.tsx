import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { identity, ui } from '../content'
import { useLang } from '../lang'

export function Nav() {
  const { lang, setLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/historia', label: t(ui.nav.historia) },
    { to: '/proyectos', label: t(ui.nav.proyectos) },
    { to: '/metas', label: t(ui.nav.metas) },
    { to: '/redes', label: t(ui.nav.redes) },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-void/80 backdrop-blur-md border-b border-line' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="font-mono text-lg font-bold tracking-tight group">
          <span className="text-ember">&gt;_</span>{' '}
          <span className="text-frost group-hover:text-gradient transition-all">{identity.handle}</span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-gradient-to-r after:from-ember after:to-neon after:transition-all ${
                  isActive ? 'text-frost after:w-full' : 'text-mist hover:text-frost after:w-0 hover:after:w-full'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <button
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          className="font-mono text-xs border border-line rounded-full px-3 py-1.5 text-mist hover:text-frost hover:border-ember/60 transition-all"
          aria-label="Cambiar idioma / Switch language"
        >
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
      </nav>
    </header>
  )
}
