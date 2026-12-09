import { useTranslations } from 'next-intl'
import { isContentLocale, type Locale } from '@/i18n/routing'

/**
 * One line above a list of posts on a page whose locale has no posts of its
 * own: Spanish shows the English ones (ADR-022). Renders nothing elsewhere.
 */
export function ContentLanguageNotice({ locale }: { locale: Locale }) {
  const t = useTranslations('locale')
  if (isContentLocale(locale)) return null
  return (
    <p className="mb-8 border-l-2 border-accent/50 pl-3 text-sm text-ink/75">
      {t('postsInEnglish')}
    </p>
  )
}
