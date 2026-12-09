import type { Locale } from '@/i18n/routing'

/**
 * Language-neutral topic → tag mapping.
 *
 * A "topic" is a curated interest area that gets a rich description on its
 * tag page (via `messages/{en,it,es}.json` under `topics.<id>`), independent of
 * whether any post carries that tag yet. This lets `/tags/<tag>` (and its IT
 * counterpart `/tag/<tag>`) render an editorial abstract before the first
 * article exists - see ADR-018.
 *
 * Reader-facing text (title, description) lives in `messages/{en,it,es}.json`,
 * per the site.ts convention: this file holds only structural data.
 */
export interface Topic {
  /** Stable id, also the key under `topics.<id>` in the message catalogs. */
  id: string
  /** The literal tag string used in post frontmatter, per locale. */
  tags: { en: string; it: string; es: string }
}

export const topics: Topic[] = [
  { id: 'musicTheory', tags: { en: 'music', it: 'musica', es: 'musica' } },
  { id: 'audiophile', tags: { en: 'audiophile', it: 'audiofilia', es: 'audiofilia' } },
  {
    id: 'personalFinance',
    tags: { en: 'personal-finance', it: 'finanza-personale', es: 'finanzas-personales' },
  },
  { id: 'gaming', tags: { en: 'gaming', it: 'videogiochi', es: 'videojuegos' } },
  { id: 'collecting', tags: { en: 'collecting', it: 'collezionismo', es: 'coleccionismo' } },
  { id: 'tutoring', tags: { en: 'teaching', it: 'ripetizioni', es: 'docencia' } },
  { id: 'psychology', tags: { en: 'psychology', it: 'psicologia', es: 'psicologia' } },
  {
    id: 'homeOptimization',
    tags: { en: 'home-optimization', it: 'ottimizzazione-domestica', es: 'optimizacion-domestica' },
  },
  { id: 'linux', tags: { en: 'linux', it: 'linux', es: 'linux' } },
  {
    id: 'digitalEcosystem',
    tags: { en: 'digital-ecosystem', it: 'ecosistema-digitale', es: 'ecosistema-digital' },
  },
  { id: 'android', tags: { en: 'android', it: 'android', es: 'android' } },
  { id: 'threeDPrinting', tags: { en: '3d-printing', it: 'stampa-3d', es: 'impresion-3d' } },
  {
    id: 'dataAnalysis',
    tags: { en: 'data-analysis', it: 'analisi-dati', es: 'analisis-de-datos' },
  },
  { id: 'puzzles', tags: { en: 'puzzles', it: 'puzzle', es: 'rompecabezas' } },
  { id: 'educationTheory', tags: { en: 'education-theory', it: 'pedagogia', es: 'pedagogia' } },
  { id: 'songwriting', tags: { en: 'songwriting', it: 'songwriting', es: 'composicion' } },
]

/** Finds the topic whose tag (in this locale) matches the given raw tag string. */
export function getTopicByTag(locale: Locale, tag: string): Topic | undefined {
  return topics.find((topic) => topic.tags[locale] === tag)
}

/** Every tag string known in this locale: from posts (via caller) union topics. */
export function topicTags(locale: Locale): string[] {
  return topics.map((topic) => topic.tags[locale])
}
