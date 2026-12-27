import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

type Pin = { id: string, speakerId: string | null, quote: string }
type Scene = { id: string, involvedCharacterIds: string[], mentionedCharacterIds: string[], speechPins?: Pin[] }
type Character = { id: string, name: string, revealedAs?: { characterId: string, eventId: string } }
const book: { events: Scene[], characters: Character[] } = JSON.parse(
  readFileSync(new URL('../library/the-count-of-monte-cristo.pwk', import.meta.url), 'utf8')
)
const pins = book.events.flatMap(event => event.speechPins ?? [])
const character = (name: string) => book.characters.find(c => c.name === name)!

describe('The Count of Monte Cristo dialogue', () => {
  it('keeps unique anchors and links every speaker to the corresponding scene', () => {
    const ids = new Set(book.characters.map(c => c.id))
    expect(ids.size).toBe(137)
    expect(pins).toHaveLength(11818)
    expect(new Set(pins.map(p => p.id)).size).toBe(pins.length)
    expect(pins.filter(p => p.speakerId === null)).toHaveLength(86)
    for (const scene of book.events) {
      const cast = new Set([...scene.involvedCharacterIds, ...scene.mentionedCharacterIds])
      const invalid = scene.speechPins?.filter(p =>
        !p.quote.trim() || (p.speakerId !== null && (!ids.has(p.speakerId) || !cast.has(p.speakerId)))
      )
      expect(invalid ?? [], scene.id).toEqual([])
    }
  })

  it('switches from Andrea to Benedetto at the identity reveal', () => {
    const andrea = character('Andrea Cavalcanti')
    const reveal = andrea.revealedAs!
    expect(reveal.characterId).toBe(character('Benedetto').id)
    const boundary = book.events.findIndex(e => e.id === reveal.eventId)
    expect(boundary).toBeGreaterThan(0)
    const speakers = (events: Scene[]) => events.flatMap(e => e.speechPins?.map(p => p.speakerId) ?? [])
    const before = speakers(book.events.slice(0, boundary))
    const after = speakers(book.events.slice(boundary))
    expect(before).toContain(andrea.id)
    expect(before).not.toContain(reveal.characterId)
    expect(after).toContain(reveal.characterId)
    expect(after).not.toContain(andrea.id)
  })

  it('distinguishes the guests discussing the horses and preserves signed replies', () => {
    for (const [phrase, name] of [
      ['I have merely come from Cadiz', 'Edmond Dantès'],
      ['there are your horses!', 'Lucien Debray'],
      ['Fetch the glass of water and the decanter', 'Noirtier de Villefort'],
      ['I am very sorry for what you tell me', 'Prison Governor'],
    ]) {
      expect(pins.filter(p => p.quote.includes(phrase)).map(p => p.speakerId)).toEqual([character(name).id])
    }
  })
})
