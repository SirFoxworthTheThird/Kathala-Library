import { readLibraryWorldSources } from './library-world-sources.mjs'
import { describe, it, expect } from 'vitest'
// The same gate the revision scripts use, so the rule and the fixes cannot drift apart.
import { readerTexts, sortKeys, firstSeen } from '../scripts/lib/reader-gate.mjs'

/**
 * Names over the book (EX-405, EX-409).
 *
 * A character can be called different things at different points
 * (`nameChanges`: from a scene, the book calls them something else) and learn
 * aliases partway through (`aliasesFrom`: an alias is known only from a scene).
 * A reader sees the name in effect where they are, and only the aliases learned
 * by then. Eighteen worlds use them: the stranger who becomes the Invisible Man
 * and then Griffin, Laura Fairlie who becomes Lady Glyde, the Opera Ghost who
 * turns out to be Erik.
 *
 * The schedule only helps if nothing else says the name first. The Invisible
 * Man's world called him Griffin in forty texts a reader saw before he gives
 * the name in chapter 17; A Tale of Two Cities named the Evrémondes in twenty
 * places Dickens keeps nameless until Book Two's end. So the rule here: a name a
 * character is given after they first appear does not occur in any text a
 * reader sees before it is given. A name the book's own title gives is no
 * secret — the Count of Monte Cristo — and is not held to it.
 */

