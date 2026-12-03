import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Lang, Localized } from './content'

interface LangCtx {
  lang: Lang
  setLang: (l: Lang) => void
  t: (l: Localized) => string
}

const Ctx = createContext<LangCtx | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('es')
  const t = (l: Localized) => l[lang]
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLang debe usarse dentro de LangProvider')
  return ctx
}
