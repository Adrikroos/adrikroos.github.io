import { story, ui } from '../content'
import { useLang } from '../lang'
import { Reveal } from './Reveal'

export function Story() {
  const { t } = useLang()

  return (
    <section id="historia" className="relative py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <p className="font-mono text-sm text-ember mb-3">// 01</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-frost">{t(ui.secciones.historia.titulo)}</h2>
          <p className="mt-3 text-mist text-lg">{t(ui.secciones.historia.sub)}</p>
        </Reveal>

        <div className="mt-16 relative">
          {/* Línea vertical del timeline con degradado */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-ember via-neon to-transparent md:-translate-x-1/2" />

          <div className="space-y-14">
            {story.map((step, i) => {
              const left = i % 2 === 0
              return (
                <Reveal key={i} delay={i * 80}>
                  <div className={`relative flex items-start gap-6 md:gap-0 ${left ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Nodo del timeline */}
                    <div className="absolute left-[19px] md:left-1/2 top-1 -translate-x-1/2 z-10">
                      <div className="w-4 h-4 rounded-full bg-void border-2 border-neon shadow-[0_0_14px_rgba(255,45,120,0.6)]" />
                    </div>

                    <div className={`ml-12 md:ml-0 md:w-1/2 ${left ? 'md:pr-14 md:text-right' : 'md:pl-14'}`}>
                      <span className="inline-block font-mono text-[11px] tracking-[0.25em] uppercase text-ember border border-ember/30 rounded-full px-3 py-1 bg-ember/5">
                        {t(step.tag)}
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-semibold text-frost">{t(step.title)}</h3>
                      <p className="mt-3 text-mist leading-relaxed">{t(step.text)}</p>
                    </div>
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
