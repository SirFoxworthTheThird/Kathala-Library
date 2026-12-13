import assert from 'node:assert/strict'

// The same shared collections Kathala writes to the bible of a series export.
const bibleKeys = new Set([
  'mapLayers', 'locationMarkers', 'characters', 'items', 'relationships', 'travelModes',
  'mapRoutes', 'mapRegions', 'mapAnnotations', 'loreCategories', 'lorePages', 'factions',
  'factionMemberships', 'factionRelationships', 'customFieldDefs', 'researchItems', 'successions',
])
const sceneKeys = new Set([
  'sceneTexts', 'characterSnapshots', 'itemPlacements', 'itemSnapshots', 'itemCustody',
  'relationshipSnapshots', 'characterMovements', 'locationSnapshots', 'mapRegionSnapshots',
  'writingLogs', 'sceneRevisions',
])

export function readingSeries(source) {
  const { readingVolumes, ...original } = source.world
  assert.equal(readingVolumes.length, 4)
  assert.equal(source.timelines.length, 1)
  const seriesId = 'le-morte-darthur-series'
  const {version, exportedAt} = source
  const byBook = readingVolumes.flatMap((volume, index) => {
    const first = index === 0 ? 1 : volume.firstChapter
    // Keep the prefatory text at the beginning and the glossary at the end.
    const last = index === readingVolumes.length - 1 ? source.chapters.at(-1).number : volume.lastChapter
    const id = index === 0 ? original.id : `le-morte-darthur-volume-${index + 1}`
    return [{ ...volume, first, last, id }]
  })
  const part = (world) => ({
    version, type: 'world', exportedAt, world: {...world, worldId: world.id},
    ...Object.fromEntries(Object.entries(source).filter(([, rows]) => Array.isArray(rows)).map(([key]) => [key, []])),
  })
  const series = part({...original, id: seriesId, kind: 'series'})
  const books = byBook.map((volume, seriesIndex) => part({
    ...original, id: volume.id, name: volume.title, description: `Volume ${seriesIndex + 1} of Le Morte d’Arthur, covering Caxton’s ${volume.sourceRange}.`,
    seriesId, seriesIndex,
  }))
  const byChapter = new Map()
  const byScene = new Map()
  for (const [index, book] of books.entries()) {
    const volume = byBook[index]
    const worldId = book.world.id
    const timelineId = `${worldId}-reading-order`
    const owned = row => ({...row, worldId})
    book.timelines = [{...owned(source.timelines[0]), id: timelineId}]
    book.chapters = source.chapters
      .filter(chapter => chapter.number >= volume.first && chapter.number <= volume.last)
      .map(chapter => {
        assert.ok(!byChapter.has(chapter.id))
        byChapter.set(chapter.id, book)
        return {...owned(chapter), timelineId}
      })
  }
  assert.equal(byChapter.size, source.chapters.length, 'Every source section must have one volume')
  for (const event of source.events) {
    const book = byChapter.get(event.chapterId)
    assert.ok(book, event.id)
    byScene.set(event.id, book)
    book.events.push({...event, worldId: book.world.id, timelineId: book.timelines[0].id})
  }

  const factBook = new Map()
  for (const fact of source.knowledgeFacts) {
    const book = byScene.get(fact.originEventId ?? fact.readerLearnsAtEventId)
    assert.ok(book, fact.id)
    if (fact.readerLearnsAtEventId) assert.equal(byScene.get(fact.readerLearnsAtEventId), book, fact.id)
    book.knowledgeFacts.push({...fact, worldId: book.world.id})
    factBook.set(fact.id, book)
  }
  for (const reveal of source.knowledgeReveals) {
    const book = byScene.get(reveal.eventId)
    assert.ok(book, reveal.id)
    assert.equal(book, factBook.get(reveal.factId), reveal.id)
    book.knowledgeReveals.push({...reveal, worldId: book.world.id})
  }
  for (const [key, rows] of Object.entries(source)) {
    if (!Array.isArray(rows) || rows.length === 0) continue
    if (bibleKeys.has(key)) {
      series[key] = rows.map(row => ({...row, worldId: seriesId}))
    } else if (sceneKeys.has(key)) {
      for (const row of rows) {
        const book = byScene.get(row.eventId)
        assert.ok(book, `${key}: ${row.id}`)
        book[key].push({...row, worldId: book.world.id})
      }
    } else {
      assert.ok(['timelines', 'chapters', 'events', 'blobs', 'knowledgeFacts', 'knowledgeReveals', 'plotThreads', 'motifs'].includes(key), `Unassigned collection: ${key}`)
    }
  }

  for (const book of books) {
    const worldId = book.world.id
    for (const [key, field] of [['plotThreads', 'threadIds'], ['motifs', 'motifIds']]) {
      const used = new Set(book.events.flatMap(event => event[field]))
      const localIds = new Map()
      book[key] = source[key].filter(row => used.has(row.id)).map(row => {
        const id = `${row.id}-v${book.world.seriesIndex + 1}`
        localIds.set(row.id, id)
        const own = {...row, id, worldId}
        if (key === 'plotThreads' && byScene.get(own.resolvedEventId) !== book) own.resolvedEventId = null
        return own
      })
      assert.equal(localIds.size, used.size)
      for (const event of book.events) event[field] = event[field].map(id => localIds.get(id))
    }
  }
  const blobs = source.blobs.map(blob => ({...blob, worldId: seriesId}))
  const cover = source.blobs.find(blob => blob.id === original.coverImageId)
  assert.ok(cover)
  for (const book of books) {
    // An individually extracted book still has a cover, using the same linked image.
    const id = `${book.world.id}-cover`
    book.world.coverImageId = id
    blobs.push({...cover, id, worldId: book.world.id})
  }
  return {version, type: 'series', exportedAt, series, books, blobs}
}
