import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { iconMetadata } from '@/config/icons'

/**
 * Root layout of the locale-detect splash at `/` only.
 *
 * The localized pages have their own root layout in [locale]/layout.tsx, so
 * their `<html lang>` follows the locale and the splash doesn't pay for fonts,
 * theme and i18n providers.
 */

export const metadata: Metadata = {
  title: 'Alessio Sopranzi',
  ...iconMetadata,
}

export default function SplashLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
