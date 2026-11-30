import fs from 'node:fs'
import {describe, it, expect} from 'vitest'
// @ts-expect-error Source preservation and validation are Node modules.
import {sections, retained, countWords} from '../scripts/le-morte-darthur/source-text.mjs'
// @ts-expect-error Same reconstruction guard used at the CLI.
import {validateManuscript} from '../scripts/le-morte-darthur/validate-manuscript.mjs'

const load = () => JSON.parse(fs.readFileSync(new URL('../scripts/le-morte-darthur/manuscript-draft.pwk', import.meta.url),'utf8'))

describe('Everyman Malory complete manuscript import', () => {
  it('accepts the complete source and keeps the chapter split across volumes in order', () => {
    expect(validateManuscript(load())).toBe(true)
    const bookX = sections.filter((s: {book?:number}) => s.book === 10)
    expect(bookX).toHaveLength(88)
    expect(bookX[18]).toMatchObject({chapter:19, volume:1})
    expect(bookX[19]).toMatchObject({chapter:20, volume:2})
    expect(bookX[87]).toMatchObject({chapter:88, volume:2})
  })
  it('rejects a missing chapter instead of certifying a partial manuscript', () => {
    const w = load()
    w.chapters.splice(21,1)
    expect(() => validateManuscript(w)).toThrow()
  })
  it('rejects omitted, duplicated and reordered prose even when source containers exist', () => {
    for (const mutate of [
      (w:any) => { w.sceneTexts[5].text = '' },
      (w:any) => { w.sceneTexts[5].text += w.sceneTexts[5].text },
      (w:any) => { [w.chapters[5],w.chapters[6]] = [w.chapters[6],w.chapters[5]] },
    ]) {
      const w = load()
      mutate(w)
      // Keep metadata valid so the source comparison itself must catch loss.
      for (const text of w.sceneTexts) text.wordCount = countWords(text.text)
      expect(() => validateManuscript(w)).toThrow()
    }
  })
  it('retains the printed commentary and glossary while excluding later contributor annotations', () => {
    expect(sections.filter((s:{kind:string}) => s.kind !== 'narrative').map((s:{id:string}) => s.id))
      .toEqual(['rhys-introduction','rhys-notes','caxton-preface','glossary'])
    expect(retained).toContain('Both will also be found in Thomas Stephens’ Gododin, pp. 352–3;')
    expect(retained).toContain('Caxton me fieri fecit.')
    expect(retained).toContain('y-wis, certainly.')
    expect(retained).not.toContain('Wikisource contributor note')
  })
  it('restores the scanned capital T without modernizing the surrounding prose', () => {
    const balin = sections.find((s:{id:string}) => s.id === 'book-2-chapter-2').text
    expect(balin).toContain('speed right well. The damosel beheld the poor knight')
    expect(balin).not.toContain('speed right well. he damosel beheld the poor knight')
    expect(balin).toContain('worthiness, and good tatches, and good deeds')
  })
  it('removes the scan-verified stray word without dropping other sic-marked source words', () => {
    const gareth = sections.find((s:{id:string}) => s.id === 'book-7-chapter-7').text
    expect(gareth).toContain('maugre mine head: God would')
    expect(gareth).not.toContain('head:heed')
    const persant = sections.find((s:{id:string}) => s.id === 'book-7-chapter-13').text
    expect(persant).toContain('Sir Sasere his brother')
    expect(persant).toContain('none that pass that four above said')
    const drink = sections.find((s:{id:string}) => s.id === 'book-8-chapter-24').text
    expect(drink).toContain('Therefore, said Sir Tristram, I pray')
    expect(drink).not.toContain('Sir I Tristram')
  })
  it('restores opened volume-two readings while retaining printed oddities', () => {
    const hunt = sections.find((s:{id:string}) => s.id === 'book-10-chapter-53').text
    expect(hunt).toContain('and so the hart passed')
    expect(hunt).not.toContain('ad so the hart passed')
    const tomb = sections.find((s:{id:string}) => s.id === 'book-17-chapter-18').text
    expect(tomb).toContain('And so they led him unto a cave.')
    expect(tomb).not.toContain('And so thy led')
    const ship = sections.find((s:{id:string}) => s.id === 'book-17-chapter-2').text
    expect(ship).toContain('drove them through the sea in a marvellous place.')
    expect(ship).toContain('the lady took Galahad a fair child and rich;')
    expect(sections.find((s:{id:string}) => s.id === 'book-20-chapter-13').text).toContain('noised afroe the Pope')
    expect(sections.find((s:{id:string}) => s.id === 'book-21-chapter-9').text).toContain('had not your lord been')
  })
  it('rejects an orphan event even when all ordered source prose remains intact', () => {
    const w = load()
    w.events.push({...w.events[0], id:'orphan-scene', chapterId:'missing-source-chapter'})
    expect(() => validateManuscript(w)).toThrow('Orphaned scene')
  })
})
