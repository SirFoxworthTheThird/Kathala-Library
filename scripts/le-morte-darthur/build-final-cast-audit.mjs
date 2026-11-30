import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {sections,retained,sha256} from './source-text.mjs'
import {sourceCuts} from './scene-review.mjs'
import {finalCastReviews} from './final-cast-review.mjs'

const sourceHash='5623444292296d1d54753d83f832a9d9945052f2b1346f8f6b0f407ea5d23a7a'
export function buildFinalCastAudit(reviews=finalCastReviews,{requireComplete=false}={}) {
  assert.equal(sha256(retained),sourceHash,'Final cast review requires a source re-read')
  assert.equal(new Set(reviews.map(r=>`${r.book}:${r.chapter}`)).size,reviews.length,'Duplicate final review chapter')
  const chapters=reviews.map(review=>{
    const section=sections.find(s=>s.book===review.book&&s.chapter===review.chapter)
    assert.ok(section,'Final review references missing chapter')
    const cuts=sourceCuts(section)
    assert.deepEqual(review.scenes.map(r=>r[0]),cuts.map(c=>c.title),'Final cast review must cover every ordered scene in the chapter')
    return {section:section.id,sourceSha256:sha256(section.text),scenes:review.scenes.map(([title,scope,cast,notes],i)=>{
      const text=section.text.slice(cuts[i].offset,cuts[i+1]?.offset??section.text.length)
      assert.ok(['direct','summary','report','commentary','prolepsis','vision'].includes(scope),'Unknown final narration scope')
      assert.ok(notes?.trim(),'Final cast review needs exclusions and endpoint rationale')
      assert.ok(Array.isArray(cast),'Missing explicit final cast')
      assert.equal(new Set(cast.map(p=>p[0])).size,cast.length,'Duplicate final cast identity')
      assert.equal(new Set(cast.map(p=>p[2])).size,cast.length,'Final states must be event-specific and unique')
      if(['report','commentary','prolepsis'].includes(scope)) assert.equal(cast.length,0,'Nonphysical scene may not fabricate present cast')
      return {title,scope,sourceSha256:sha256(text),notes,cast:cast.map(([identity,kind,status,endpoint,evidence])=>{
        assert.ok(identity&&status&&evidence,'Incomplete final cast row')
        assert.ok(['person','collective','animal','body','apparition'].includes(kind),'Unknown final entity kind')
        assert.ok(endpoint===null||(typeof endpoint==='string'&&endpoint.trim()),'Endpoint must be a reviewed place or explicit null')
        if(typeof evidence==='string') {
          assert.ok(text.includes(evidence),`${section.id} / ${title}: unsupported final evidence ${evidence}`)
        } else {
          assert.ok(evidence?.reason?.trim(),'Silent final attendance needs an adjacent explanation')
          let previous,priorText
          if(evidence.section) {
            assert.equal(i,0,'Cross-chapter final attendance is only valid at the first scene')
            const previousSection=sections[sections.indexOf(section)-1]
            assert.equal(evidence.section,previousSection?.id,'Cross-chapter final attendance must be immediately adjacent')
            const previousReview=reviews.find(r=>r.book===previousSection.book&&r.chapter===previousSection.chapter)
            assert.ok(previousReview,'Previous chapter needs explicit final review')
            previous=previousReview.scenes.at(-1)
            priorText=previousSection.text.slice(sourceCuts(previousSection).at(-1).offset)
          } else {
            assert.ok(i>0,'Silent final attendance needs a preceding scene')
            previous=review.scenes[i-1]
            priorText=section.text.slice(cuts[i-1].offset,cuts[i].offset)
          }
          assert.equal(evidence.from,previous[0],'Silent final attendance must cite the immediately preceding scene')
          assert.ok(previous[2].some(p=>p[0]===identity),'Silent final attendee absent at preceding boundary')
          assert.ok(typeof evidence.text==='string'&&priorText.includes(evidence.text),'Unsupported adjacent final evidence')
        }
        return {identity,kind,status,endpoint,sourceEvidence:evidence}
      })}
    })}
  })
  const reviewed=new Set(chapters.map(c=>c.section))
  // Source uses narrative chapter metadata; do not depend on a display label.
  const narrative=sections.filter(s=>Number.isInteger(s.book)&&Number.isInteger(s.chapter))
  const remaining=narrative.filter(s=>!reviewed.has(s.id)).map(s=>s.id)
  assert.equal(narrative.length,503)
  if(requireComplete) assert.equal(remaining.length,0,'Final cast gate incomplete; cannot generate release snapshots')
  return {status:remaining.length?'PARTIAL EXPLICIT CAST REVIEW; release gate CLOSED':'CAST REVIEW COMPLETE; canonical identities, world, maps, art and UI remain separate gates',
    retainedSha256:sourceHash,reviewedChapters:chapters.length,narrativeChapters:narrative.length,
    reviewedScenes:chapters.reduce((n,c)=>n+c.scenes.length,0),remainingChapters:remaining,chapters}
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const audit=buildFinalCastAudit(undefined,{requireComplete:process.argv.includes('--require-complete')})
  fs.writeFileSync(new URL('./FINAL_CAST_AUDIT.json',import.meta.url),JSON.stringify(audit,null,2)+'\n')
  console.log(`Final cast decisions: ${audit.reviewedChapters}/503 chapters; ${audit.reviewedScenes} scenes; release gate ${audit.remainingChapters.length?'CLOSED':'requires other gates'}`)
}
