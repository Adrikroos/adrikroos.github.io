import { identity, ui } from '../content'
import { useLang } from '../lang'

export function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-line py-14 px-6 overflow-hidden">
      {/* Resplandor de despedida */}
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[260px] rounded-full bg-gradient-to-r from-ember/15 to-neon/15 blur-[100px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto text-center">
        <p className="font-mono text-lg">
          <span className="text-ember">&gt;_</span> <span className="text-frost font-semibold">{identity.handle}</span>
        </p>
        <p className="mt-4 font-display text-xl text-gradient font-semibold">{t(identity.lemaSecundario)}</p>
        <p className="mt-3 text-mist text-sm">{t(ui.footer.linea)}</p>
        <p className="mt-6 font-mono text-xs text-mist/60">
          © {year} {identity.nombre} — {t(ui.footer.derechos)}
        </p>
      </div>
    </footer>
  )
}
