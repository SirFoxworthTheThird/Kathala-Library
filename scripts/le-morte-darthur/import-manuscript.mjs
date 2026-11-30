import fs from 'node:fs'
import {sections, countWords} from './source-text.mjs'
import {sourceCuts, sceneReview} from './scene-review.mjs'
import {buildReviewAudit} from './build-review-audit.mjs'

const now = Date.UTC(2026, 10, 3)
const worldId = 'le-morte-darthur-world', timelineId = 'le-morte-darthur-reading-order'
const stamp = {worldId, createdAt:now, updatedAt:now}
const world = {
  version:18, type:'world', exportedAt:now,
  world:{...stamp, id:worldId, name:'Le Morte d’Arthur',
    description:'An enchanted Britain of royal courts, wandering knights, forest adventures and the fellowship of the Round Table.',
    theme:'theme-fantasy', readingMode:true, coverImageId:null},
  timelines:[{...stamp, id:timelineId, name:'Reading order', description:'The order of the Everyman’s Library text and its retained commentary.', color:'#75623e', dayOffset:0}],
  chapters:[], events:[], sceneTexts:[],
}
for (const section of sections) {
  const chapterId = `morte-${section.id}`
  world.chapters.push({...stamp, id:chapterId, timelineId, number:world.chapters.length + 1,
    title:section.title, synopsis:'', notes:`${section.kind}: source container; scene-boundary audit OPEN.`, wordGoal:countWords(section.text)})
  const cuts = sourceCuts(section)
  for (const [i, cut] of cuts.entries()) {
    const eventId = `${chapterId}-source${i ? `-${i+1}` : ''}`
    const text = section.text.slice(cut.offset, cuts[i+1]?.offset ?? section.text.length)
    world.events.push({...stamp, id:eventId, chapterId, timelineId, title:cut.title, description:'',
    locationMarkerId:null, involvedCharacterIds:[], mentionedCharacterIds:[], involvedItemIds:[], threadIds:[], motifIds:[],
    sortOrder:world.events.length, travelDays:0, inWorldTime:world.events.length, tension:1, tags:[],
    structureBeat:null, status:'draft', povCharacterId:null, isFlashback:false})
    world.sceneTexts.push({...stamp, id:`${eventId}-text`, eventId, text, wordCount:countWords(text)})
  }
}
for (const key of ['mapLayers','locationMarkers','characters','characterSnapshots','items','itemPlacements','blobs','relationships','relationshipSnapshots','plotThreads','motifs','knowledgeFacts','knowledgeReveals','factions','factionMemberships','characterGoals','mapRoutes','loreCategories','lorePages','characterMovements','locationSnapshots','itemSnapshots','travelModes','timelineRelationships','crossTimelineArtifacts','mapRegions','mapRegionSnapshots','mapAnnotations','factionRelationships','continuitySuppressions','writingLogs','sceneRevisions']) world[key] = []
fs.writeFileSync(new URL('./manuscript-draft.pwk', import.meta.url), JSON.stringify(world, null, 2) + '\n')
fs.writeFileSync(new URL('./SCENE_REVIEW_AUDIT.json', import.meta.url), JSON.stringify(buildReviewAudit(), null, 2) + '\n')
console.log(`Imported ${world.chapters.length} source sections in ${world.events.length} draft scenes; ${sceneReview.length}/503 narrative chapters have proposed cuts. NOT A RELEASE.`)
