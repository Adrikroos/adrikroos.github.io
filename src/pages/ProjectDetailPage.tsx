import { Link, useParams } from 'react-router-dom'
import { projects, ui } from '../content'
import { useLang } from '../lang'
import { Reveal } from '../components/Reveal'

export function ProjectDetailPage() {
  const { t } = useLang()
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <p className="font-mono text-neon text-lg">404</p>
          <p className="mt-2 text-mist">{t({ es: 'Ese proyecto no existe (aún).', en: 'That project does not exist (yet).' })}</p>
          <Link to="/proyectos" className="inline-block mt-6 font-mono text-sm text-ember hover:text-neon transition-colors">
            ← {t(ui.proyectos.volver)}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="relative pt-32 pb-28 px-6 min-h-screen overflow-hidden">
      {/* Resplandores de fondo */}
      <div className="absolute -top-20 left-1/4 w-[420px] h-[420px] rounded-full bg-ember/12 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 -right-24 w-[420px] h-[420px] rounded-full bg-neon/12 blur-[130px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        <Reveal>
          <Link to="/proyectos" className="font-mono text-sm text-mist hover:text-ember transition-colors">
            ← {t(ui.proyectos.volver)}
          </Link>
        </Reveal>

        {/* Cabecera del proyecto */}
        <Reveal delay={100}>
          <div className="mt-10 flex items-center gap-6 flex-wrap">
            <div className="w-20 h-20 rounded-2xl bg-panel border border-line flex items-center justify-center text-5xl shadow-[0_0_35px_rgba(255,122,26,0.15)]">
              {project.emoji}
            </div>
            <div>
              <h1 className="font-display text-4xl md:text-6xl font-bold text-gradient">{project.nombre}</h1>
              <span
                className={`inline-block mt-2 font-mono text-[11px] tracking-[0.2em] uppercase rounded-full px-3 py-1 border ${
                  project.estado === 'activo'
                    ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/5'
                    : project.estado === 'construyendo'
                      ? 'text-ember border-ember/30 bg-ember/5'
                      : 'text-mist border-line'
                }`}
              >
                {t(ui.proyectos.estados[project.estado])}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Qué es */}
        <Reveal delay={200}>
          <p className="mt-10 text-xl md:text-2xl text-frost/90 leading-relaxed font-display">{t(project.queEs)}</p>
        </Reveal>

        {/* El porqué */}
        <Reveal delay={300}>
          <div className="mt-12 rounded-2xl border border-line bg-panel/60 backdrop-blur-sm p-8 md:p-10 neon-frame">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-neon">{t(ui.proyectos.porQue)}</p>
            <blockquote className="mt-4 text-lg md:text-xl text-frost/90 leading-relaxed font-display border-l-2 border-neon/50 pl-5 italic">
              {t(project.porQue)}
            </blockquote>
          </div>
        </Reveal>

        {/* Tecnologías */}
        <Reveal delay={400}>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {project.tech.map((tech) => (
              <span key={tech} className="font-mono text-sm text-mist border border-line rounded-lg px-3.5 py-1.5 bg-panel/40">
                {tech}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Capturas reales en marco de navegador */}
        {project.capturas.length > 0 && (
          <Reveal delay={450}>
            <div className="mt-12 space-y-8">
              {project.capturas.map((src, i) => (
                <div key={i} className="rounded-xl border border-line bg-panel/80 overflow-hidden shadow-[0_20px_60px_rgba(255,45,120,0.12)] neon-frame">
                  {/* Cromo de navegador */}
                  <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-line bg-void/60">
                    <span className="w-2.5 h-2.5 rounded-full bg-neon/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-ember/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-mist/40" />
                    <span className="ml-3 flex-1 max-w-xs font-mono text-[10px] text-mist/70 bg-panel border border-line rounded-md px-2.5 py-1 truncate">
                      {project.nombre.toLowerCase().replace(/\s+/g, '')}.app
                    </span>
                  </div>
                  <img src={src} alt={`${project.nombre} en funcionamiento`} className="w-full block" loading="lazy" />
                </div>
              ))}
            </div>
          </Reveal>
        )}

        {/* Descargas */}
        <Reveal delay={500}>
          <div className="mt-14">
            <h2 className="font-display text-2xl font-bold text-frost flex items-center gap-3">
              <span className="text-ember">↓</span> {t(ui.proyectos.descargas)}
            </h2>
            <div className="mt-6 flex flex-wrap gap-4">
              {project.descargas.map((d, i) => {
                const disponible = d.url && d.url !== '#'
                return disponible ? (
                  <a
                    key={i}
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group px-6 py-3.5 rounded-full font-semibold text-void bg-gradient-to-r from-ember to-neon hover:shadow-[0_0_30px_rgba(255,45,120,0.4)] transition-all duration-300 hover:scale-[1.04]"
                  >
                    ↓ {t(d.label)}
                  </a>
                ) : (
                  <span
                    key={i}
                    className="relative px-6 py-3.5 rounded-full font-semibold text-mist border border-dashed border-mist/40 cursor-not-allowed"
                    title={t(ui.proyectos.proximamente)}
                  >
                    ↓ {t(d.label)}
                    <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-ember">
                      {t(ui.proyectos.proximamente)}
                    </span>
                  </span>
                )
              })}
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-full font-semibold text-frost border border-line hover:border-ember/60 hover:bg-panel transition-all duration-300"
                >
                  {t(ui.proyectos.verProyecto)} →
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
