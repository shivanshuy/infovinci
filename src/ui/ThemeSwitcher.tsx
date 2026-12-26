import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import type { MessageKey } from '../i18n/messages/en'
import { APP_THEMES, type AppTheme } from '../theme'

const THEME_LABEL: Record<AppTheme, MessageKey> = {
  'white-dwarf': 'nav.theme.light',
  'black-hole': 'nav.theme.dark',
}

export function ThemeSwitcher({
  theme,
  onTheme,
}: {
  theme: AppTheme
  onTheme: (theme: AppTheme) => void
}) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="theme-switch" ref={rootRef}>
      <button
        type="button"
        className="theme-switch__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('nav.theme')}: ${t(THEME_LABEL[theme])}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`theme-switch__swatch theme-switch__swatch--${theme}`} aria-hidden />
        <span className="theme-switch__current">{t(THEME_LABEL[theme])}</span>
      </button>

      {open && (
        <ul className="theme-switch__menu" role="listbox" aria-label={t('nav.theme')}>
          {APP_THEMES.map((id) => (
            <li key={id}>
              <button
                type="button"
                role="option"
                aria-selected={id === theme}
                className={`theme-switch__choice${id === theme ? ' theme-switch__choice--active' : ''}`}
                onClick={() => {
                  onTheme(id)
                  setOpen(false)
                }}
              >
                <span className={`theme-switch__swatch theme-switch__swatch--${id}`} aria-hidden />
                <span>{t(THEME_LABEL[id])}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
