import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

// Consume appearance preferences once when arriving from another studio origin.
const arrival = new URL(location.href)
const incomingLanguage = arrival.searchParams.get('lang')
const incomingTheme = arrival.searchParams.get('theme')
const language = incomingLanguage === 'pt' || incomingLanguage === 'en' ? incomingLanguage : null
const theme = incomingTheme === 'light' || incomingTheme === 'dark' ? incomingTheme : null
if (language || theme) {
  if (language) arrival.searchParams.delete('lang')
  if (theme) arrival.searchParams.delete('theme')
  history.replaceState(history.state, '', arrival)
}

function saved(key: string, fallback: string) {
  try { return localStorage.getItem(key) ?? fallback } catch { return fallback }
}

const Preferences = createContext({ en: false, dark: false, setEnglish: (_: boolean) => {}, setDark: (_: boolean) => {} })
export const useStudio = () => useContext(Preferences)

export function StudioPreferences({ children }: { children: ReactNode }) {
  const [en, setEnglish] = useState(() => (language ?? saved('frufru-language', 'pt')) === 'en')
  const [dark, setDark] = useState(() => (theme ?? saved('frufru-theme', 'light')) === 'dark')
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
