import { Link } from 'react-router-dom'
import { ui } from '../content'
import { useLang } from '../lang'
import { Hero } from '../components/Hero'
import { Reveal } from '../components/Reveal'

export function HomePage() {
  const { t } = useLang()

  const cards = [
    { to: '/historia', emoji: '📖', titulo: t(ui.nav.historia), texto: t(ui.home.teaserHistoria) },
    { to: '/proyectos', emoji: '🛠️', titulo: t(ui.nav.proyectos), texto: t(ui.home.teaserProyectos) },
    { to: '/metas', emoji: '🎯', titulo: t(ui.nav.metas), texto: t(ui.home.teaserMetas) },
    { to: '/redes', emoji: '🚀', titulo: t(ui.nav.redes), texto: t(ui.home.teaserRedes) },
  ]

  return (
    <>
      <Hero />

      <section className="relative py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-frost text-center">{t(ui.home.explora)}</h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {cards.map((c, i) => (
              <Reveal key={c.to} delay={i * 90}>
                <Link
                  to={c.to}
                  className="group flex items-start gap-5 rounded-2xl border border-line bg-panel/60 backdrop-blur-sm p-7 hover:border-ember/50 hover:-translate-y-1.5 hover:shadow-[0_16px_50px_rgba(255,122,26,0.15)] transition-all duration-300"
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{c.emoji}</span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold text-frost group-hover:text-gradient transition-all">
                      {c.titulo}
                    </h3>
                    <p className="mt-1.5 text-sm text-mist leading-relaxed">{c.texto}</p>
                  </div>
                  <span className="text-mist/40 group-hover:text-ember group-hover:translate-x-1 transition-all duration-300 mt-1">
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
