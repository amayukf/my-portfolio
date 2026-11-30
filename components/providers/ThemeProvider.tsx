'use client'

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react'

type Theme = 'light' | 'dark'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
  mounted: boolean
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
  mounted: false,
})

const themeListeners = new Set<() => void>()

function subscribeTheme(cb: () => void) {
  themeListeners.add(cb)
  const onStorage = (e: StorageEvent) => {
    if (e.key === 'amayu-theme') cb()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    themeListeners.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

function getThemeSnapshot(): Theme {
  if (typeof window === 'undefined') return 'light'
  return window.localStorage.getItem('amayu-theme') === 'dark' ? 'dark' : 'light'
}

function getServerThemeSnapshot(): Theme {
  return 'light'
}

const emptySubscribe = () => () => {}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  )
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = useCallback(() => {
    const next: Theme = getThemeSnapshot() === 'light' ? 'dark' : 'light'
    window.localStorage.setItem('amayu-theme', next)
    document.documentElement.classList.toggle('dark', next === 'dark')
    themeListeners.forEach((cb) => cb())
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
