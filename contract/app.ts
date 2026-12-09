/**
 * The parts of Kathala a shipped world has to agree with.
 *
 * These values are defined by the application, not here — a world cannot invent
 * a theme, and a catalogue cannot invent a field. They are restated in this
 * repository because the books are validated without the app present, and a
 * test that cannot name the rule cannot enforce it.
 *
 * **So this file can drift, and drift silently.** It is the one place in this
 * repository that is a copy of something else. When the app adds a theme or
 * changes the catalogue's shape, this has to follow, and nothing here will say
 * so. Treat a mismatch as a bug in this file first.
 *
 * Source of truth: `src/lib/themes.ts` and `src/lib/library.ts` in
 * SirFoxworthTheThird/Kathala.
 */

/** Theme ids the app defines, from `APP_THEMES` in `src/lib/themes.ts`. */
export const APP_THEME_IDS = [
  'default', 'fantasy', 'scifi', 'cyberpunk', 'horror', 'western', 'action',
  'noir', 'gothic', 'mystery', 'mythic', 'adventure', 'dystopian', 'historical',
  'cosy', 'paper', 'romance',
] as const

/**
 * How a theme id is written into a world record.
 *
 * The app applies it as a CSS class, so a world stores `theme-gothic` rather
 * than `gothic`; `default` stores nothing at all. A bare id matches no rule and
 * the book renders in the default slate with nothing saying why — which is
 * exactly what *Os Maias* did.
 */
export function themeClass(id: string): string | null {
  return id === 'default' ? null : `theme-${id}`
}

/** Every value a world's `theme` field is allowed to hold. */
export const KNOWN_THEME_CLASSES: ReadonlySet<string> = new Set(
  APP_THEME_IDS.map(themeClass).filter((c): c is string => !!c),
)

export interface LibrarySeriesBook {
  worldId: string
  title: string
  cover?: string
  counts?: { characters?: number; chapters?: number; events?: number; locations?: number }
  hasProse?: boolean
}

export interface LibraryEntry {
  id: string
  worldId: string
  kind?: 'series'
  books?: LibrarySeriesBook[]
  title: string
  author: string
  blurb: string
  data: string
  notice: string
  dataBytes: number
  images?: string
  imagesBytes?: number
  cover?: string
  counts?: { characters?: number; chapters?: number; events?: number; locations?: number }
  /**
   * Whether the world carries the book's text.
   *
   * Derived, never written by hand: `sceneTexts` is either there or it is not,
   * and it is the same question the app asks itself — `useHasProse` counts the
   * same rows — so the shelf and the opened world cannot disagree about which
   * books can be read.
   *
   * It is the sharpest division in the catalogue. Thirty-nine books hold the
   * complete public-domain text and can be read in the app; seven hold
   * structure only, because the novel is still in copyright or the world was
   * built as a reference rather than an edition. A reader looking for something
   * to read and a writer looking at how a world is put together want opposite
   * halves of that.
   *
   * Optional, because a catalogue published before this field existed has none,
   * and an app reading one must not conclude that every book lacks prose.
   */
  hasProse?: boolean
  /**
   * The oldest Kathala that can open this book, as `major.minor.patch`.
   *
   * Optional, and almost no book needs it. It exists because the books are
   * published independently of the app now: a desktop install from a year ago
   * fetches a catalogue written today. A book relying on something genuinely
   * new says so, and an app too old to give it tells the reader on the card
   * instead of importing into a world that silently lacks it.
   *
   * An app released before the field existed ignores it, so it protects only
   * versions that already know to look — which is why it was added before any
   * book needed it rather than when one did.
   */
  minAppVersion?: string
}

export interface LibraryIndex {
  version: number
  entries: LibraryEntry[]
}

/**
 * Reject a catalogue that is not the shape the app expects, rather than
 * shipping one it will half-render.
 *
 * Mirrors `parseLibraryIndex` in the app. The app keeps its own copy and should:
 * it is parsing a file fetched from a repository it does not control, so
 * checking the shape before rendering matters more after the split, not less.
 * The two are not duplication — the app asks "can I safely render this", and
 * this asks "is this fit to publish".
 */
