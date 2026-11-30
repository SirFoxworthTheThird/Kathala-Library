import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {buildFinalCastAudit} from './build-final-cast-audit.mjs'
import {validateManuscript} from './validate-manuscript.mjs'
import {sha256} from './source-text.mjs'

const world = JSON.parse(fs.readFileSync(new URL('./manuscript-draft.pwk', import.meta.url)))
validateManuscript(world)
const audit = buildFinalCastAudit(undefined, {requireComplete: true})
const drafts = new Map(world.sceneTexts.map(row => [row.eventId, row.text]))
const chapterEvents = new Map()
for (const event of world.events) {
  if (!chapterEvents.has(event.chapterId)) chapterEvents.set(event.chapterId, [])
  chapterEvents.get(event.chapterId).push(event)
}

const endpointIndex = new Map()
const scenes = audit.chapters.flatMap(chapter => {
  const events = chapterEvents.get(`morte-${chapter.section}`)
  assert.equal(events.length, chapter.scenes.length, chapter.section)
  return chapter.scenes.map((scene, index) => {
    const event = events[index]
    assert.equal(event.title, scene.title, event.id)
    assert.equal(sha256(drafts.get(event.id)), scene.sourceSha256, event.id)
    const cast = scene.cast.map(row => {
      if (row.endpoint !== null) {
        if (!endpointIndex.has(row.endpoint)) endpointIndex.set(row.endpoint, new Set())
        endpointIndex.get(row.endpoint).add(event.id)
      }
      return row
    })
    return {eventId: event.id, scope: scene.scope, cast}
  })
})

const endpoints = [...endpointIndex].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
  .map(([id, events]) => ({id, sceneIds: [...events]}))
// Parent sites group source locations without assigning geographic coordinates.
const siteGroups = [
  {name: 'Camelot', endpoints: ['camelot', 'camelot-pentecost-round-table-hall',
    'camelot-pentecost-minster', 'camelot-round-table', 'camelot-siege-perilous']},
  {name: 'Joyous Gard', endpoints: ['joyous-gard', 'joyous-gard-funeral-quire',
    'joyous-gard-funeral-quire-approach', 'joyous-gard-launcelot-burial']},
  {name: 'Hermitage near Glastonbury', endpoints: ['canterbury-bishop-glastonbury-refuge-chapel',
    'glastonbury-shared-hermitage-bedchamber']},
]
const grouped = siteGroups.flatMap(group => group.endpoints)
assert.equal(new Set(grouped).size, grouped.length, 'An endpoint belongs to multiple reviewed sites')
for (const endpoint of grouped) assert.ok(endpointIndex.has(endpoint), endpoint)

// Reveal a death at its first confirmation in the reading order. The same
// body may appear again at a vigil or burial without another state change.
const deaths = [
  ['gawaine', 'Gawaine dies and is buried at Dover castle', 'witnessed'],
  ['mordred', 'Mordred killed and Arthur mortally wounded', 'witnessed'],
  ['lucan', 'Lucan dies while helping lift Arthur', 'witnessed'],
  ['lionel', 'Lionel’s fatal search near London and the host’s departure', 'reported'],
  ['guenever', 'Guenever found dead half an hour before', 'discovered'],
  ['launcelot', 'Launcelot found dead', 'discovered'],
]
const ending = new Map(audit.chapters.slice(-13).flatMap(chapter =>
  chapter.scenes.map((scene, index) => [scene.title, {
    scene, event: chapterEvents.get(`morte-${chapter.section}`)[index],
  }])))
const fateReveals = deaths.map(([identity, title, mode]) => {
  const entry = ending.get(title)
  assert.ok(entry, title)
  const {scene, event} = entry
  const body = scene.cast.find(row => row.identity === identity && row.kind === 'body')
  assert.ok(body, `Missing evidence for ${identity} at ${event.id}`)
  if (mode === 'reported') {
    assert.ok(!scene.cast.some(row => row.identity === identity && row.kind === 'person'),
      `Report cannot create physical presence for ${identity}`)
  }
  return {identity, eventId: event.id, mode, isAlive: false, evidence: body.sourceEvidence}
})

