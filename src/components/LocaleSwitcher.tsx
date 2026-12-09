'use client'

import type { Route } from 'next'
import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { type Locale, routing } from '@/i18n/routing'

interface LocaleSwitcherProps {
  /**
   * The same page in each locale, already resolved by the page (see
   * `localeTargets` in `@/i18n/routing`). A locale missing from the record, or
   * no record at all, sends the reader to that locale's home: a post without a
   * translation, or a page Spanish does not have (ADR-003, ADR-022).
   */
  targets?: Partial<Record<Locale, string>> | null
}

const STORAGE_KEY = 'preferred-locale'

/**
 * EN · IT · ES. The current language is plain text; the other two are buttons.
 * A click stores the choice (the root splash reads it) and moves to the same
 * page in that language. Uses the plain `next/navigation` router because
 * localized paths are real routes, not next-intl `pathnames` (ADR-006); the
 * router applies the basePath.
 */
export function LocaleSwitcher({ targets = null }: LocaleSwitcherProps) {
  const currentLocale = useLocale() as Locale
  const t = useTranslations('locale')
  const router = useRouter()

  const go = (locale: Locale) => {
    try {
      localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // localStorage can throw in private/embedded modes - non-fatal.
    }
    router.replace((targets?.[locale] ?? `/${locale}`) as Route)
  }

  return (
    <ul className="flex items-center font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em]">
      {routing.locales.map((locale) => (
        <li key={locale}>
          {locale === currentLocale ? (
            <span aria-current="true" className="inline-flex h-9 items-center px-1.5 uppercase text-ink">
              {locale}
            </span>
          ) : (
            <button
              type="button"
              lang={locale}
              onClick={() => go(locale)}
              aria-label={t(`switchTo.${locale}`)}
              className="inline-flex h-9 items-center px-1.5 uppercase text-ink/70 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {locale}
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}
