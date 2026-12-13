import {readFileSync} from 'node:fs'
import {expect, it} from 'vitest'
import {inspectCatalogueFile} from '../contract/app'
import index from '../library/index.json'

it('ships the complete Malory text in four independently navigable series books', () => {
  const bytes = readFileSync(new URL('../library/le-morte-darthur.pwk', import.meta.url))
  const file = JSON.parse(bytes.toString('utf8'))
  const entry = index.entries.find(row => row.id === 'le-morte-darthur')
  const inspected = inspectCatalogueFile(file)
  expect(entry).toMatchObject({
    kind: 'series',
    worldId: 'le-morte-darthur-series',
    dataBytes: bytes.length,
    counts: inspected.counts,
  })
  expect(file.series.world.kind).toBe('series')
  expect(file.series.events).toEqual([])
  expect(inspected.books.map(book => [book.title, book.counts.chapters, book.counts.events])).toEqual([
    ['The Rise of Arthur', 104, 1222],
    ['The Knights of the Round Table', 253, 2521],
    ['The Quest of the Holy Grail', 76, 735],
    ['The Fall of Arthur', 74, 652],
  ])
  expect(file.books.map((book: {world: {seriesId: string; seriesIndex: number}}) => book.world))
    .toMatchObject([0, 1, 2, 3].map(seriesIndex => ({seriesId: entry?.worldId, seriesIndex})))

  const chapterIds = new Set<string>()
  const sceneIds = new Set<string>()
  const prose: string[] = []
  for (const book of file.books) {
    const localChapters = new Set<string>()
    for (const chapter of book.chapters) {
      expect(chapter.worldId).toBe(book.world.id)
      expect(chapterIds.has(chapter.id)).toBe(false)
      chapterIds.add(chapter.id)
      localChapters.add(chapter.id)
    }
    const texts = new Map<string, string>(book.sceneTexts.map((row: {eventId: string; text: string}) => [row.eventId, row.text]))
    expect(texts.size).toBe(book.events.length)
    for (const event of book.events) {
      expect(event.worldId).toBe(book.world.id)
      expect(localChapters.has(event.chapterId)).toBe(true)
      expect(sceneIds.has(event.id)).toBe(false)
      sceneIds.add(event.id)
      expect(texts.has(event.id)).toBe(true)
      prose.push(texts.get(event.id)!)
    }
  }
  expect(prose.join('')).toBe(readFileSync(new URL('../scripts/le-morte-darthur/retained-source.txt', import.meta.url), 'utf8'))
})
