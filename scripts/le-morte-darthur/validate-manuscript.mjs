import fs from 'node:fs'
import assert from 'node:assert/strict'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {sections, retained, extraction, manifest, sha256, countWords} from './source-text.mjs'
import {sourceCuts, validateSceneReview} from './scene-review.mjs'

export function validateManuscript(world) {
  validateSceneReview(sections)
  assert.equal(world.chapters.length, sections.length)
  const events = world.chapters.flatMap(chapter => world.events.filter(e => e.chapterId === chapter.id).sort((a,b) => a.sortOrder - b.sortOrder))
  assert.equal(events.length, world.events.length, 'Orphaned scene outside the source chapter order')
  assert.equal(new Set(events.map(e => e.id)).size, events.length)
  assert.equal(world.sceneTexts.length, events.length)
  const texts = events.map(event => {
    const found = world.sceneTexts.filter(t => t.eventId === event.id)
    assert.equal(found.length, 1, event.id)
    assert.equal(found[0].wordCount, countWords(found[0].text), event.id)
    return found[0].text
  })
  assert.equal(texts.join(''), retained, 'Complete source must reconstruct in chapter/scene order')
  for (const [i, section] of sections.entries()) {
    const chapter = world.chapters[i]
    assert.equal(chapter.id, `morte-${section.id}`)
    assert.equal(chapter.title, section.title, `Source heading: ${section.id}`)
    const text = events.flatMap((event, j) => event.chapterId === chapter.id ? [texts[j]] : []).join('')
    assert.equal(text, section.text, section.id)
    const cuts = sourceCuts(section)
    const chapterEvents = events.filter(e => e.chapterId === chapter.id)
    assert.ok(chapterEvents.length, `Missing source scenes: ${section.id}`)
    assert.equal(chapterEvents.length, cuts.length, `Stale scene plan: ${section.id}`)
    for (const [j, event] of chapterEvents.entries()) {
      const sceneText = world.sceneTexts.find(t => t.eventId === event.id).text
      assert.equal(sceneText, section.text.slice(cuts[j].offset, cuts[j+1]?.offset ?? section.text.length), `Stale source cut: ${event.id}`)
    }
  }
  return true
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const world = JSON.parse(fs.readFileSync(new URL('./manuscript-draft.pwk', import.meta.url)))
  validateManuscript(world)
  const audit = {
    status:'EXACT RECONSTRUCTION OF PINNED EXTRACTION PASSED; scan comparison, scenes, world, art and application QA remain separate gates',
    edition:manifest.edition, sourceFiles:manifest.files.map(f => ({file:f.file, sha256:f.sha256})),
    retainedSha256:sha256(retained), sourceSections:sections.length, narrativeBooks:21, narrativeChapters:503,
    words:countWords(retained), narrativeWords:sections.filter(s => s.kind === 'narrative').reduce((n,s) => n + countWords(s.text),0),
    paragraphBlocks:sections.reduce((n,s) => n + s.blocks.length,0), bookChapterCounts:extraction.bookChapterCounts,
    sections:sections.map(s => ({id:s.id, kind:s.kind, title:s.title, book:s.book, chapter:s.chapter,
      words:countWords(s.text), blocks:s.blocks.length, sha256:sha256(s.text)})),
  }
  fs.writeFileSync(new URL('./SOURCE_AUDIT.json', import.meta.url), JSON.stringify(audit, null, 2) + '\n')
  console.log(JSON.stringify({...audit, sourceFiles:undefined, sections:undefined}, null, 2))
}
