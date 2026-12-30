import type { Metadata } from 'next'
import { iconMetadata } from '@/config/icons'
import { siteConfig } from '@/config/site'

// With one root layout per locale there is no shared <html>, so the exported
// 404.html needs its own document. GitHub Pages serves it for every locale.
export const metadata: Metadata = {
  title: `404 - ${siteConfig.name}`,
  robots: { index: false },
  ...iconMetadata,
}

const inlineStyle = `
  body{font-family:Lato,"Segoe UI",system-ui,sans-serif;margin:0;padding:20vh 1.5rem;text-align:center;color:#172b45;background:#ffffff}
  h1{font-size:1.25rem;font-weight:500;margin:0 0 1rem}
  a{color:#2e4a7d;text-decoration:underline;text-underline-offset:3px}
`.trim()

export default function GlobalNotFound() {
  const base = siteConfig.basePath
  return (
    <html lang="en">
      <body>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: inline static styles */}
        <style dangerouslySetInnerHTML={{ __html: inlineStyle }} />
        <main>
          <h1>404 - Page not found</h1>
          <p>
            <a href={`${base}/en/`}>Go to the home page</a>
          </p>
          <p lang="it">
            Pagina non trovata. <a href={`${base}/it/`}>Vai alla pagina iniziale</a>
          </p>
          <p lang="es">
            Página no encontrada. <a href={`${base}/es/`}>Ir a la página de inicio</a>
          </p>
        </main>
      </body>
    </html>
  )
}
