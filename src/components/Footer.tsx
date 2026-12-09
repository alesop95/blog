import type { Route } from 'next'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { siteConfig } from '@/config/site'
import {
  archivePath,
  isContentLocale,
  type Locale,
  nowPath,
  reviewsPath,
  seriesIndexPath,
  tagsIndexPath,
  usesPath,
} from '@/i18n/routing'

export function Footer() {
  const t = useTranslations()
  const locale = useLocale() as Locale
  const year = new Date().getFullYear()
  // Spanish has the topic pages and the archive, not the pages with written
  // content (reviews, series, uses, now) nor a feed (ADR-022).
  const hasContent = isContentLocale(locale)
  const links = [
    { key: 'tags', href: tagsIndexPath(locale), label: t('tags.title'), all: true },
    { key: 'reviews', href: reviewsPath(locale), label: t('reviews.title'), all: false },
    { key: 'series', href: seriesIndexPath(locale), label: t('series.title'), all: false },
    { key: 'archive', href: archivePath(locale), label: t('archive.title'), all: true },
    { key: 'uses', href: usesPath(locale), label: t('uses.title'), all: false },
    { key: 'now', href: nowPath(locale), label: t('now.title'), all: false },
  ].filter((link) => link.all || hasContent)

  return (
    <footer className="mt-12 border-t border-rule/60 pb-10 pt-8 text-sm text-muted">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <p>{t('footer.copyright', { year })}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map(({ key, href, label }) => (
            <li key={key}>
              <Link href={href as Route} className="transition-colors hover:text-accent">
                {label}
              </Link>
            </li>
          ))}
          {hasContent && (
            <li>
              <a
                // Plain anchor (feed.xml is a route handler, not in routing.pathnames),
                // so basePath isn't applied automatically - prefix it manually.
                href={`${siteConfig.basePath}/${locale}/feed.xml`}
                className="transition-colors hover:text-accent"
              >
                {t('footer.rss')}
              </a>
            </li>
          )}
        </ul>
      </div>
      <p className="mt-4 text-xs text-muted">
        {t('footer.credit')}
      </p>
    </footer>
  )
}
