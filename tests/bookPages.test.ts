import { afterEach, describe, expect, it } from 'vitest'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { bookPage, buildBookPages, indexPage, openUrl, openingOf, pageUrl, pagedEntries, sitemap } from '../scripts/book-pages.mjs'

/*
  The book pages tell a search engine what a book is without telling a reader
  what happens in it (scripts/book-pages.mjs). These hold that to every book
  that gets a page, and to the books where it is hardest.
*/

const root = path.resolve(__dirname, '..')
const catalogue = JSON.parse(fs.readFileSync(path.join(root, 'library/index.json'), 'utf8'))
const entries = pagedEntries(catalogue)
const worldOf = (entry: { data: string }) => JSON.parse(fs.readFileSync(path.join(root, 'library', entry.data), 'utf8'))
const byId = (id: string) => entries.find((e: { id: string }) => e.id === id)!

interface Event { id: string; chapterId: string; involvedCharacterIds?: string[]; povCharacterId?: string | null; locationMarkerId?: string | null }
interface World {
  chapters: { id: string; number: number; title?: string }[]
  events: Event[]
  characters: { id: string; name: string; description?: string; nameChanges?: { eventId: string; name: string }[] }[]
  locationMarkers?: { id: string; name: string }[]
}

describe('which books get a page', () => {
  it('every single book with prose, and none without', () => {
    type Entry = { id: string; hasProse?: boolean; kind?: string }
    const withProse = catalogue.entries.filter((e: Entry) => e.hasProse && e.kind !== 'series').map((e: Entry) => e.id)
    expect(entries.map((e: Entry) => e.id).sort()).toEqual(withProse.sort())
    // A series is left out for now: Le Morte d'Arthur's one page would have several openings to name.
    expect(catalogue.entries.some((e: Entry) => e.hasProse && e.kind === 'series')).toBe(true)
    // Presence and absence both: the shelf has books in copyright, and they are left out.
    expect(catalogue.entries.some((e: { hasProse?: boolean }) => !e.hasProse)).toBe(true)
    expect(entries.length).toBeGreaterThan(40)
  })
})

describe('a page names nothing past the opening', () => {
  const books = entries.map((entry: { id: string; data: string }) => ({ entry, world: worldOf(entry) as World }))

  it('names the people and places of one chapter, the first anyone appears in, for every book', () => {
    for (const { entry, world } of books) {
      const opening = openingOf(world)
      expect(opening, entry.id).not.toBeNull()
      expect(opening.people.length, `${entry.id} names somebody`).toBeGreaterThan(0)
      const chapter = world.chapters.find((c) => c.number === opening.chapter)!
      const events = world.events.filter((e) => e.chapterId === chapter.id)
      const placeNames = new Set(events.map((e) => world.locationMarkers?.find((m) => m.id === e.locationMarkerId)?.name).filter(Boolean))
      for (const place of opening.places) expect(placeNames.has(place), `${entry.id}: ${place}`).toBe(true)
      // No earlier chapter has anybody in it: this is the opening, not a later chapter.
      const earlier = world.chapters.filter((c) => c.number < opening.chapter).map((c) => c.id)
      expect(world.events.some((e) => earlier.includes(e.chapterId) && ((e.involvedCharacterIds ?? []).length || e.povCharacterId)), entry.id).toBe(false)
    }
  })

  it('passes over front matter to the story', () => {
    // Ivanhoe opens on a title page, an introduction and a dedication, with nobody in them.
    expect(openingOf(worldOf(byId('ivanhoe'))).chapter).toBeGreaterThan(1)
    expect(openingOf(worldOf(byId('dracula'))).chapter).toBe(1)
  })

  it('calls each person what the book calls them by the end of that chapter', () => {
    // Griffin is "The Stranger" until he is unmasked; the page must not say who he is.
    const invisible = bookPage(byId('the-invisible-man'), openingOf(worldOf(byId('the-invisible-man'))))
    expect(invisible).toContain('<li>The Stranger</li>')
    expect(invisible).not.toContain('Griffin')
    // And a name that comes later is not used early: Jo is Jo March, not Jo Bhaer.
    const women = bookPage(byId('little-women'), openingOf(worldOf(byId('little-women'))))
    expect(women).toContain('<li>Jo March</li>')
    expect(women).not.toContain('Bhaer')
  })

  it('carries no character description and no chapter title', () => {
    for (const { entry, world } of books) {
      const html = bookPage(entry, openingOf(world))
      for (const c of world.characters) {
        if (c.description && c.description.length > 20) expect(html, `${entry.id}: ${c.name}`).not.toContain(c.description)
      }
      // A chapter titled as the book is (the Hound's fourteenth) says nothing the catalogue does not.
      const own = `${entry.title} ${entry.blurb} ${entry.notice}`
      for (const c of world.chapters) {
        if (c.title && c.title.length > 25 && !own.includes(c.title)) expect(html, `${entry.id}: chapter ${c.number}`).not.toContain(c.title)
      }
    }
  })
})

describe('what a page says about itself', () => {
  it('names its kathala.net address, and opens its book in the app', () => {
    const dracula = byId('dracula')
    const html = bookPage(dracula, openingOf(worldOf(dracula)))
    expect(html).toContain(`<link rel="canonical" href="${pageUrl('dracula')}">`)
    expect(pageUrl('dracula')).toBe('https://kathala.net/books/dracula/')
    expect(html).toContain(`href="${openUrl('dracula')}"`)
    expect(openUrl('dracula')).toBe('https://kathala.net/#/open/dracula')
    const data = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)![1])
    expect(data).toMatchObject({ '@type': 'Book', name: 'Dracula', author: { name: 'Bram Stoker' }, url: pageUrl('dracula') })
  })

  it('escapes what the catalogue says', () => {
    const html = bookPage({ id: 'x', title: 'Fish & <Chips>', author: 'A', blurb: 'b', notice: 'n' }, null)
    expect(html).toContain('<h1>Fish &amp; &lt;Chips&gt;</h1>')
    expect(html).not.toContain('<Chips>')
  })

  it('lists every page in the sitemap, and links every page from the index', () => {
    const map = sitemap(entries)
    const index = indexPage(entries)
    for (const e of entries) {
      expect(map).toContain(`<loc>${pageUrl(e.id)}</loc>`)
      expect(index).toContain(`href="${pageUrl(e.id)}"`)
    }
    expect(map).toContain('<loc>https://kathala.net/books/</loc>')
  })
})

describe('building them', () => {
  const made: string[] = []
  afterEach(() => made.splice(0).forEach((d) => fs.rmSync(d, { recursive: true, force: true })))

  it('writes a page per book, the index and the sitemap, and nothing stale', () => {
    const out = fs.mkdtempSync(path.join(os.tmpdir(), 'kathala-books-'))
    made.push(out)
    fs.mkdirSync(path.join(out, 'books/retired-book'), { recursive: true })
    expect(buildBookPages(root, out)).toBe(entries.length)
    for (const e of entries) expect(fs.existsSync(path.join(out, 'books', e.id, 'index.html')), e.id).toBe(true)
    expect(fs.existsSync(path.join(out, 'books/index.html'))).toBe(true)
    expect(fs.existsSync(path.join(out, 'books/sitemap.xml'))).toBe(true)
    expect(fs.existsSync(path.join(out, 'books/retired-book'))).toBe(false)
  })
})
