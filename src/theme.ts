export const THEME_STORAGE_KEY = 'arkmind-theme'

export const APP_THEMES = ['white-dwarf', 'black-hole'] as const

export type AppTheme = (typeof APP_THEMES)[number]

export type ThemeScheme = 'light' | 'dark'

export function isAppTheme(value: string | null): value is AppTheme {
  return APP_THEMES.includes(value as AppTheme)
}

export function readStoredTheme(): AppTheme {
  if (typeof window === 'undefined') return 'white-dwarf'
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  return isAppTheme(stored) ? stored : 'white-dwarf'
}

export function themeScheme(theme: AppTheme): ThemeScheme {
  return theme === 'black-hole' ? 'dark' : 'light'
}

export function applyTheme(theme: AppTheme) {
  const root = document.documentElement
  root.setAttribute('data-theme', theme)
  root.setAttribute('data-scheme', themeScheme(theme))
  window.localStorage.setItem(THEME_STORAGE_KEY, theme)
}
