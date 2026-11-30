import fs from 'node:fs'
import assert from 'node:assert/strict'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {sections, retained, sha256} from './source-text.mjs'
import {sourceCuts} from './scene-review.mjs'
import {presenceBookOne} from './presence-book-1.mjs'
import {presenceBookTwo} from './presence-book-2.mjs'
import {presenceBookThree} from './presence-book-3.mjs'
import {presenceBookFour} from './presence-book-4.mjs'
import {presenceBookFive} from './presence-book-5.mjs'
import {presenceBookSix} from './presence-book-6.mjs'
import {presenceBookSeven} from './presence-book-7.mjs'
import {presenceBookEight} from './presence-book-8.mjs'
import {presenceBookNine} from './presence-book-9.mjs'
import {presenceBookTen} from './presence-book-10.mjs'
import {presenceBookEleven} from './presence-book-11.mjs'
import {presenceBookTwelve} from './presence-book-12.mjs'
import {presenceBookThirteen} from './presence-book-13.mjs'
import {presenceBookFourteen} from './presence-book-14.mjs'
import {presenceBookFifteen} from './presence-book-15.mjs'
import {presenceBookSixteen} from './presence-book-16.mjs'
import {presenceBookSeventeen} from './presence-book-17.mjs'
import {presenceBookEighteen} from './presence-book-18.mjs'
import {presenceBookNineteen} from './presence-book-19.mjs'
import {presenceBookTwenty} from './presence-book-20.mjs'
import {presenceBookTwentyOne} from './presence-book-21.mjs'

// This audit was read against this exact corrected source. A source change
// requires an editorial re-read, not merely a regenerated evidence hash.
assert.equal(sha256(retained),'5623444292296d1d54753d83f832a9d9945052f2b1346f8f6b0f407ea5d23a7a')
export function buildPresenceAudit(reviewed = [...presenceBookOne,...presenceBookTwo,...presenceBookThree,...presenceBookFour,...presenceBookFive,...presenceBookSix,...presenceBookSeven,...presenceBookEight,...presenceBookNine,...presenceBookTen,...presenceBookEleven,...presenceBookTwelve,...presenceBookThirteen,...presenceBookFourteen,...presenceBookFifteen,...presenceBookSixteen,...presenceBookSeventeen,...presenceBookEighteen,...presenceBookNineteen,...presenceBookTwenty,...presenceBookTwentyOne]) {
  assert.equal(new Set(reviewed.map(r=>`${r.book}:${r.chapter}`)).size,reviewed.length,'Duplicate presence chapter')
  const chapters = reviewed.map(review => {
    const section = sections.find(s => s.book === review.book && s.chapter === review.chapter)
    assert.ok(section)
    const cuts = sourceCuts(section)
    assert.deepEqual(review.scenes.map(r => r[0]),cuts.map(c => c.title),'Presence ledger and scene plan diverged')
    return {section:section.id, sourceSha256:sha256(section.text),
      status:'SOURCE-READ WORKING LEDGER; final physical presence and endpoints not approved',
      scenes:review.scenes.map(([title,cast,findings,mode='direct'],i) => {
        const start = cuts[i].offset, end = cuts[i+1]?.offset ?? section.text.length
        const text = section.text.slice(start,end)
        assert.equal(new Set(cast.map(c => c[0])).size,cast.length,`${title}: duplicate identity`)
        assert.equal(new Set(cast.map(c => c[1])).size,cast.length,`${title}: duplicate status`)
        assert.ok(findings.trim())
        assert.ok(['direct','commentary','prolepsis'].includes(mode),`${title}: unknown narration mode`)
        return {title,narrationMode:mode,startOffset:start,endOffset:end,sourceSha256:sha256(text), findings,
          proposedParticipants:cast.map(([identity,status,endpoint,evidence]) => {
            if (typeof evidence === 'string') {
              assert.ok(text.includes(evidence),`${section.id} / ${title}: unsupported evidence ${evidence}`)
            } else {
              assert.ok(evidence.reason?.trim(),`${title}: unexplained silent attendance`)
              let previous, priorText
              if (evidence.section) {
                assert.equal(i,0,`${title}: cross-chapter attendance is only valid at the first scene`)
                const priorSection=sections[sections.indexOf(section)-1]
                assert.equal(evidence.section,priorSection?.id,`${title}: non-adjacent chapter reference`)
                const priorReview=reviewed.find(r=>r.book===priorSection.book&&r.chapter===priorSection.chapter)
                assert.ok(priorReview,`${title}: preceding chapter has no presence review`)
                previous=priorReview.scenes.at(-1)
                priorText=priorSection.text.slice(sourceCuts(priorSection).at(-1).offset)
              } else {
                assert.ok(i>0,`${title}: no preceding scene in this chapter`)
                previous=review.scenes[i-1]
                priorText=section.text.slice(cuts[i-1].offset,start)
              }
              assert.equal(evidence.from,previous[0],`${title}: attendance must be checked at the adjacent boundary`)
              assert.ok(previous[1].some(c => c[0] === identity),`${title}: character absent from preceding scene`)
              assert.ok(priorText.includes(evidence.text),`${title}: unsupported preceding evidence`)
            }
            assert.ok(identity && status && endpoint)
            return {identity,status,endpoint,sourceEvidence:evidence}
          })}
      })}
  })
  return {
    status:'WORKING SOURCE AUDIT ONLY; not final cast approval or generated snapshots',
    sourceReadChapters:chapters.length,narrativeChapters:503,
    sourceReadScenes:chapters.reduce((n,c)=>n+c.scenes.length,0),
    unknownPlacePolicy:'Unknown audit keys do not establish map coordinates or co-location.',
    chapters,
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const audit=buildPresenceAudit()
  fs.writeFileSync(new URL('./PRESENCE_AUDIT.json',import.meta.url),JSON.stringify(audit,null,2)+'\n')
  console.log(`Compiled source presence working ledger: ${audit.sourceReadChapters}/503 chapters; final approvals OPEN`)
}
