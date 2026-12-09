import { useTranslations } from 'next-intl'
import { siteConfig } from '@/config/site'

/**
 * Wordmark, not an icon. Set in Roboto Slab - the CV and site heading face -
 * with a tight letterspacing for a print-editorial feel.
 *
 * Rendered ONLY in the home hero (the one place the full name shows), so it is
 * plain text, not a link: linking the home page back to itself just fires a
 * redundant navigation. The "go home" link for every OTHER page is the "AS"
 * brand in the header.
 *
 * The subtitle ("writings" / "scritti") is pulled from i18n messages.
 */
export function Logo() {
  const t = useTranslations()

  return (
    // The wordmark is the home page's h1 (its main heading), so the page has a
    // proper top-level heading (axe: page-has-heading-one).
    <h1 className="inline-flex flex-col leading-none">
      <span className="font-display text-3xl font-semibold tracking-tight text-ink">
        {siteConfig.name}
      </span>
      <span className="mt-2 font-sans text-base font-normal text-muted">
        {t('nav.home')}
      </span>
    </h1>
  )
}
