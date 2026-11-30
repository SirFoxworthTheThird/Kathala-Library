import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {rosterDecision} from './roster-decisions.mjs'
import {canonicalIdentity} from './cast-identities.mjs'
import {sceneStateReview} from './build-scene-state-review.mjs'

const fixture = process.argv[2]
assert.ok(fixture, 'Pass the preview PWK path')
const bytes = fs.readFileSync(fixture)
const world = JSON.parse(bytes)
const snapshotsByEvent = new Map()
for (const snapshot of world.characterSnapshots) {
  if (!snapshotsByEvent.has(snapshot.eventId)) snapshotsByEvent.set(snapshot.eventId, [])
  snapshotsByEvent.get(snapshot.eventId).push(snapshot)
}
const castByBook = new Map()
const missingByIdentity = new Map()
const editorialDecisions = []
for (const scene of sceneStateReview.scenes) {
  const book = Number(scene.eventId.match(/^morte-book-(\d+)-/)[1])
  if (!castByBook.has(book)) castByBook.set(book, {book, personWitnesses: 0, personSnapshots: 0, editorialDecisions: 0, scenes: 0})
  const row = castByBook.get(book)
  row.scenes++
  if (!['direct', 'summary'].includes(scene.scope)) continue
  const present = new Set((snapshotsByEvent.get(scene.eventId) ?? [])
    .filter(snapshot => snapshot.isAlive).map(snapshot => snapshot.characterId))
  for (const witness of scene.cast.filter(witness => witness.kind === 'person')) {
    row.personWitnesses++
    const identity = canonicalIdentity(witness.identity)
    if (present.has(`morte-character-${identity}`)) {
      row.personSnapshots++
    } else if (rosterDecision(witness.identity, scene.eventId)) {
      const noteId = 'morte-lore-' + rosterDecision(witness.identity, scene.eventId)
      assert.ok(world.lorePages.some(page => page.id === noteId), noteId)
      editorialDecisions.push({eventId: scene.eventId, sourceIdentity: witness.identity, noteId})
      row.editorialDecisions++
    } else {
      if (!missingByIdentity.has(identity)) missingByIdentity.set(identity, [])
      missingByIdentity.get(identity).push({eventId: scene.eventId, sourceIdentity: witness.identity})
    }
  }
}
const unmappedByEndpoint = new Map()
const unmappedByBook = new Map()
const mappedMarkers = new Set(world.locationMarkers.filter(marker => marker.mapLayerId).map(marker => marker.id))
const eventsById = new Map(world.events.map(event => [event.id, event]))
const sceneOnlyLocations = {mappedSceneCount: 0, unmappedSceneCount: 0, splitSceneCount: 0}
const reviewedUnpinnedEndpoints = [{
  eventId: 'morte-book-21-chapter-1-source-7',
  endpoint: 'mordred-bishop-pursuit',
  reason: 'The bishop’s refuge is named separately. The text gives no place where Mordred pursues him.',
}, {
  eventId: 'morte-book-21-chapter-1-source-9',
  endpoint: 'mordred-arthur-return-war-muster',
  reason: 'Writs go throughout the barony. No single reception or assembly site is supplied.',
}, {
  eventId: 'morte-book-21-chapter-3-source-2',
  endpoint: 'mordred-london-final-muster',
  reason: 'The host gathers from around London, Kent, Southsex and Surrey. No specific assembly point is given.',
}, {
  eventId: 'morte-book-21-chapter-8-source-2',
  endpoint: 'benwick-final-return-fleet-preparation',
  reason: 'The fleet is readied for England. No port or staging site is named.',
}, {
  eventId: 'morte-book-21-chapter-10-source-5',
  endpoint: 'launcelot-kin-final-england-search',
  reason: 'The kin search throughout England. No specific route or stop is supplied for this summary.',
}, {
  eventId: 'morte-book-21-chapter-13-source-5',
  endpoint: 'constantine-english-succession-court',
  reason: 'The election and restoration are narrated without naming a venue for the king.',
}, {
  eventId: 'morte-book-21-chapter-13-source-6',
  endpoint: 'constantine-english-succession-court',
  reason: 'Constantine wishes to retain the knights. No audience site is supplied.',
}, {
  eventId: 'morte-book-21-chapter-13-source-8',
  endpoint: 'final-four-knights-holy-land',
  reason: 'The preferred account names the Holy Land but gives no particular battlefield, death site or grave.',
}, {
  eventId: 'morte-book-20-chapter-2-source-4',
  endpoint: 'arthur-carlisle-overnight-hunt',
  reason: 'Arthur rides out to hunt and sends word that he will be away all night. No hunting ground or route is identified.',
}, {
  eventId: 'morte-book-20-chapter-7-source',
  endpoint: 'arthur-carlisle-hunt-return-report',
  reason: 'Mordred rides to Arthur and reports the fight. The passage does not place their meeting inside the castle or at a named place outside it.',
}, {
  eventId: 'morte-book-20-chapter-7-source-2',
  endpoint: 'arthur-carlisle-hunt-return-report',
  reason: 'Arthur replies during the same audience. Its venue remains unspecified.',
}, {
  eventId: 'morte-book-20-chapter-10-source-5',
  endpoint: 'arthur-joyous-gard-siege-muster',
  reason: "Summons go throughout England. The text gives no venue for the assembly before the army rides to Joyous Gard.",
}, {
  eventId: 'morte-book-20-chapter-13-source-11',
  endpoint: 'pope-peace-command-court',
  reason: "The Pope commissions the Bishop of Rochester. The text names no city or audience site.",
}, {
  eventId: 'morte-book-20-chapter-18-source-4',
  endpoint: 'benwick-patrimony',
  reason: "The passage summarizes provisioning across multiple towns and castles without naming a particular site.",
}, {
  eventId: 'morte-book-20-chapter-19-source-2',
  endpoint: 'mordred-english-regency',
  reason: "The passage records a grant of jurisdiction without locating Mordred or Guenever at the grant.",
}, {
  eventId: 'morte-book-20-chapter-19-source-3',
  endpoint: 'arthur-benwick-invasion-route',
  reason: "The army lands and advances across Launcelot’s lands. The text gives no named port or itinerary.",
}, {
  eventId: 'morte-book-19-chapter-1-source-6',
  endpoint: 'meliagrance-maying-ambush-preparation',
  reason: 'The passage describes the force Meliagrance readies but gives no assembly site. The later encounter has its own setting.',
}, {
  eventId: 'morte-book-19-chapter-13-source-4',
  endpoint: 'arthur-urre-lavaine-service-court',
  reason: 'Urre and Lavaine’s service is summarized alongside their adventures in many places, without a single venue.',
}, {
  eventId: 'morte-book-19-chapter-13-source-5',
  endpoint: 'arthur-affair-surveillance-court',
  reason: 'Agravaine’s repeated surveillance is summarized across days and nights without a specific scene or venue.',
}, {
  eventId: 'morte-book-18-chapter-8-source',
  endpoint: 'pinel-flight-to-own-country',
  reason: 'Pinel flees into his own country. The passage gives neither his destination by name nor the route of his flight.',
}, {
  eventId: 'morte-book-18-chapter-21-source',
  endpoint: 'christmas-court-jousts',
  reason: 'The narrator summarizes daily Christmas jousts without naming a particular field.',
}, {
  eventId: 'morte-book-18-chapter-21-source-2',
  endpoint: 'candlemas-tournament-planning-court',
  reason: 'The council names Westminster as the tournament venue but leaves the site of the council unspecified.',
}, {
  eventId: 'morte-book-18-chapter-21-source-4',
  endpoint: 'launcelot-bors-pre-candlemas-counsel',
  reason: 'Launcelot names the Windsor refuge he intends to visit but gives no location for his conversation with Bors.',
}, {
  eventId: 'morte-book-18-chapter-2-source-7',
  endpoint: 'launcelot-brasias-refuge-route',
  reason: 'Launcelot departs secretly. The passage gives no route and does not describe his arrival at the refuge.',
}, {
  eventId: 'morte-book-18-chapter-14-source-7',
  endpoint: 'arthur-london-return-road-counsel',
  reason: 'Arthur and Gawaine speak while returning toward London. The passage gives no landmark or distance from London for their conversation.',
}, {
  eventId: 'morte-book-17-chapter-19-source-2',
  endpoint: 'grail-three-reunion-crossroads',
  reason: 'The knights meet while travelling. The passage supplies no named landmark or relationship to a specific nearby site.',
}, {
  eventId: 'morte-book-17-chapter-19-source-3',
  endpoint: 'grail-three-reunion-crossroads',
  reason: 'Bors’s account follows at the same unspecified meeting place.',
}, {
  eventId: 'morte-book-17-chapter-19-source',
  endpoint: 'galahad-carbonek-approach-route',
  reason: 'Galahad rides for five days and Percivale follows his trail. No intermediate place or particular segment of the route is supplied.',
}, {
  eventId: 'morte-book-16-chapter-9-source',
  endpoint: 'bors-younger-lady-restored-domain',
  reason: 'Bors approaches the lady’s landholders and restores her estate. Their lands are described collectively without a single venue for the homage.',
}, {
  eventId: 'morte-book-16-chapter-9-source-2',
  endpoint: 'bors-younger-lady-restored-domain',
  reason: 'The lady thanks Bors before he departs. The passage does not identify the venue of the farewell.',
}, {
  eventId: 'morte-book-16-chapter-1-source-2',
  endpoint: 'gawaine-ector-quest-meeting-road',
  reason: 'The knights meet during the quest. The passage identifies no road, landmark or nearby destination.',
}, {
  eventId: 'morte-book-16-chapter-1-source-3',
  endpoint: 'gawaine-ector-quest-meeting-road',
  reason: 'The discussion continues at the same unspecified meeting place.',
}, {
  eventId: 'morte-book-13-chapter-16-source-13',
  endpoint: 'gawaine-aglavale-griflet-road',
  reason: 'Gawaine meets Aglovale and Griflet after departing the hermitage. The encounter has no named route, landmark or stated distance.',
}, {
  eventId: 'morte-book-13-chapter-12-source-10',
  endpoint: 'galahad-melias-week-road',
  reason: 'The two knights ride for a week without adventure. No road or intermediate stop is named.',
}, {
  eventId: 'morte-book-13-chapter-14-source-5',
  endpoint: 'abblasoure-departure',
  reason: 'Abblasoure is named as the place Galahad leaves. The passage gives no identifiable departure landmark or route.',
}, {
  eventId: 'morte-book-11-chapter-10-source-4',
  endpoint: 'launcelot-search-melion-meeting',
  reason: 'The search party encounters Melion while he is travelling to court. The passage gives no named road, landmark or distance from court.',
}, {
  eventId: 'morte-book-11-chapter-7-source-2',
  endpoint: 'elaine-camelot-feast-route',
  reason: 'The chapter describes the mounted company and its display, then gives its reception at Camelot. It names no intermediate road or stop.',
}, {
  eventId: 'morte-book-11-chapter-10-source-3',
  endpoint: 'launcelot-three-kin-search-routes',
  reason: 'The passage summarizes nearly a quarter-year of searching across forests and waste lands without locating an individual stage.',
}, {
  eventId: 'morte-book-10-chapter-39-source-13',
  endpoint: 'benoye',
  reason: 'The passage names Benoye as the travellers’ destination and summarizes their time there without giving a route or a specific place of residence.',
}, {
  eventId: 'morte-book-10-chapter-28-source-4',
  endpoint: 'mark-tristram-sessoin-war-interview',
  reason: 'Tristram comes to meet Mark before Mark leaves for Tintagil. The passage gives no venue for the meeting.',
}, {
  eventId: 'morte-book-10-chapter-28-source-5',
  endpoint: 'mark-tristram-sessoin-war-interview',
  reason: 'The exchange continues at the same unnamed meeting place before the party separates.',
}, {
  eventId: 'morte-book-10-chapter-52-source',
  endpoint: 'cornwall-logris-sea-crossing',
  reason: 'Tristram and Isoud sail from Cornwall into Logris. The departure port, route and landfall are unspecified.',
}, {
  eventId: 'morte-book-10-chapter-80-source-11',
  endpoint: 'palamides-two-kings-departure-road',
  reason: 'Palamides rides with the two kings after the fellowship disperses. The passage gives no road or destination for the three riders.',
}, {
  eventId: 'morte-book-10-chapter-88-source-10',
  endpoint: 'launcelot-kin-anti-treason-warning',
  reason: 'Launcelot openly warns his relatives against harming Tristram. The passage names no place for the exchange.',
}, {
  eventId: 'morte-book-6-chapter-1-source',
  endpoint: 'arthur-post-rome-court',
  reason: 'The passage summarizes many tournaments after Arthur’s return to England and gives no single court venue.',
}, {
  eventId: 'morte-book-4-chapter-1-source',
  endpoint: 'arthur-postwedding-court',
  reason: 'The passage summarizes Merlin’s repeated pursuit and instruction without naming a town or room.',
}, {
  eventId: 'morte-book-4-chapter-1-source-6',
  endpoint: 'benwick-country',
  reason: 'The passage gives the land of Benwick as the destination of a sea crossing but names no port or landing site.',
}, {
  eventId: 'morte-book-4-chapter-1-source-9',
  endpoint: 'cornwall-country',
  reason: 'The passage describes the journey into Cornwall. The location of the stone belongs to the later scene.',
}, {
  eventId: 'morte-book-4-chapter-15-source-10',
  endpoint: 'gore-country',
  reason: 'Morgan reaches Gore and strengthens multiple unnamed castles and towns. The passage gives no single site for her reception or the work.',
}, {
  eventId: 'morte-book-7-chapter-18-source-6',
  endpoint: 'arthur-gareth-siege-news-court',
  reason: 'The Red Knight reports to Arthur’s court. The passage names no town or castle.',
}, {
  eventId: 'morte-book-7-chapter-18-source-7',
  endpoint: 'arthur-gareth-siege-news-court',
  reason: 'Arthur’s exchange with Launcelot continues in the same unnamed court.',
}, {
  eventId: 'morte-book-8-chapter-3-source',
  endpoint: 'tristram-france-education',
  reason: 'The account covers more than seven years of education in France and names no school, household or town.',
}, {
  eventId: 'morte-book-8-chapter-3-source-5',
  endpoint: 'cornwall-tristram-youth-setting',
  reason: 'The passage summarizes Tristram’s youth and his family’s reconciliation without naming a site.',
}, {
  eventId: 'morte-book-8-chapter-29-source',
  endpoint: 'mark-isoud-wedding-court',
  reason: 'The passage describes the wedding and its tournament after landing in Cornwall. It names neither the wedding venue nor the tournament field.',
}, {
  eventId: 'morte-book-8-chapter-36-source-8',
  endpoint: 'arthur-suppinabiles-marriage-news-court',
  reason: 'Suppinabiles comes to England and meets Launcelot. The text names no court or town.',
}, {
  eventId: 'morte-book-8-chapter-36-source-9',
  endpoint: 'arthur-suppinabiles-marriage-news-court',
  reason: 'Launcelot and Suppinabiles continue their conversation at the same unnamed place.',
}, {
  eventId: 'morte-book-8-chapter-37-source',
  endpoint: 'howell-brittany-tristram-news-reception',
  reason: 'Suppinabiles returns to Brittany and delivers the message. The place where he meets Tristram is unspecified.',
}, {
  eventId: 'morte-book-8-chapter-37-source-2',
  endpoint: 'howell-brittany-tristram-news-reception',
  reason: 'Tristram’s reaction continues at the unnamed place where Suppinabiles delivered the message.',
}, {
  eventId: 'morte-book-8-chapter-40-source',
  endpoint: 'howell-brittany-shipwreck-return',
  reason: 'The passage summarizes a return by sea to Howell in Brittany. There is no named landing, court or route.',
}, {
  eventId: 'morte-book-8-chapter-41-source-14',
  endpoint: 'arthur-lamorak-return-court',
  reason: 'Lamorak comes to Arthur’s court. The text does not identify its venue.',
}, {
  eventId: 'morte-book-9-chapter-5-source',
  endpoint: 'arthur-launcelot-black-shield-news-court',
  reason: 'Launcelot hears the news at Arthur’s court, whose venue the passage leaves unspecified.',
}, {
  eventId: 'morte-book-9-chapter-5-source-2',
  endpoint: 'arthur-launcelot-black-shield-news-court',
  reason: 'Launcelot’s account continues at the same unnamed court.',
}, {
  eventId: 'morte-book-9-chapter-10-source',
  endpoint: 'brittany-tristram-isoud-invitation',
  reason: 'Tristram receives the message somewhere in Brittany. The text gives no town or household.',
}, {
  eventId: 'morte-book-9-chapter-10-source-2',
  endpoint: 'tristram-kehydius-secret-voyage',
  reason: 'The travellers board a small vessel. The text names no embarkation port or position at sea before the later Welsh landing.',
}, {
  eventId: 'morte-book-9-chapter-38-source-12',
  endpoint: 'kay-gaheris-logris-return-road',
  reason: 'Kay and Gaheris ride back to Logris. No intermediate road, town or stopping place is named.',
}, {
  eventId: 'morte-book-9-chapter-39-source-4',
  endpoint: 'surleuse-launcelot-kay-gaheris-search',
  reason: 'The knights search the country of Surleuse. The text gives no individual stop or route.',
}, {
  eventId: 'morte-book-9-chapter-18-source-3',
  endpoint: 'palamides-tristram-search-report-place',
  reason: 'The maiden returns to Palamides and reports what she has seen. The text gives no site for her return.',
}, {
  eventId: 'morte-book-9-chapter-28-source-7',
  endpoint: 'launcelot-pre-tournament-friend-lodging',
  reason: 'Launcelot stays with an unnamed friend overnight. The text gives no venue or position relative to the tournament.',
}, {
  eventId: 'morte-book-10-chapter-38-source-10',
  endpoint: 'arthur-court-alice-marriage-challenge',
  reason: 'Alice makes her announcement at Arthur’s court, whose venue the text leaves unnamed.',
}, {
  eventId: 'morte-book-10-chapter-52-source-7',
  endpoint: 'arthur-court-joyous-gard-news',
  reason: 'Joyous Gard is the place being reported on. The two exchanges carrying the news have no named venue.',
}, {
  eventId: 'morte-book-10-chapter-52-source-8',
  endpoint: 'arthur-court-lonazep-planning',
  reason: 'Lonazep is the announced tournament venue. The text leaves the site of the proclamation unspecified.',
}, {
  eventId: 'morte-book-10-chapter-52-source-9',
  endpoint: 'arthur-court-lonazep-planning',
  reason: 'Launcelot’s warning immediately follows the proclamation, with no named venue.',
}, {
  eventId: 'morte-book-10-chapter-87-source-5',
  endpoint: 'arthur-court-pal-duel-witnesses',
  reason: 'Palamides obtains witnesses at Arthur’s court. The text names no town or court building for the selection.',
}]
for (const scene of sceneStateReview.scenes) {
  const snapshots = snapshotsByEvent.get(scene.eventId) ?? []
  const snapshotsByCharacter = new Map(snapshots.map(snapshot => [snapshot.characterId, snapshot]))
  const endpoints = new Set(scene.cast.map(witness => witness.endpoint).filter(Boolean))
  const endpointsWithSnapshots = new Set()
  const missing = new Set()
  for (const witness of scene.cast) {
    if (!witness.endpoint) continue
    const id = `morte-character-${canonicalIdentity(witness.identity)}`
    const snapshot = snapshotsByCharacter.get(id)
    if (!snapshot) continue
    endpointsWithSnapshots.add(witness.endpoint)
    if (!mappedMarkers.has(snapshot.currentLocationMarkerId)) missing.add(witness.endpoint)
  }
  // An event pin can establish coverage for a collective-only scene with one position.
  // A split scene cannot establish coverage for an endpoint without a snapshot.
  const sceneOnlyEndpoints = [...endpoints].filter(endpoint => !endpointsWithSnapshots.has(endpoint))
  if (sceneOnlyEndpoints.length && ['direct', 'summary'].includes(scene.scope)) {
    if (endpoints.size > 1) {
      sceneOnlyLocations.splitSceneCount++
    } else if (mappedMarkers.has(eventsById.get(scene.eventId)?.locationMarkerId)) {
      sceneOnlyLocations.mappedSceneCount++
    } else {
      sceneOnlyLocations.unmappedSceneCount++
      missing.add(sceneOnlyEndpoints[0])
    }
  }
  const book = Number(scene.eventId.match(/^morte-book-(\d+)-/)[1])
  if (!unmappedByBook.has(book)) unmappedByBook.set(book, new Set())
  for (const endpoint of missing) {
    if (reviewedUnpinnedEndpoints.some(row => row.eventId === scene.eventId && row.endpoint === endpoint)) continue
    unmappedByBook.get(book).add(endpoint)
    unmappedByEndpoint.set(endpoint, (unmappedByEndpoint.get(endpoint) ?? 0) + 1)
  }
}
const unmappedEndpoints = [...unmappedByEndpoint]
  .map(([endpoint, sceneCount]) => ({endpoint, sceneCount}))
  .sort((a, b) => b.sceneCount - a.sceneCount || a.endpoint.localeCompare(b.endpoint, 'en'))