const earlierDeaths = [
  ['hermel-daughter', 'morte-book-2-chapter-17-source-2'],
  ['hermel-daughter-garden-lover', 'morte-book-2-chapter-17-source-2'],
  ['breunor-pluere-wife', 'morte-book-8-chapter-25-source-8'],
  ['breunor-pluere', 'morte-book-8-chapter-26-source-4'],
  ['carados-dolorous-tower', 'morte-book-8-chapter-28-source-7'],
  ['tristram-mark-forest-second-brother', 'morte-book-8-chapter-32-source-9'],
  ['grip', 'morte-book-8-chapter-36-source-4'],
  ['orgulous-second-guardian', 'morte-book-9-chapter-3-source-10'],
  ['annowre-first-attacker', 'morte-book-9-chapter-15-source-8'],
  ['annowre', 'morte-book-9-chapter-15-source-9'],
  ['percivale-speaking-maiden', 'morte-book-10-chapter-23-source-7'],
  ['morgawse', 'morte-book-10-chapter-24-source-5'],
  ['alisander-companion-mark-informant', 'morte-book-10-chapter-35-source-9'],
  ['malgrin', 'morte-book-10-chapter-36-source-13'],
  ['goneries', 'morte-book-10-chapter-41-source-13'],
  ['archade', 'morte-book-10-chapter-43-source-5'],
  ['corsabrin', 'morte-book-10-chapter-47-source-11'],
  ['pellinore-widow-spending-squire', 'morte-book-11-chapter-11-source-4'],
  ['earl-hernox', 'morte-book-17-chapter-9-source-3'],
  ['meliagrance-first-wood-carter', 'morte-book-19-chapter-4-source-6'],
  ['herlews', 'morte-book-2-chapter-12-source-10'],
  ['herlews-guide-maiden', 'morte-book-2-chapter-16-source-2'],
  ['allardin-isles', 'morte-book-3-chapter-6-source-13'],
  ['pellinore-well-wounded-knight', 'morte-book-3-chapter-12-source-5'],
  ['pellinore-well-maiden', 'morte-book-3-chapter-12-source-5'],
  ['hontzlake', 'morte-book-3-chapter-12-source-14'],
  ['manassen-captor', 'morte-book-4-chapter-15-source-8'],
  ['morgan-mantle-delivery-maiden', 'morte-book-4-chapter-16-source-3'],
  ['taulurd', 'morte-book-4-chapter-25-source-16'],
  ['saint-michael-giant', 'morte-book-5-chapter-5-source-14'],
  ['peris-forest-savage', 'morte-book-6-chapter-10-source-5'],
  ['phelot', 'morte-book-6-chapter-16-source-13'],
  ['pedivere-wife', 'morte-book-6-chapter-17-source-6'],
  ['bendelaine', 'morte-book-7-chapter-31-source-7'],
  ['elizabeth-tristram-mother', 'morte-book-8-chapter-1-source-7'],
  ['nabon-noire', 'morte-book-8-chapter-39-source-10'],
  ['bersules', 'morte-book-10-chapter-7-source-7'],
  ['boudwin-mark-brother', 'morte-book-10-chapter-32-source-6'],
  ['bors-lionel-intervening-old-hermit', 'morte-book-16-chapter-15-source-3'],
  ['tintagil-chief-bridge-porter', 'morte-book-6-chapter-10-source-11'],
  ['tintagil-first-giant', 'morte-book-6-chapter-11-source'],
  ['tintagil-second-giant', 'morte-book-6-chapter-11-source-2'],
  ['sword-lady-of-lake', 'morte-book-2-chapter-3-source-6'],
  ['lanceor', 'morte-book-2-chapter-5-source-5'],
  ['colombe', 'morte-book-2-chapter-6-source-5'],
  ['garlon', 'morte-book-2-chapter-14-source-13'],
  ['garnish', 'morte-book-2-chapter-17-source-4'],
  ['abelleus', 'morte-book-3-chapter-11-source-6'],
  ['ettard', 'morte-book-4-chapter-23-source-4'],
  ['edward-red-castle', 'morte-book-4-chapter-27-source-7'],
  ['lucius', 'morte-book-5-chapter-8-source-12'],
  ['frol-out-isles', 'morte-book-8-chapter-41-source-5'],
  ['hemison', 'morte-book-9-chapter-42-source-2'],
  ['elias-sessoin', 'morte-book-10-chapter-30-source-11'],
  ['helius', 'morte-book-10-chapter-64-source-7'],
  ['goodewin', 'morte-book-11-chapter-11-source-11'],
  ['colgrevance', 'morte-book-16-chapter-16-source-3'],
  ['percivale-sister', 'morte-book-17-chapter-11-source-8'],
  ['galahad', 'morte-book-17-chapter-22-source-9'],
  ['percivale', 'morte-book-17-chapter-23-source-3'],
  ['meliagaunce', 'morte-book-19-chapter-9-source-10'],
  ['gareth', 'morte-book-20-chapter-8-source-7'],

  ['lot', 'morte-book-2-chapter-10-source-12'],
  ['perin-mountbeliard', 'morte-book-2-chapter-13-source-4'],
  ['balan', 'morte-book-2-chapter-18-source-17'],
  ['balin', 'morte-book-2-chapter-18-source-18'],
  ['accolon', 'morte-book-4-chapter-12-source-9'],
  ['gainus', 'morte-book-5-chapter-6-source-6'],
  ['galapas', 'morte-book-5-chapter-8-source-8'],
  ['ferant-spain', 'morte-book-5-chapter-11-source-3'],
  ['gherard-wales', 'morte-book-5-chapter-11-source-8'],
  ['marquis-moises-land', 'morte-book-5-chapter-11-source-9'],
  ['chestelaine-gawaine-ward', 'morte-book-5-chapter-11-source-10'],
  ['turquine', 'morte-book-6-chapter-9-source'],
  ['percard', 'morte-book-7-chapter-7-source-5'],
  ['linet-restored-night-knight', 'morte-book-7-chapter-22-source-6'],
  ['linet-restored-night-knight', 'morte-book-7-chapter-23-source-2'],
  ['marhaus', 'morte-book-8-chapter-8-source'],
  ['tawleas-giant', 'morte-book-9-chapter-19-source-10'],
  ['uwaine-les-avoutres-grail-return-role', 'morte-book-16-chapter-3-source-2'],
  ['mordrains', 'morte-book-17-chapter-18-source-3'],
  ['estorause', 'morte-book-17-chapter-22-source-2'],
  ['patrise', 'morte-book-18-chapter-3-source-4'],
  ['elaine-astolat', 'morte-book-18-chapter-19-source-11'],
  ['agravaine', 'morte-book-20-chapter-4-source-7'],
  ['colgrevance-final-ambush-role', 'morte-book-20-chapter-4-source-3'],
  ['aglavale', 'morte-book-20-chapter-8-source-6'],
  ['gaheris', 'morte-book-20-chapter-8-source-7'],
]
const namedDeaths = [
  ['morte-book-20-chapter-4-source-7', ['mador-de-la-porte', 'gingalin', 'meliot-logris',
    'petipase-winchelsea', 'galleron-galway', 'melion-mountain', 'astamore',
    'gromore-somir-joure', 'curselaine', 'florence-gawaine-son', 'lovel-gawaine-son']],
  ['morte-book-20-chapter-8-source-6', ['griflet', 'brandiles', 'tor', 'damas', 'priamus',
    'kay-de-stranges', 'driant', 'lambegus', 'bellangere-orgulous', 'gautere', 'gillemere',
    'reynold', 'hermind-hermance-brother', 'pertolepe', 'perimones']],
  ['morte-book-21-chapter-13-source-8', ['bors', 'ector-de-maris', 'blamore', 'bleoberis']],
]
for (const [eventId, identities] of namedDeaths) {
  for (const identity of identities) earlierDeaths.push([identity, eventId])
}
const scenesByEvent = new Map(scenes.map(scene => [scene.eventId, scene]))
for (const [identity, eventId] of earlierDeaths) {
  const scene = scenesByEvent.get(eventId)
  assert.ok(scene, eventId)
  const body = scene.cast.find(row => row.kind === 'body' && row.identity === identity)
  assert.ok(body, `Missing death evidence for ${identity} at ${eventId}`)
  fateReveals.push({identity, eventId, mode: 'witnessed', isAlive: false, evidence: body.sourceEvidence})
}

