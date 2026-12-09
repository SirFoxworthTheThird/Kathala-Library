import { describe, it, expect } from 'vitest'
import { parseLibraryIndex } from '../contract/app'
// @ts-expect-error ESM script without declaration file
import { deriveEntryFields } from '../scripts/build-index.mjs'

describe('series catalogue contract and index derivation', () => {
  it('derives series metadata, reading-order books, aggregate counts, and preserves hand-authored book covers', () => {
    const parsedSeries = {
      type: 'series',
      series: {
        world: { id: 'salt-series', name: 'The Salt Chronicles', kind: 'series' },
        characters: [{ id: 'c1' }, { id: 'c2' }, { id: 'c3' }],
        locationMarkers: [{ id: 'l1' }, { id: 'l2' }],
      },
      books: [
        {
          world: { id: 'b2', name: 'Salt Two', seriesId: 'salt-series', seriesIndex: 2 },
          chapters: [{ id: 'ch2' }, { id: 'ch3' }],
          events: [{ id: 'e2' }, { id: 'e3' }, { id: 'e4' }],
          sceneTexts: [{ id: 'st2' }],
        },
        {
          world: { id: 'b1', name: 'Salt One', seriesId: 'salt-series', seriesIndex: 1 },
          chapters: [{ id: 'ch1' }],
          events: [{ id: 'e1' }],
          sceneTexts: [],
        },
      ],
    }

    const derived = deriveEntryFields(parsedSeries, {
      books: [
        { worldId: 'b1', title: 'Old Title', cover: 'library/salt/b1.webp' },
      ],
    })

    expect(derived).toEqual({
      kind: 'series',
      worldId: 'salt-series',
      counts: {
        characters: 3,
        chapters: 3,
        events: 4,
        locations: 2,
      },
      hasProse: true,
      books: [
        {
          worldId: 'b1',
          title: 'Salt One',
          cover: 'library/salt/b1.webp',
          counts: { chapters: 1, events: 1 },
          hasProse: false,
        },
        {
          worldId: 'b2',
          title: 'Salt Two',
          counts: { chapters: 2, events: 3 },
          hasProse: true,
        },
      ],
    })
  })

  it('validates series entries strictly in contract/app.ts parseLibraryIndex', () => {
    const valid = parseLibraryIndex({
      version: 1,
      entries: [
        {
          id: 'salt-chronicles',
          worldId: 'salt-series',
          kind: 'series',
          title: 'The Salt Chronicles',
          author: 'Test Author',
          blurb: 'Two journeys.',
          data: 'salt-chronicles.pwk',
          dataBytes: 1234,
          notice: 'Unofficial test fixture.',
          cover: 'library/salt/cover.webp',
          books: [
            { worldId: 'b1', title: 'Salt One', cover: 'library/salt/b1.webp', hasProse: true },
            { worldId: 'b2', title: 'Salt Two', hasProse: true },
          ],
        },
      ],
    })
    expect(valid.entries[0].kind).toBe('series')
    expect(valid.entries[0].books).toHaveLength(2)

    expect(() =>
      parseLibraryIndex({
        version: 1,
        entries: [
          {
            id: 'bad-series',
            worldId: 's1',
            kind: 'series',
            title: 'Bad',
            author: 'A',
            blurb: 'B',
            data: 'bad.pwk',
            dataBytes: 10,
            notice: 'Unofficial.',
            books: [],
          },
        ],
      }),
    ).toThrow(/missing books/)

    expect(() =>
      parseLibraryIndex({
        version: 1,
        entries: [
          {
            id: 'bad-book-cover',
            worldId: 's1',
            kind: 'series',
            title: 'Bad',
            author: 'A',
            blurb: 'B',
            data: 'bad.pwk',
            dataBytes: 10,
            notice: 'Unofficial.',
            books: [{ worldId: 'b1', title: 'One', cover: 'javascript:alert(1)' }],
          },
        ],
      }),
    ).toThrow(/invalid cover/)
  })
})
