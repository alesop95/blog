# ADR-022 - Lo spagnolo come lingua dell'interfaccia, senza articoli propri

**Status**: Accepted · **Date**: 2026-12-09 · **Session**: #12 · **Extends**: ADR-003, ADR-006, ADR-018

## Context

Il CV del proprietario esce in tre lingue e la versione spagnola collega sedici interessi alle pagine dei temi del blog (ADR-018), che fino a oggi aveva due lingue. Il 2026-12-03 il proprietario ha deciso di aggiungere lo spagnolo; il 2026-12-07 ha fissato il perimetro: si traducono l'interfaccia e le sedici pagine dei temi, gli articoli restano in inglese e in italiano. Il codice dava per scontate due lingue: `otherLocale` restituiva «la lingua che non è questa», il selettore era un interruttore a due posizioni, i tag dei temi erano tipizzati `{ en, it }`.

## Decision

Il proprietario ha scelto il 2026-12-09 fra le opzioni presentate.

Lo spagnolo è una lingua dell'interfaccia (`routing.locales`), non dei contenuti (`contentLocales = ['en', 'it']`). `contentLocale('es')` vale `'en'`: ogni pagina spagnola che elenca articoli mostra gli articoli inglesi, con i collegamenti alla loro pagina inglese, e una riga che dice che gli articoli sono scritti in inglese e in italiano. Esistono in spagnolo la home, con la biografia inglese marcata `lang="en"`, l'indice dei temi `/es/temas`, le sedici pagine `/es/temas/<tag>` e l'archivio `/es/archivo`. Non esistono in spagnolo recensioni, serie, anno, strumenti, «ora», le pagine degli articoli e il feed: il piè di pagina spagnolo non li elenca, e dal selettore di lingua portano alla home spagnola.

Il selettore diventa a tre voci (EN · IT · ES) e riceve dalla pagina la stessa pagina in ogni lingua (`localeTargets`); una lingua senza quella pagina porta alla propria home. La sitemap dichiara gli alternati `hreflang` delle sedici pagine dei temi in tutte e tre le lingue e non dichiara pagine spagnole che non esistono. La ricerca in spagnolo cerca negli articoli inglesi.

I tag spagnoli dei temi sono in `src/config/topics.ts`; i segmenti sono `temas` e `archivo`.

## Consequences

- Il CV spagnolo collega `https://alesop95.github.io/blog/es/temas/<tag>`.
- Tradurre in futuro un articolo in spagnolo vuol dire aggiungere `es` a `contentLocales` e alle cartelle dei contenuti: le pagine di servizio sono già pronte, salvo i testi autorati di recensioni, strumenti e «ora».
- La biografia della home spagnola resta in inglese finché il proprietario non ne scrive una versione spagnola.
