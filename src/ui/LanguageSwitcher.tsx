import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import type { LocaleCode } from '../i18n/locales'

/**
 * Language switcher.
 *
 * Shows each language in its own script, because "Deutsch" is more findable to
 * a German reader than "German". Changing language keeps the current page.
 */
export function LanguageSwitcher() {
  const { locale, locales, setLocale, t } = useI18n()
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

  const current = locales.find((l) => l.code === locale)

  return (
    <div className="lang" ref={rootRef}>
      <button
        type="button"
        className="lang__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('nav.language')}: ${current?.englishName ?? locale}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="lang__globe" aria-hidden>
          {/* Inline so there is no icon dependency. */}
          <svg viewBox="0 0 16 16" width="13" height="13">
            <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <ellipse cx="8" cy="8" rx="2.7" ry="6.25" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M1.9 8h12.2" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </span>
        <span className="lang__code">{locale.toUpperCase()}</span>
      </button>

      {open && (
        <ul className="lang__menu" role="listbox" aria-label={t('nav.language')}>
          {locales.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === locale}
                className={`lang__option${l.code === locale ? ' lang__option--active' : ''}`}
                onClick={() => {
                  setLocale(l.code as LocaleCode)
                  setOpen(false)
                }}
              >
                <span className="lang__native">{l.nativeName}</span>
                <span className="lang__english">{l.englishName}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
