import assert from 'node:assert/strict'
import {buildFinalCastAudit} from './build-final-cast-audit.mjs'

const decisions = [
  {
    identity: 'gareth', kind: 'person', name: 'Beaumains', relation: 'alias',
    witnesses: [
      ['book-7-chapter-1', 'Kay names the youth Beaumains', 'public-name'],
      ['book-7-chapter-5', 'The private disclosure of Gareth’s name', 'private-disclosure', ['launcelot']],
      ['book-7-chapter-30', 'The name written on the helm', 'public-disclosure'],
    ],
  },
  {
    identity: 'launcelot', kind: 'person', name: 'Le Chevaler Mal Fet', relation: 'alias',
    witnesses: [
      ['book-12-chapter-6', 'The name Le Chevaler Mal Fet given to Castor', 'alias-disclosure', ['castor-pelles-nephew']],
      ['book-12-chapter-8', 'Launcelot’s true name revealed', 'private-disclosure', ['percivale']],
    ],
  },
  {
    identity: 'arthur-attributed-hermitage-body', kind: 'body', name: 'Arthur', relation: 'uncertain-attribution',
    witnesses: [
      ['book-21-chapter-6', 'The hermit recounts the midnight burial', 'unidentified-body'],
      ['book-21-chapter-6', 'Bedivere identifies Arthur by inference and swoons', 'inference', ['bedevere']],
      ['book-21-chapter-11', 'Launcelot explains his grief and remorse', 'attribution', ['launcelot']],
    ],
  },
]

const audit = buildFinalCastAudit(undefined, {requireComplete: true})
const chapters = new Map(audit.chapters.map(chapter => [chapter.section, chapter.scenes]))
const reviewed = decisions.map(({witnesses, ...decision}) => ({
  ...decision,
  witnesses: witnesses.map(([chapter, title, event, people = []]) => {
    const scenes = chapters.get(chapter)
    const index = scenes?.findIndex(scene => scene.title === title) ?? -1
    assert.ok(index >= 0, `Missing identity witness: ${chapter} / ${title}`)
    const scene = scenes[index]
    const subject = scene.cast.find(row => row.kind === decision.kind && row.identity === decision.identity)
    assert.ok(subject, `Missing identity subject: ${chapter} / ${title}`)
    for (const person of people) {
      assert.ok(scene.cast.some(row => row.kind === 'person' && row.identity === person),
        `Missing participant ${person}: ${chapter} / ${title}`)
    }
    return {chapter, scene: index + 1, title, event, people,
      sourceSha256: scene.sourceSha256, evidence: subject.sourceEvidence}
  }),
}))

console.log(JSON.stringify({status: 'Identity review in progress', retainedSha256: audit.retainedSha256, reviewed}, null, 2))
