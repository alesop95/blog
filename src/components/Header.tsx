import { useTranslations } from 'next-intl'
import { siteConfig } from '@/config/site'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { LocaleSwitcher } from './LocaleSwitcher'
import { Search } from './Search'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  /** The same page in each locale, for the language switcher. See `LocaleSwitcher`. */
  targets?: Partial<Record<Locale, string>> | null
}

/**
 * Sticky, blurred header. The Logo lives in the home hero, so up here we
 * keep things sparse: a small nav, the locale switcher, and the theme toggle.
 */
export function Header({ targets = null }: HeaderProps) {
  const t = useTranslations()

  const initials = siteConfig.name
    .split(' ')
    .map((s) => s.charAt(0))
    .join('')

  return (
    <header
      // Anchored during route view transitions so the masthead stays put while
      // the content crossfades (ADR-008; see ::view-transition-group in globals.css).
      style={{ viewTransitionName: 'site-header' }}
      className="sticky top-0 z-30 -mx-4 border-b border-ink/8 bg-paper/75 px-4 backdrop-blur-md backdrop-saturate-150 sm:-mx-6 sm:px-6"
    >
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between">
        <Link
          href="/"
          className="font-display text-sm font-bold text-ink transition-colors hover:text-accent"
        >
          {initials}
          <span className="mx-2 font-normal text-muted">/</span>
          {t('nav.home')}
        </Link>

        <nav className="flex items-center gap-1">
          <Search />
          <LocaleSwitcher targets={targets} />
          <span aria-hidden className="mx-1 h-4 w-px bg-ink/15" />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
