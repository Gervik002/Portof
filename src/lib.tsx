import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Lang } from './content'

const store = {
  get(k: string) {
    try {
      return localStorage.getItem(k)
    } catch {
      return null
    }
  },
  set(k: string, v: string) {
    try {
      localStorage.setItem(k, v)
    } catch {
      /* private mode */
    }
  },
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; dark: boolean; toggleDark: () => void }
const AppCtx = createContext<Ctx>(null!)
export const useApp = () => useContext(AppCtx)

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const s = store.get('lang')
    if (s === 'id' || s === 'en') return s
    return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en'
  })
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    store.set('lang', l)
  }
  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    store.set('theme', next ? 'dark' : 'light')
  }
  return <AppCtx.Provider value={{ lang, setLang, dark, toggleDark }}>{children}</AppCtx.Provider>
}

/** Current time in an IANA zone, refreshed every 15 s. */
export function useClock(zone: string) {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zone])
  return time
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useFinePointer() {
  const [fine, setFine] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  useEffect(() => {
    const m = window.matchMedia('(hover: hover) and (pointer: fine)')
    const on = () => setFine(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return fine
}
