import { ChevronRight } from 'lucide-react'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { ContentLanguageNotice } from '@/components/ContentLanguageNotice'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Logo } from '@/components/Logo'
import { Newsletter } from '@/components/Newsletter'
import { PostsArchiveTree } from '@/components/PostsArchiveTree'
import { SectionTitle } from '@/components/SectionTitle'
import { bio } from '@/config/bio'
import { siteConfig } from '@/config/site'
import { contentLocale, isLocale, localeTargets } from '@/i18n/routing'
import { getAllPosts } from '@/lib/posts'

type Params = Promise<{ locale: string }>

export default async function HomePage({ params }: { params: Params }) {
  const { locale } = await params
  if (!isLocale(locale)) return null
  setRequestLocale(locale)

  const t = await getTranslations()
  const posts = await getAllPosts(locale)

  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-4 sm:px-6">
      <Header targets={localeTargets((l) => `/${l}`)} />

      <main id="main-content" className="flex-1 pb-24 pt-12 sm:pt-20">
        <section className="mb-16 flex flex-col-reverse items-center gap-7 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <div className="text-center sm:text-left">
            <Logo />
            <p className="mt-6 max-w-prose font-display text-lg italic text-ink/75">
              {t('site.tagline')}
            </p>
          </div>
          {/* Portrait beside the tagline - plain rounded image (as before).
              basePath is prefixed manually because a plain <img> on static
              export doesn't get it the way next/image/Link do. */}
          <img
            src={`${siteConfig.basePath}/images/alessio.jpg`}
            alt={siteConfig.authorName}
            width={900}
            height={1200}
            className="w-40 shrink-0 rounded-lg sm:w-48"
          />
        </section>

        <section className="mb-20">
          {/* The bio is wrapped in a native <details> (no client JS): collapsed
              on arrival, the section heading doubles as the toggle. */}
          <details className="disclosure">
            <summary className="mb-6 flex items-center gap-3">
              <ChevronRight className="disclosure__chev h-4 w-4 shrink-0 text-muted" aria-hidden />
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.04em] text-ink">
                {t('home.sectionAbout')}
              </h2>
              <span aria-hidden className="h-px flex-1 bg-rule" />
            </summary>
            {/* Spanish shows the English bio, marked as English (ADR-022). */}
            <div
              lang={contentLocale(locale)}
              className="space-y-5 text-justify leading-relaxed text-ink/90 hyphens-auto"
            >
              {bio[contentLocale(locale)].map((para) => (
                <p key={para.id}>{para.text}</p>
              ))}
            </div>
          </details>
        </section>

        <section>
          <SectionTitle>{t('home.sectionWritings')}</SectionTitle>
          <ContentLanguageNotice locale={locale} />
          <PostsArchiveTree posts={posts} />
        </section>

        <Newsletter />
      </main>

      <Footer />
    </div>
  )
}
