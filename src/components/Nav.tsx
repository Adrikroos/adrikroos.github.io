import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { identity, ui } from '../content'
import { useLang } from '../lang'

export function Nav() {
  const { lang, setLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cierra el menú móvil al cambiar de página
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const links = [
    { to: '/historia', label: t(ui.nav.historia) },
    { to: '/proyectos', label: t(ui.nav.proyectos) },
    { to: '/metas', label: t(ui.nav.metas) },
    { to: '/redes', label: t(ui.nav.redes) },
  ]

  const linkClass = (isActive: boolean) =>
    `text-sm transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-gradient-to-r after:from-ember after:to-neon after:transition-all ${
      isActive ? 'text-frost after:w-full' : 'text-mist hover:text-frost after:w-0 hover:after:w-full'
    }`

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen ? 'bg-void/85 backdrop-blur-md border-b border-line' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="font-mono text-lg font-bold tracking-tight group">
          <span className="text-ember">&gt;_</span>{' '}
          <span className="text-frost group-hover:text-gradient transition-all">{identity.handle}</span>
        </Link>

        {/* Navegación de escritorio */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => linkClass(isActive)}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            className="font-mono text-xs border border-line rounded-full px-3 py-1.5 text-mist hover:text-frost hover:border-ember/60 transition-all"
            aria-label="Cambiar idioma / Switch language"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>

          {/* Botón hamburguesa — solo móvil */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] border border-line rounded-lg text-mist hover:border-ember/60 transition-all"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-4 h-[2px] bg-current transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span className={`block w-4 h-[2px] bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span
              className={`block w-4 h-[2px] bg-current transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Panel desplegable móvil */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          menuOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-1 border-t border-line/60">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `py-3 px-2 rounded-lg text-base transition-colors ${
                  isActive ? 'text-frost bg-panel font-semibold' : 'text-mist hover:text-frost hover:bg-panel/60'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  )
}
