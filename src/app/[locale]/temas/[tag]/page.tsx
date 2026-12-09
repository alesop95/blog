import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { TagPage } from '@/components/TagPage'
import { topicTags } from '@/config/topics'
import { isLocale } from '@/i18n/routing'

/* ES topic page - `/es/temas/<tag>`. Only the sixteen topics exist in Spanish (ADR-022). */
const LOCALE = 'es' as const

/** Spanish has no posts of its own, so only the topics get a page (ADR-022). */
export function generateStaticParams() {
  return topicTags(LOCALE).map((tag) => ({ locale: LOCALE, tag }))
}

type Params = Promise<{ locale: string; tag: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, tag } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: 'tags' })
  return { title: t('taggedTitle', { tag: decodeURIComponent(tag) }) }
}

export default async function Page({ params }: { params: Params }) {
  const { locale, tag } = await params
  if (locale !== LOCALE) notFound()
  return <TagPage locale={LOCALE} tag={decodeURIComponent(tag)} />
}
