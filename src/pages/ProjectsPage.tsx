import { Link } from 'react-router-dom'
import { projects, ui } from '../content'
import { useLang } from '../lang'
import { Reveal } from '../components/Reveal'

export function ProjectsPage() {
  const { t } = useLang()

  return (
    <div className="relative pt-32 pb-28 px-6 min-h-screen">
      <div className="absolute top-40 -left-32 w-[380px] h-[380px] rounded-full bg-neon/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-40 -right-32 w-[380px] h-[380px] rounded-full bg-ember/10 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-mono text-sm text-ember mb-3">// {t({ es: 'proyectos', en: 'projects' })}</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-frost">{t(ui.secciones.proyectos.titulo)}</h1>
          <p className="mt-4 text-mist text-lg max-w-2xl">{t(ui.secciones.proyectos.sub)}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <Link
                to={`/proyectos/${p.id}`}
                className="group relative flex flex-col h-full rounded-2xl border border-line bg-panel/60 backdrop-blur-sm p-8 overflow-hidden hover:border-ember/50 hover:-translate-y-1.5 hover:shadow-[0_16px_50px_rgba(255,122,26,0.15)] transition-all duration-300"
              >
                {/* Resplandor de esquina al pasar el ratón */}
                <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-gradient-to-br from-ember/0 to-neon/0 group-hover:from-ember/15 group-hover:to-neon/15 blur-[60px] transition-all duration-500 pointer-events-none" />

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-void border border-line flex items-center justify-center text-3xl group-hover:scale-110 group-hover:border-ember/50 transition-all duration-300 shrink-0">
                    {p.emoji}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl font-bold text-frost group-hover:text-gradient transition-all">{p.nombre}</h2>
                    <span
                      className={`inline-block mt-1 font-mono text-[10px] tracking-[0.2em] uppercase rounded-full px-2.5 py-0.5 border ${
                        p.estado === 'activo'
                          ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/5'
                          : p.estado === 'construyendo'
                            ? 'text-ember border-ember/30 bg-ember/5'
                            : 'text-mist border-line'
                      }`}
                    >
                      {t(ui.proyectos.estados[p.estado])}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-frost/80 leading-relaxed line-clamp-3 flex-1">{t(p.queEs)}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.slice(0, 4).map((tech) => (
                    <span key={tech} className="font-mono text-[11px] text-mist border border-line rounded-md px-2 py-0.5">
                      {tech}
                    </span>
                  ))}
                  {p.tech.length > 4 && (
                    <span className="font-mono text-[11px] text-mist/60 px-1 py-0.5">+{p.tech.length - 4}</span>
                  )}
                </div>

                <div className="mt-6 flex items-center font-mono text-sm text-ember group-hover:text-neon transition-colors">
                  {t(ui.proyectos.verMas)}
                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