const worldFiles = readLibraryWorldSources()
const catalogue = JSON.parse(
  (import.meta.glob('../library/index.json', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>)['../library/index.json'],
) as { entries: Array<{ data: string; title: string }> }

interface Character {
  id: string
  name: string
  aliases?: string[]
  nameChanges?: Array<{ eventId: string; name: string }>
  aliasesFrom?: Array<{ alias: string; eventId: string }>
}
interface World {
  world: { description?: string }
  characters?: Character[]
  events?: Array<{ id: string }>
  [table: string]: unknown
}

const books = Object.entries(worldFiles).map(([path, text]) => {
  const file = path.slice(path.lastIndexOf('/') + 1)
  return {
    book: file.replace('.pwk', ''),
    title: catalogue.entries.find((e) => e.data === file)?.title ?? '',
    w: JSON.parse(text) as World,
  }
})

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const maloryContextualNames: Record<string, readonly string[]> = {
  // Book VII names Arnold’s brother Gauter of Cornwall. Gaunter belongs to a different family.
  'Gaunter/Gauter': [
    'morte-relationship-arnold-gauter-cornwall.description',
    'morte-book-7-chapter-28-source-3.title',
    'morte-book-7-chapter-26-source-10-morte-character-arnold-cornwall.statusNotes',
    'morte-book-7-chapter-28-source-3-morte-character-gauter-cornwall.statusNotes',
  ],
  // The Book IX references belong to Pellounes’s son, Persides of Bloise.
  'Persides in the Corbin adventures/Persides': [
    'morte-relationship-pellounes-persides-bloise.description',
    'morte-book-9-chapter-26-source-6.title',
    'morte-book-9-chapter-26-source-7.title',
    'morte-book-9-chapter-27-source-4.title',
    'morte-book-9-chapter-29-source-3.title',
    'morte-book-9-chapter-26-source-6-morte-character-pellounes-persides-return-messenger.statusNotes',
    'morte-book-9-chapter-27-source-morte-character-tristram.statusNotes',
    'morte-book-9-chapter-27-source-2-morte-character-tristram.statusNotes',
    'morte-book-9-chapter-27-source-3-morte-character-palamides.statusNotes',
    'morte-book-9-chapter-27-source-3-morte-character-tristram.statusNotes',
    'morte-book-9-chapter-29-source-2-morte-character-tristram.statusNotes',
    'morte-book-9-chapter-31-source-13-morte-character-gouvernail.statusNotes',
    'morte-book-9-chapter-33-source-10-morte-character-tristram.statusNotes',
  ],
  // Percivale’s sister names Mordrains in an account of Nacien before the later encounter.
  'Evelake/Mordrains': [
    'morte-book-17-chapter-4-source-7.title',
    'morte-book-17-chapter-4-source-8.title',
  ],
}

describe('names over the book', () => {
  it('are used, so the rules below are about something', () => {
    const scheduled = books.flatMap(({ book, w }) => (w.characters ?? [])
      .flatMap((c) => [
        ...(c.nameChanges ?? []).map((n) => `${book}: ${c.name} → ${n.name}`),
        ...(c.aliasesFrom ?? []).map((a) => `${book}: ${c.name} + ${a.alias}`),
      ]))
    // One from each kind of book this rule was written against.
    expect(scheduled).toEqual(expect.arrayContaining([
      'the-invisible-man: Griffin → Griffin',
      'the-woman-in-white: Laura Fairlie → Lady Glyde',
      'the-fellowship-of-the-ring: Aragorn → Strider',
      'the-fellowship-of-the-ring: Aragorn + Elessar',
      'neuromancer: Armitage + Colonel Willis Corto',
      'a-tale-of-two-cities: Charles Darnay + Charles Evrémonde',
      'the-hound-of-the-baskervilles: Jack Stapleton + Rodger Baskerville',
      'the-scarlet-pimpernel: Sir Percy Blakeney + The Scarlet Pimpernel',
      'journey-to-the-west: Sun Wukong → The Handsome Monkey King',
      'dracula: Lucy Westenra + The Bloofer Lady',
    ]))
  })

  it('name scenes the world contains, and aliases it lists', () => {
    const wrong: string[] = []
    for (const { book, w } of books) {
      const key = sortKeys(w)
      for (const c of w.characters ?? []) {
        const scenes = new Set<string>()
        for (const n of c.nameChanges ?? []) {
          if (!key.has(n.eventId)) wrong.push(`${book}: ${c.name} → ${n.name} at missing scene ${n.eventId}`)
          if (scenes.has(n.eventId)) wrong.push(`${book}: ${c.name} has two name changes at ${n.eventId}`)
          scenes.add(n.eventId)
        }
        for (const a of c.aliasesFrom ?? []) {
          if (!key.has(a.eventId)) wrong.push(`${book}: ${c.name} + ${a.alias} at missing scene ${a.eventId}`)
          if (!(c.aliases ?? []).includes(a.alias)) wrong.push(`${book}: ${c.name} learns "${a.alias}", which is not among their aliases`)
        }
      }
    }
    expect(wrong).toEqual([])
  })

  it('never shows a name before the book gives it', () => {
    const early: string[] = []
    let checked = 0
    for (const { book, title, w } of books) {
      const key = sortKeys(w)
      const met = firstSeen(w)
      const tables = new Map<string, Map<unknown, Record<string, unknown>>>()
      const texts = readerTexts(w).map((text: { table: string; id: string; field: string; from?: number }) => {
        let rows = tables.get(text.table)
        if (!rows) {
          rows = new Map(((w[text.table] as Array<Record<string, unknown>>) ?? []).map(row => [row.id, row]))
          tables.set(text.table, rows)
        }
        return {...text, value: rows.get(text.id)?.[text.field]}
      })
      const later: Array<{ who: string; name: string; at: number }> = []
      for (const c of w.characters ?? []) {
        const first = met.get(c.id) ?? -Infinity
        const known = new Set([c.name.toLowerCase()])
        for (const n of c.nameChanges ?? []) {
          const name = n.name.toLowerCase()
          if (!known.has(name)) later.push({ who: c.name, name: n.name, at: key.get(n.eventId)! })
          known.add(name)
        }
        for (const a of c.aliasesFrom ?? []) later.push({ who: c.name, name: a.alias, at: key.get(a.eventId)! })
        // A name in effect when the character is first met is how the reader meets them, not a reveal.
        for (let i = later.length - 1; i >= 0 && later[i].who === c.name; i--) if (!(later[i].at > first)) later.splice(i, 1)
      }
      for (const { who, name, at } of later) {
        if (title.toLowerCase().includes(name.toLowerCase())) continue
        const contextualNames = book === 'le-morte-darthur' ? maloryContextualNames[`${who}/${name}`] : undefined
        checked++
        const rx = new RegExp(`\\b${escape(name)}\\b`, 'i')
        if (rx.test(w.world.description ?? '')) early.push(`${book}: "${name}" (${who}) in the world description`)
        for (const t of texts) {
          if (t.from === undefined || t.from >= at) continue
          if (contextualNames?.includes(`${t.id}.${t.field}`)) continue
          if (typeof t.value === 'string' && rx.test(t.value)) early.push(`${book}: "${name}" (${who}) in ${t.table} ${t.id}.${t.field}`)
        }
      }
    }
    expect(checked).toBeGreaterThan(30)
    expect(early).toEqual([])
  })
})
