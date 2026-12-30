import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Lato, Roboto_Slab } from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { type ReactNode, ViewTransition } from 'react'
import { SkipLink } from '@/components/SkipLink'
import { ThemeProvider } from '@/components/ThemeProvider'
import { iconMetadata } from '@/config/icons'
import { siteConfig } from '@/config/site'
import { contentLocale, isLocale, routing } from '@/i18n/routing'
import './globals.css'

/* -------------------------------------------------------------------------- */
/*  Self-hosted fonts via next/font/google                                    */
/*  These are loaded only for locale-prefixed pages (not the root splash).    */
/* -------------------------------------------------------------------------- */

// The CV's typefaces: Roboto Slab for headings, Lato for text, so the blog
// and the CV read as the same author's (decision of 2026-12-09).
const robotoSlab = Roboto_Slab({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-slab',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-lato',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
})

/* -------------------------------------------------------------------------- */
/*  Static params for the [locale] segment                                    */
/* -------------------------------------------------------------------------- */

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

/* -------------------------------------------------------------------------- */
/*  Metadata (per locale)                                                     */
/* -------------------------------------------------------------------------- */

type Params = Promise<{ locale: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  const localTitle = `${siteConfig.name} - ${t('titleSuffix')}`

  return {
    ...iconMetadata,
    metadataBase: new URL(siteConfig.url),
    title: {
      default: localTitle,
      template: `%s - ${siteConfig.name}`,
    },
    description: t('description'),
    authors: [{ name: siteConfig.authorName }],
    creator: siteConfig.authorName,
    openGraph: {
      type: 'website',
      locale,
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.name,
      description: t('description'),
      // Absolute URL: Next does NOT apply basePath to metadata, and a bare
      // `/og/...` resolved against metadataBase would drop `/blog`. See ADR-004.
      images: [{ url: `${siteConfig.url}${siteConfig.ogImage}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      description: t('description'),
      images: [`${siteConfig.url}${siteConfig.ogImage}`],
    },
    // All alternates are absolute on purpose - see the openGraph note above.
    alternates: {
      canonical: `${siteConfig.url}/${locale}`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, `${siteConfig.url}/${l}`])),
      // Spanish has no feed of its own (ADR-022): it points to the English one.
      types: {
        'application/rss+xml': `${siteConfig.url}/${isLocale(locale) ? contentLocale(locale) : locale}/feed.xml`,
      },
    },
    robots: { index: true, follow: true },
  }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafd' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1626' },
  ],
  width: 'device-width',
  initialScale: 1,
}

/* -------------------------------------------------------------------------- */
/*  Locale layout - wraps in fonts + theme + i18n providers.                  */
/*  Root layout of the localized pages: `<html lang>` follows the locale.     */
/* -------------------------------------------------------------------------- */

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Params
}) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    // suppressHydrationWarning: next-themes sets the theme class before hydration.
    <html lang={locale} suppressHydrationWarning>
      <body>
        <div
          className={`${robotoSlab.variable} ${lato.variable} ${jetbrains.variable} min-h-dvh antialiased`}
        >
          <NextIntlClientProvider messages={messages}>
            <ThemeProvider>
              <SkipLink />
              {/* Gentle crossfade on route change (ADR-008). Route navigations are
                  React Transitions, so this activates automatically. */}
              <ViewTransition>{children}</ViewTransition>
            </ThemeProvider>
          </NextIntlClientProvider>
        </div>
      </body>
    </html>
  )
}