const appearances = new Map()
for (const snapshot of world.characterSnapshots) {
  if (!snapshot.isAlive) continue
  appearances.set(snapshot.characterId, (appearances.get(snapshot.characterId) ?? 0) + 1)
}
const missingPortraits = world.characters.filter(character => !character.portraitImageId)
  .map(({id, name}) => ({id, name, appearances: appearances.get(id) ?? 0}))
  .sort((a, b) => b.appearances - a.appearances || a.id.localeCompare(b.id, 'en'))
const markerScenes = new Map()
for (const {markerId, eventId} of [
  ...world.events.map(event => ({markerId: event.locationMarkerId, eventId: event.id})),
  ...world.characterSnapshots.map(snapshot => ({markerId: snapshot.currentLocationMarkerId, eventId: snapshot.eventId})),
]) {
  if (!markerId) continue
  if (!markerScenes.has(markerId)) markerScenes.set(markerId, new Set())
  markerScenes.get(markerId).add(eventId)
}
const missingLocationIllustrations = world.locationMarkers.filter(marker => !marker.imageId)
  .map(({id, name, mapLayerId}) => ({id, name, mapLayerId, scenes: markerScenes.get(id)?.size ?? 0}))
  .sort((a, b) => b.scenes - a.scenes || a.id.localeCompare(b.id, 'en'))
