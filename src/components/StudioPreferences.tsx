import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

function saved(key: string, fallback: string) {
  try { return localStorage.getItem(key) ?? fallback } catch { return fallback }
}

const Preferences = createContext({ en: false, dark: false, setEnglish: (_: boolean) => {}, setDark: (_: boolean) => {} })
export const useStudio = () => useContext(Preferences)

export function StudioPreferences({ children }: { children: ReactNode }) {
  const [en, setEnglish] = useState(() => saved('frufru-language', 'pt') === 'en')
  const [dark, setDark] = useState(() => saved('frufru-theme', 'light') === 'dark')
  useEffect(() => {
    document.documentElement.lang = en ? 'en' : 'pt-BR'
    try {
      localStorage.setItem('frufru-language', en ? 'en' : 'pt')
      localStorage.setItem('frufru-theme', dark ? 'dark' : 'light')
    } catch { /* The controls also work without persistent storage. */ }
  }, [en, dark])
  return <Preferences.Provider value={{ en, dark, setEnglish, setDark }}>
    <div className="studio" data-theme={dark ? 'dark' : 'light'}>{children}</div>
  </Preferences.Provider>
}