const custodyReveals = [
  ['Arthur orders Excalibur cast into the water', 'arthur', 'entrusted', 'bedevere'],
  ['Bedivere first hides the sword and lies', 'bedevere', 'concealed', null],
  ['The third journey and the hand receiving Excalibur', 'excalibur-water-receiving-hand', 'received', null],
].map(([title, witness, action, holder]) => {
  const {scene, event} = ending.get(title)
  const row = scene.cast.find(row => row.identity === witness)
  assert.ok(row, `Missing custody witness at ${event.id}`)
  if (holder) assert.ok(scene.cast.some(row => row.identity === holder), event.id)
  return {item: 'excalibur', eventId: event.id, action, holder, evidence: row.sourceEvidence}
})

const summary = {
  scenes: scenes.length,
  castRows: scenes.reduce((sum, scene) => sum + scene.cast.length, 0),
  endpoints: endpoints.length,
  groupedEndpoints: grouped.length,
  fateReveals: fateReveals.length,
  custodyReveals: custodyReveals.length,
  rowsWithoutEndpoint: scenes.reduce((sum, scene) =>
    sum + scene.cast.filter(row => row.endpoint === null).length, 0),
}
export const sceneStateReview = {retainedSha256: audit.retainedSha256, summary,
  siteGroups, fateReveals, custodyReveals, endpoints, scenes}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const output = process.argv.includes('--summary') ? summary : sceneStateReview
  console.log(JSON.stringify(output, null, 2))
}
