import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { identity, ui } from '../content'
import { useLang } from '../lang'
import { Reveal } from './Reveal'
import { CyberPhoto } from './CyberPhoto'

function useTypewriter(lines: string[]) {
  const [done, setDone] = useState<string[]>([])
  const [current, setCurrent] = useState('')

  useEffect(() => {
    setDone([])
    setCurrent('')
    let line = 0
    let char = 0
    let cancelled = false
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      if (cancelled) return
      if (line >= lines.length) return
      const target = lines[line]
      if (char <= target.length) {
        setCurrent(target.slice(0, char))
        char += 1
        const isCmd = target.startsWith('>')
        timer = setTimeout(tick, isCmd ? 55 : 26)
      } else {
        setDone((d) => [...d, target])
        setCurrent('')
        line += 1
        char = 0
        timer = setTimeout(tick, line >= lines.length ? 0 : 420)
      }
    }
    timer = setTimeout(tick, 500)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [lines])

  return { done, current, finished: done.length >= lines.length }
}

export function Hero() {
  const { lang, t } = useLang()
  const lines = identity.terminalLines[lang]
  const { done, current, finished } = useTypewriter(lines)

  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fondo: rejilla + orbes de neón flotando */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-ember/25 blur-[130px] animate-float-slow" />
      <div className="absolute top-1/3 -right-28 w-[460px] h-[460px] rounded-full bg-neon/25 blur-[140px] animate-float-slower" />
      <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] rounded-full bg-ember/15 blur-[110px] animate-pulse-glow" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-28 pb-20 text-center">
        {/* Terminal que teclea sola */}
        <Reveal>
          <div className="mx-auto max-w-md mb-10 rounded-xl border border-line bg-panel/80 backdrop-blur-sm shadow-2xl text-left overflow-hidden neon-frame">
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-line">
              <span className="w-2.5 h-2.5 rounded-full bg-neon/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-ember/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-mist/40" />
              <span className="ml-2 font-mono text-[10px] text-mist/70">~/adrian — zsh</span>
            </div>
            <div className="px-4 py-3 font-mono text-[13px] leading-relaxed min-h-[128px]">
              {done.map((l, i) => (
                <div key={i} className={l.startsWith('>') ? 'text-ember' : 'text-mist'}>
                  {l}
                </div>
              ))}
              {!finished && (
                <div className={current.startsWith('>') || current === '' ? 'text-ember' : 'text-mist'}>
                  {current}
                  <span className="inline-block w-2 h-4 bg-neon align-middle animate-blink ml-0.5" />
                </div>
              )}
              {finished && (
                <div className="text-ember">
                  <span className="inline-block w-2 h-4 bg-neon align-middle animate-blink" />
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Foto cyber — pon tu selfie en public/adrian.jpg y aparece aquí */}
        <Reveal delay={150}>
          <div className="mb-8">
            <CyberPhoto />
          </div>
        </Reveal>

        {/* Nombre grande + tagline */}
        <Reveal delay={250}>
          <h1 className="font-display font-bold tracking-tight leading-none">
            <span className="block text-6xl md:text-8xl text-gradient drop-shadow-[0_0_35px_rgba(255,45,120,0.25)]">
              {identity.handle}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={300}>
          <p className="mt-6 text-2xl md:text-3xl font-display font-semibold text-frost">
            {t(identity.tagline)}
          </p>
        </Reveal>

        <Reveal delay={450}>
          <p className="mt-5 max-w-2xl mx-auto text-mist text-base md:text-lg leading-relaxed">
            {t(identity.intro)}
          </p>
        </Reveal>

        {/* Botones */}
        <Reveal delay={600}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/redes"
              className="group relative px-7 py-3.5 rounded-full font-semibold text-void bg-gradient-to-r from-ember to-neon hover:shadow-[0_0_35px_rgba(255,45,120,0.45)] transition-all duration-300 hover:scale-[1.04]"
            >
              {t(ui.hero.botonPrincipal)}
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/proyectos"
              className="px-7 py-3.5 rounded-full font-semibold text-frost border border-line hover:border-ember/60 hover:bg-panel transition-all duration-300"
            >
              {t(ui.hero.botonSecundario)}
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-70">
        <span className="font-mono text-[10px] text-mist tracking-[0.3em] uppercase">{t(ui.hero.scrollHint)}</span>
        <div className="w-5 h-9 rounded-full border border-mist/40 flex justify-center pt-1.5">
          <div className="w-1 h-1.5 rounded-full bg-neon animate-scroll-dot" />
        </div>
      </div>
    </section>
  )
}
