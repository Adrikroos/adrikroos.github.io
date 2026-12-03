import { goals, ui } from '../content'
import { useLang } from '../lang'
import { Reveal } from './Reveal'

export function Goals() {
  const { t } = useLang()

  return (
    <section id="metas" className="relative py-28 px-6">
      <div className="absolute bottom-20 -right-32 w-[380px] h-[380px] rounded-full bg-ember/10 blur-[130px] pointer-events-none" />

      <div className="max-w-3xl mx-auto">
        <Reveal>
          <p className="font-mono text-sm text-ember mb-3">// 03</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-frost">{t(ui.secciones.metas.titulo)}</h2>
          <p className="mt-3 text-mist text-lg">{t(ui.secciones.metas.sub)}</p>
        </Reveal>

        <div className="mt-14 space-y-5">
          {goals.map((g, i) => (
            <Reveal key={i} delay={i * 70}>
              <div
                className={`relative rounded-xl border px-6 py-5 transition-all duration-300 ${
                  g.hecho
                    ? 'border-emerald-400/40 bg-emerald-400/5'
                    : 'border-line bg-panel/60 hover:border-neon/30'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Checkbox visual */}
                  <div
                    className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                      g.hecho ? 'border-emerald-400 bg-emerald-400/20' : 'border-mist/40'
                    }`}
                  >
                    {g.hecho && (
                      <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-3 flex-wrap">
                      <p className={`font-medium ${g.hecho ? 'text-emerald-300 line-through opacity-80' : 'text-frost'}`}>
                        {t(g.texto)}
                      </p>
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-mist shrink-0">
                        {g.hecho ? t(ui.metas.cumplida) : g.progreso > 0 ? `${t(ui.metas.enCamino)} · ${g.progreso}%` : t(ui.metas.pendiente)}
                      </span>
                    </div>

                    {/* Barra de progreso */}
                    {!g.hecho && (
                      <div className="mt-3 h-1.5 rounded-full bg-void overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-ember to-neon transition-all duration-1000 ease-out"
                          style={{ width: `${Math.max(g.progreso, 2)}%`, opacity: g.progreso > 0 ? 1 : 0.15 }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
