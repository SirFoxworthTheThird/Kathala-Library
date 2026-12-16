import {webpDimensions} from '../lib/webp.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {chapters,sourceSha256,narrativeText,normalize,countWords} from './source-text.mjs'
import {validateCorrections} from './validate-corrections.mjs'
import {plans} from './story-plan.mjs'

const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'../..'),pwk=process.argv[2]?path.resolve(process.argv[2]):path.join(root,'library/the-cold-choir.pwk')
const bytes=fs.readFileSync(pwk),d=JSON.parse(bytes)
const sourceAudit=JSON.parse(fs.readFileSync(path.join(here,'SOURCE_AUDIT.json'),'utf8')),boundaryAudit=JSON.parse(fs.readFileSync(path.join(here,'SCENE_BOUNDARY_AUDIT.json'),'utf8'))
assert.equal(sourceSha256,'22c091779484a001a52c8cea193028efa8f941abd61f708ca50b8236137366a8')
assert.equal(d.world.name,'The Cold Choir');assert.equal(d.world.readingMode,true);assert.equal(d.world.theme,'theme-scifi')
assert.equal(d.chapters.length,21);assert.equal(d.events.length,72);assert.equal(d.sceneTexts.length,72);assert.equal(plans.length,44)
assert.equal(sourceAudit.sourceSha256,sourceSha256);assert.equal(sourceAudit.counts.scenes,d.events.length);assert.equal(boundaryAudit.scenes,d.events.length);assert.equal(boundaryAudit.records.length,44)
assert.deepEqual(boundaryAudit.records.flatMap(x=>x.scenes.map(s=>s.wordCount)),d.sceneTexts.map(x=>x.wordCount))
assert.equal(d.timelines.length,3);assert.deepEqual(d.timelines.map(x=>x.name),['The Mercy · 1 BL','The Compact · 310–311 AL','The Quiet · 742 AL'])
assert.equal(normalize(d.sceneTexts.map(x=>x.text).join('\n\n')),normalize(narrativeText));assert.equal(d.sceneTexts.reduce((n,x)=>n+x.wordCount,0),countWords(narrativeText))
assert.equal(d.chapters.reduce((n,x)=>n+x.wordGoal,0),countWords(narrativeText))
const eventIds=new Set(d.events.map(x=>x.id)),charIds=new Set(d.characters.map(x=>x.id)),locIds=new Set(d.locationMarkers.map(x=>x.id)),mapIds=new Set(d.mapLayers.map(x=>x.id)),itemIds=new Set(d.items.map(x=>x.id))
assert.equal(eventIds.size,d.events.length);assert.equal(charIds.size,d.characters.length);assert.equal(locIds.size,d.locationMarkers.length)
for(const e of d.events){assert.ok(e.description.length>=60,`${e.title}: weak description`);assert.ok(e.tension>=1&&e.tension<=5);assert.ok(Number.isFinite(e.travelDays)&&e.travelDays>=0,`${e.title}: negative elapsed time`);assert.ok(Number.isFinite(e.inWorldTime)&&e.inWorldTime>=0);assert.ok(locIds.has(e.locationMarkerId));assert.ok(e.involvedCharacterIds.length>0);assert.equal(new Set(e.involvedCharacterIds).size,e.involvedCharacterIds.length);assert.equal(new Set(e.mentionedCharacterIds).size,e.mentionedCharacterIds.length);for(const x of e.involvedCharacterIds)assert.ok(charIds.has(x));for(const x of e.mentionedCharacterIds){assert.ok(charIds.has(x));assert.ok(!e.involvedCharacterIds.includes(x),`${e.title}: character both present and mentioned`)}for(const x of e.involvedItemIds)assert.ok(itemIds.has(x));const placements=d.itemPlacements.filter(p=>p.eventId===e.id).map(p=>p.itemId);assert.deepEqual(new Set(placements),new Set(e.involvedItemIds),`${e.title}: item placement mismatch`)}
for(const e of d.events){const snaps=d.characterSnapshots.filter(x=>x.eventId===e.id);assert.deepEqual(new Set(snaps.map(x=>x.characterId)),new Set(e.involvedCharacterIds),`${e.title}: snapshot/cast mismatch`);assert.equal(snaps.length,e.involvedCharacterIds.length);assert.equal(new Set(snaps.map(x=>x.statusNotes)).size,snaps.length,`${e.title}: duplicate statuses`);for(const s of snaps){assert.ok(locIds.has(s.currentLocationMarkerId));assert.ok(mapIds.has(s.currentMapLayerId));assert.ok(s.statusNotes.length>=20,`${e.title}: status is not specific`);assert.notEqual(s.statusNotes,e.description,`${e.title}: status copies event description`);assert.doesNotMatch(s.statusNotes,/is physically present|directly observed participant|occupies the scene/,`${e.title}: formulaic presence status`)}}
for(const m of d.mapLayers){assert.ok(m.imageId);const b=d.blobs.find(x=>x.id===m.imageId);assert.ok(b);const p=path.join(root,b.url);assert.ok(fs.existsSync(p));assert.ok(m.imageWidth>=1500);assert.ok(m.imageHeight>=900)}
for(const l of d.locationMarkers){const m=d.mapLayers.find(x=>x.id===l.mapLayerId);assert.ok(l.x>=0&&l.x<=m.imageWidth);assert.ok(l.y>=0&&l.y<=m.imageHeight)}
const hold=d.mapLayers.find(x=>x.id==='cold-choir-map-hold');assert.equal(hold.parentMapId,'cold-choir-map-reach');assert.equal(d.locationMarkers.filter(x=>x.linkedMapLayerId===hold.id).length,1);assert.equal(d.locationMarkers.find(x=>x.id==='cold-choir-loc-shaft').linkedMapLayerId,hold.id)
for(const r of d.relationships){assert.ok(charIds.has(r.characterAId));assert.ok(charIds.has(r.characterBId));assert.notEqual(r.characterAId,r.characterBId);assert.ok(eventIds.has(r.startEventId))}
for(const page of d.lorePages)assert.ok(eventIds.has(page.visibleFromEventId))
for(const fact of d.knowledgeFacts){assert.ok(eventIds.has(fact.readerLearnsAtEventId));assert.ok(eventIds.has(fact.originEventId))}
for(const b of d.blobs)assert.ok(fs.existsSync(path.join(root,b.url)),`missing ${b.url}`)
assert.deepEqual(d.timelines.map(x=>x.dayOffset),[-60.75,311*365-24,742*365]);for(const timeline of d.timelines){const seq=d.events.filter(e=>e.timelineId===timeline.id).map(e=>e.inWorldTime);assert.deepEqual(seq,[...seq].sort((a,b)=>a-b));let previous=null;for(const e of d.events.filter(e=>e.timelineId===timeline.id)){assert.equal(e.travelDays,previous===null?0:e.inWorldTime-previous,`${e.title}: chronology delta`);previous=e.inWorldTime}}
const cast=(title)=>d.events.find(e=>e.title===title).involvedCharacterIds
assert.ok(cast('Strongbox').includes('cold-choir-char-tamsin'));assert.deepEqual(new Set(cast('Arrest')),new Set(['cold-choir-char-neve','cold-choir-char-jory','cold-choir-char-calloway','cold-choir-char-officer']));assert.deepEqual(new Set(cast('The Warden')),new Set(['cold-choir-char-tamsin','cold-choir-char-kesh']));assert.ok(cast("Rhee's Choice").includes('cold-choir-char-ansel'));assert.ok(cast('Rhee at the Vigil').includes('cold-choir-char-rhee'));assert.ok(cast('The Broadcast').includes('cold-choir-char-calloway'));assert.equal(d.events.find(e=>e.title==='The Hatch Opens').timelineId,'cold-choir-timeline-quiet');assert.equal(d.events.find(e=>e.title==='Row Thirty-One').locationMarkerId,'cold-choir-loc-row-thirty-one')
validateCorrections(d)
const reviewed=JSON.parse(fs.readFileSync(path.join(here,'speech-pins.json'),'utf8'))
assert.deepEqual(Object.fromEntries(d.events.filter(e=>e.speechPins).map(e=>[e.id,e.speechPins])),reviewed)
const pins=Object.values(reviewed).flat()
assert.equal(pins.length,627)
assert.equal(new Set(pins.map(p=>p.id)).size,pins.length)
assert.equal(pins.filter(p=>p.speakerId===null).length,2)
// Broadcasts and radio replies are heard from outside the scene.
const remote=new Map([['News from Ninefold','warden'],['Burn','hollin'],['Fane in the Cold Rows','saba']])
for(const e of d.events)for(const pin of e.speechPins??[]){
 const speaker=pin.speakerId
 if(speaker===null)continue
 assert.ok(charIds.has(speaker),pin.id)
 if(e.involvedCharacterIds.includes(speaker))continue
 assert.equal(speaker,'cold-choir-char-'+remote.get(e.title),pin.id)
 assert.ok(e.mentionedCharacterIds.includes(speaker),pin.id)
}
const manifest=JSON.parse(fs.readFileSync(path.join(here,'ARTWORK_MANIFEST.json'),'utf8'));assert.equal(manifest.total,74);assert.deepEqual(manifest.counts,{character:21,faction:6,item:9,location:33,map:4,world:1});assert.equal(d.blobs.length,74);for(const a of manifest.assets){const p=path.join(root,a.path),b=fs.readFileSync(p);assert.equal(b.length,a.bytes,`${a.id}: byte count`);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),a.sha256,`${a.id}: hash`);assert.equal(webpDimensions(b)[0],a.width);assert.equal(webpDimensions(b)[1],a.height);assert.ok(a.prompt.length>100);assert.ok(['exact session prompt','reconstructed production brief'].includes(a.promptRecordType));assert.ok(a.sourceOutput||a.sourceOutputStatus==='original output identifier not retained');assert.match(a.review,/Accepted/)}
const catalogue=JSON.parse(fs.readFileSync(path.join(root,'library/index.json'),'utf8')).entries.find(x=>x.id==='the-cold-choir');assert.ok(catalogue);assert.equal(catalogue.counts.characters,d.characters.length);assert.equal(catalogue.author,'Solomon Darko');assert.equal(catalogue.dataBytes,bytes.length);assert.equal(catalogue.notice.includes('Copyright © 2026 Solomon Darko'),true)
console.log(`PASS: The Cold Choir — ${d.chapters.length} chapters, ${d.events.length} scenes, ${countWords(narrativeText).toLocaleString()} words, ${d.characters.length} characters, ${d.characterSnapshots.length} snapshots, ${d.locationMarkers.length} locations, ${d.mapLayers.length} maps, ${d.items.length} items, ${bytes.length.toLocaleString()} bytes, SHA-256 ${crypto.createHash('sha256').update(bytes).digest('hex')}.`)