export function parseLibraryIndex(raw: unknown): LibraryIndex {
  if (typeof raw !== 'object' || raw === null) throw new Error('Library index is not an object')
  const obj = raw as Record<string, unknown>
  if (typeof obj.version !== 'number') throw new Error('Library index is missing a version')
  if (!Array.isArray(obj.entries)) throw new Error('Library index is missing its entries')

  const entries = obj.entries.map((value, i) => {
    const e = value as Record<string, unknown>
    for (const field of ['id', 'worldId', 'title', 'author', 'blurb', 'data', 'notice'] as const) {
      if (typeof e[field] !== 'string' || !e[field]) {
        throw new Error(`Library entry ${i} is missing ${field}`)
      }
    }
    if (typeof e.dataBytes !== 'number') throw new Error(`Library entry ${i} is missing dataBytes`)
    if (e.hasProse !== undefined && typeof e.hasProse !== 'boolean') {
      throw new Error(`Library entry ${i} has a hasProse that is not a boolean`)
    }
    if (e.minAppVersion !== undefined && !/^\d+(\.\d+)*$/.test(String(e.minAppVersion).trim())) {
      // The app ignores a requirement it cannot read rather than hiding a book,
      // which is right at runtime and wrong here: publishing one means the
      // requirement silently does nothing.
      throw new Error(
        `Library entry ${i} has a minAppVersion that is not a version: ${JSON.stringify(e.minAppVersion)}`,
      )
    }
    if (e.cover !== undefined && !(typeof e.cover === 'string' && isAllowedCover(e.cover))) {
      throw new Error(`Library entry ${i} has a cover that is neither an absolute http(s) URL nor a path under library/`)
    }
    if (e.kind === 'series') {
      if (!Array.isArray(e.books) || e.books.length === 0) {
        throw new Error(`Library series entry ${i} is missing books`)
      }
      for (const [bIdx, rawBook] of e.books.entries()) {
        if (typeof rawBook !== 'object' || rawBook === null) {
          throw new Error(`Library series entry ${i} book ${bIdx} is invalid`)
        }
        const b = rawBook as Record<string, unknown>
        if (typeof b.worldId !== 'string' || !b.worldId) {
          throw new Error(`Library series entry ${i} book ${bIdx} is missing worldId`)
        }
        if (typeof b.title !== 'string' || !b.title) {
          throw new Error(`Library series entry ${i} book ${bIdx} is missing title`)
        }
        if (b.cover !== undefined && !(typeof b.cover === 'string' && isAllowedCover(b.cover))) {
          throw new Error(`Library series entry ${i} book ${bIdx} has an invalid cover`)
        }
        if (b.hasProse !== undefined && typeof b.hasProse !== 'boolean') {
          throw new Error(`Library series entry ${i} book ${bIdx} has a hasProse that is not a boolean`)
        }
      }
    } else if (e.kind !== undefined) {
      throw new Error(`Library entry ${i} has unknown kind: ${JSON.stringify(e.kind)}`)
    }
    return e as unknown as LibraryEntry
  })

  return { version: obj.version, entries }
}

/**
 * A cover is either somebody else's host or a file this repository ships.
 *
 * Checked for traversal explicitly rather than by resolving, because the value
 * is data from a file and the answer should not depend on where the document
 * happens to be.
 */