const coverage = {
  fixtureSha256: createHash('sha256').update(bytes).digest('hex'),
  castByBook: [...castByBook.values()].map(row => ({
    ...row, missingPersonSnapshots: row.personWitnesses - row.personSnapshots - row.editorialDecisions,
  })),
  editorialDecisions,
  missingByIdentity: Object.fromEntries(missingByIdentity),
  mapCoverage: {
    scenesWithMarker: world.events.filter(event => event.locationMarkerId).length,
    snapshotsWithMarker: world.characterSnapshots.filter(snapshot => snapshot.currentLocationMarkerId).length,
    scenesWithMapPin: world.events.filter(event => mappedMarkers.has(event.locationMarkerId)).length,
    snapshotsWithMapPin: world.characterSnapshots.filter(snapshot => mappedMarkers.has(snapshot.currentLocationMarkerId)).length,
    unplacedLocations: world.locationMarkers.filter(marker => !marker.mapLayerId).map(marker => marker.id),
    sceneOnlyLocations,
    reviewedUnpinnedEndpoints,
    distinctUnmappedEndpointCount: unmappedEndpoints.length,
    unmappedEndpoints,
    unmappedEndpointCountsByBook: Object.fromEntries([...unmappedByBook].map(([book, endpoints]) => [book, endpoints.size])),
    unmappedEndpointsByBook: Object.fromEntries([...unmappedByBook].map(([book, endpoints]) => [
      book, unmappedEndpoints.filter(({endpoint}) => endpoints.has(endpoint)).map(({endpoint}) => endpoint),
    ])),
    illustratedLayers: world.mapLayers.filter(layer => layer.imageId).length,
  },
  missingArt: {
    characters: missingPortraits.length,
    portraitsByAppearances: missingPortraits,
    items: world.items.filter(item => !item.imageId).length,
    locations: missingLocationIllustrations.length,
    locationsBySceneUse: missingLocationIllustrations,
  },
}
console.log(JSON.stringify(coverage, null, 2))
