import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getSettings, saveSettings } from '../db/database'
import type { Language, Theme } from '../types'
import { t, type Translations } from './translations'

interface I18nContextValue {
  lang: Language
  setLang: (lang: Language) => void
  theme: Theme
  setTheme: (theme: Theme) => void
  tr: Translations
}

const I18nContext = createContext<I18nContextValue | null>(null)

function applyTheme(theme: Theme) {
  const root = document.documentElement
  if (theme === 'system') {
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
    root.classList.toggle('dark', dark)
  } else {
    root.classList.toggle('dark', theme === 'dark')
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('zh')
  const [theme, setThemeState] = useState<Theme>('system')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    getSettings().then((s) => {
      setLangState(s.language)
      setThemeState(s.theme)
      applyTheme(s.theme)
      setReady(true)
    })
  }, [])

  useEffect(() => {
    if (theme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      const handler = () => applyTheme('system')
      mq.addEventListener('change', handler)
      return () => mq.removeEventListener('change', handler)
    }
    applyTheme(theme)
  }, [theme])

  const setLang = useCallback(async (l: Language) => {
    setLangState(l)
    const s = await getSettings()
    await saveSettings({ ...s, language: l })
    document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en'
  }, [])

  const setTheme = useCallback(async (t: Theme) => {
    setThemeState(t)
    applyTheme(t)
    const s = await getSettings()
    await saveSettings({ ...s, theme: t })
  }, [])

  const value = useMemo(
    () => ({ lang, setLang, theme, setTheme, tr: t(lang) }),
    [lang, setLang, theme, setTheme],
  )

  if (!ready) return null

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}