function isAllowedCover(cover: string): boolean {
  if (/^https?:\/\//i.test(cover)) return true
  if (!cover.startsWith('library/')) return false
  return !cover.includes('..') && !cover.includes('\\') && !/^[a-z][a-z0-9+.-]*:/i.test(cover)
}

export interface InspectedCatalogueBook {
  worldId: string
  title: string
  readingMode: boolean
  theme: string | null
  coverUrl: string | undefined
  counts: { chapters: number; events: number }
  hasProse: boolean
}

export interface InspectedCatalogueFile {
  kind: 'book' | 'series'
  worldId: string
  readingMode: boolean
  themes: Array<{ label: string; theme: string | null }>
  coverUrl: string | undefined
  counts: { characters: number; chapters: number; events: number; locations: number }
  sceneTexts: Array<{ eventId: string }>
  events: Array<{ id: string }>
  sceneRevisions: unknown[]
  hasProse: boolean
  books: InspectedCatalogueBook[]
}

/**
 * Normalize a parsed `.pwk` export — standalone world or `type: 'series'` —
 * into one inspection shape so catalogue and authoring validators check both
 * shapes through the same rules.
 */
export function inspectCatalogueFile(raw: Record<string, unknown>): InspectedCatalogueFile {
  const blobUrl = (blobs: Array<Record<string, unknown>>, coverId: unknown): string | undefined => {
    if (typeof coverId !== 'string' || !coverId) return undefined
    const found = blobs.find((b) => b.id === coverId)
    return typeof found?.url === 'string' ? found.url : undefined
  }

  if (raw.type === 'series' && raw.series && typeof raw.series === 'object' && Array.isArray(raw.books)) {
    const seriesPart = raw.series as Record<string, unknown>
    const seriesWorld = (seriesPart.world ?? {}) as Record<string, unknown>
    const allBlobs = [
      ...((raw.blobs ?? []) as Array<Record<string, unknown>>),
      ...((seriesPart.blobs ?? []) as Array<Record<string, unknown>>),
      ...((raw.books as Array<Record<string, unknown>>).flatMap((b) => (b.blobs ?? []) as Array<Record<string, unknown>>)),
    ]
    const orderedBooks = [...(raw.books as Array<Record<string, unknown>>)].sort((a, b) => {
      const aw = (a.world ?? {}) as Record<string, unknown>
      const bw = (b.world ?? {}) as Record<string, unknown>
      return Number(aw.seriesIndex ?? 0) - Number(bw.seriesIndex ?? 0)
    })

    const books: InspectedCatalogueBook[] = orderedBooks.map((bookPart) => {
      const bw = (bookPart.world ?? {}) as Record<string, unknown>
      const chapters = (bookPart.chapters ?? []) as unknown[]
      const events = (bookPart.events ?? []) as unknown[]
      const sceneTexts = (bookPart.sceneTexts ?? []) as unknown[]
      return {
        worldId: String(bw.id ?? ''),
        title: String(bw.name ?? ''),
        readingMode: bw.readingMode === true || (bw.readingMode === undefined && seriesWorld.readingMode === true),
        theme: typeof bw.theme === 'string' ? bw.theme : null,
        coverUrl: blobUrl(allBlobs, bw.coverImageId),
        counts: { chapters: chapters.length, events: events.length },
        hasProse: sceneTexts.length > 0,
      }
    })

    const sceneTexts = orderedBooks.flatMap((b) => (b.sceneTexts ?? []) as Array<{ eventId: string }>)
    const events = orderedBooks.flatMap((b) => (b.events ?? []) as Array<{ id: string }>)
    const sceneRevisions = orderedBooks.flatMap((b) => (b.sceneRevisions ?? []) as unknown[])
    const themes: Array<{ label: string; theme: string | null }> = [
      { label: String(seriesWorld.name ?? seriesWorld.id ?? 'series'), theme: typeof seriesWorld.theme === 'string' ? seriesWorld.theme : null },
      ...books.map((b) => ({ label: b.title || b.worldId, theme: b.theme })),
    ]

    return {
      kind: 'series',
      worldId: String(seriesWorld.id ?? ''),
      readingMode: seriesWorld.readingMode === true || (books.length > 0 && books.every((b) => b.readingMode)),
      themes,
      coverUrl: blobUrl(allBlobs, seriesWorld.coverImageId),
      counts: {
        characters: ((seriesPart.characters ?? []) as unknown[]).length,
        chapters: books.reduce((sum, b) => sum + b.counts.chapters, 0),
        events: books.reduce((sum, b) => sum + b.counts.events, 0),
        locations: ((seriesPart.locationMarkers ?? []) as unknown[]).length,
      },
      sceneTexts,
      events,
      sceneRevisions,
      hasProse: books.some((b) => b.hasProse),
      books,
    }
  }

  const world = (raw.world ?? {}) as Record<string, unknown>
  const blobs = (raw.blobs ?? []) as Array<Record<string, unknown>>
  const sceneTexts = (raw.sceneTexts ?? []) as Array<{ eventId: string }>
  const events = (raw.events ?? []) as Array<{ id: string }>
  const chapters = (raw.chapters ?? []) as unknown[]
  const characters = (raw.characters ?? []) as unknown[]
  const locationMarkers = (raw.locationMarkers ?? []) as unknown[]

  return {
    kind: 'book',
    worldId: String(world.id ?? ''),
    readingMode: world.readingMode === true,
    themes: [{ label: String(world.name ?? world.id ?? 'world'), theme: typeof world.theme === 'string' ? world.theme : null }],
    coverUrl: blobUrl(blobs, world.coverImageId),
    counts: {
      characters: characters.length,
      chapters: chapters.length,
      events: events.length,
      locations: locationMarkers.length,
    },
    sceneTexts,
    events,
    sceneRevisions: (raw.sceneRevisions ?? []) as unknown[],
    hasProse: sceneTexts.length > 0,
    books: [],
  }
}
