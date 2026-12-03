import { socials, ui } from '../content'
import { useLang } from '../lang'
import { Reveal } from './Reveal'

function SocialIcon({ id }: { id: string }) {
  const cls = 'w-7 h-7'
  switch (id) {
    case 'youtube':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.6 6.7a5 5 0 0 1-3.7-4.2V2h-3.4v13.5a2.9 2.9 0 1 1-2-2.7V9.3a6.3 6.3 0 1 0 5.4 6.2V8.7a8.3 8.3 0 0 0 4.4 1.3V6.6c-.1 0-.2 0-.7.1z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.8 3.8 0 0 1-1.4-.9 3.8 3.8 0 0 1-.9-1.4c-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.3-.1 1.7-.1 4.9-.1zM12 0C8.7 0 8.3 0 7 .1 5.7.2 4.9.4 4.1.7c-.8.3-1.4.7-2.1 1.4C1.4 2.7 1 3.3.7 4.1.4 4.9.2 5.7.1 7 0 8.3 0 8.7 0 12s0 3.7.1 5c.1 1.3.3 2.1.6 2.9.3.8.7 1.4 1.4 2.1.7.7 1.3 1.1 2.1 1.4.8.3 1.6.5 2.9.6 1.3.1 1.7.1 5 .1s3.7 0 5-.1c1.3-.1 2.1-.3 2.9-.6a5.7 5.7 0 0 0 2.1-1.4c.7-.7 1.1-1.3 1.4-2.1.3-.8.5-1.6.6-2.9.1-1.3.1-1.7.1-5s0-3.7-.1-5c-.1-1.3-.3-2.1-.6-2.9a5.7 5.7 0 0 0-1.4-2.1A5.7 5.7 0 0 0 20 .7c-.8-.3-1.6-.5-2.9-.6C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.8-10.4a1.4 1.4 0 1 1-2.9 0 1.4 1.4 0 0 1 2.9 0z" />
        </svg>
      )
    case 'x':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.9 1.2h3.7l-8.1 9.3L24 22.8h-7.5l-5.9-7.7-6.7 7.7H.2l8.7-9.9L0 1.2h7.7l5.3 7 6-7zm-1.3 19.5h2L6.6 3.3h-2.2l13.2 17.4z" />
        </svg>
      )
    case 'github':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.5v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .2.2.6.8.5A12 12 0 0 0 12 .3z" />
        </svg>
      )
    default:
      return null
  }
}

export function Socials() {
  const { t } = useLang()

  return (
    <section id="redes" className="relative py-28 px-6">
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-neon/8 blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <Reveal>
          <p className="font-mono text-sm text-ember mb-3">// 04</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-frost">{t(ui.secciones.redes.titulo)}</h2>
          <p className="mt-3 text-mist text-lg">{t(ui.secciones.redes.sub)}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {socials.map((s, i) => (
            <Reveal key={s.id} delay={i * 80}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className={`group flex items-start gap-4 rounded-xl border border-line bg-panel/60 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(255,45,120,0.15)] ${
                  s.id === 'youtube' ? 'neon-frame hover:border-transparent' : 'hover:border-ember/50'
                }`}
              >
                <div className="text-mist group-hover:text-neon transition-colors duration-300 mt-0.5">
                  <SocialIcon id={s.id} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display font-semibold text-frost">{s.nombre}</h3>
                    <span className="font-mono text-xs text-ember/90 truncate">{s.handle}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-mist leading-relaxed">{t(s.descripcion)}</p>
                </div>
                <span className="ml-auto text-mist/40 group-hover:text-ember group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                  ↗
                </span>
              </a>
            </Reveal>
          ))}

          {/* Tarjeta extra: la invitación */}
          <Reveal delay={socials.length * 80}>
            <div className="flex items-start gap-4 rounded-xl border border-dashed border-mist/30 p-6 h-full">
              <span className="text-2xl">🚀</span>
              <div>
                <h3 className="font-display font-semibold text-frost">
                  {t({ es: '¿Te unes al viaje?', en: 'Join the journey?' })}
                </h3>
                <p className="mt-1.5 text-sm text-mist leading-relaxed">
                  {t({
                    es: 'Cada follow cuenta una barbaridad cuando empiezas de cero. El primero puede ser el tuyo.',
                    en: 'Every follow counts massively when you start from zero. The first one can be yours.',
                  })}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
