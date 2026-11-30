import {describe,it,expect} from 'vitest'
// @ts-expect-error Editorial evidence module is authored as Node ESM.
import {buildFinalCastAudit} from '../scripts/le-morte-darthur/build-final-cast-audit.mjs'
// @ts-expect-error Manual source decisions, not application code.
import {finalCastReviews} from '../scripts/le-morte-darthur/final-cast-review.mjs'

describe('Malory final cast release boundary',()=>{
  it('keeps partial decisions out of release snapshot generation',()=>{
    const partial=finalCastReviews.filter((review:any)=>review.book!==21||review.chapter!==13)
    const audit=buildFinalCastAudit(partial)
    expect(audit.remainingChapters).toEqual(['book-21-chapter-13'])
    expect(()=>buildFinalCastAudit(partial,{requireComplete:true})).toThrow('cannot generate release snapshots')
  })
  it('validates every narrative chapter while leaving downstream release gates separate',()=>{
    const audit=buildFinalCastAudit(undefined,{requireComplete:true})
    expect(audit.reviewedChapters).toBe(503)
    expect(audit.reviewedScenes).toBe(5126)
    expect(audit.remainingChapters).toEqual([])
    expect(audit.status).toContain('canonical identities, world, maps, art and UI remain separate gates')
  })
  it('requires explicit ordered decisions for every cut of an approved chapter',()=>{
    const reviews=structuredClone(finalCastReviews)
    reviews[0].scenes.splice(1,1)
    expect(()=>buildFinalCastAudit(reviews)).toThrow('every ordered scene')
  })
  it('rejects physical presence manufactured from an offstage report',()=>{
    const reviews=structuredClone(finalCastReviews)
    const report=reviews[0].scenes.find((s:any)=>s[1]==='report')
    report[2]=[['duke-tintagil','person','Refuses while standing beside Uther.','uther-court-unnamed','neither he nor his wife']]
    expect(()=>buildFinalCastAudit(reviews)).toThrow('fabricate present cast')
  })
  it('rejects invented source evidence and undocumented endpoint values',()=>{
    const reviews=structuredClone(finalCastReviews)
    reviews[0].scenes[0][2][0][4]='Uther arrives at Camelot'
    expect(()=>buildFinalCastAudit(reviews)).toThrow('unsupported final evidence')
    const invalid=structuredClone(finalCastReviews)
    invalid[0].scenes[0][2][0][3]=''
    expect(()=>buildFinalCastAudit(invalid)).toThrow('explicit null')
  })
  it('rejects silent carry when the previous reviewed boundary excludes the person',()=>{
    const reviews=structuredClone(finalCastReviews)
    const previous=reviews.find((r:any)=>r.book===1&&r.chapter===5)
    previous.scenes.at(-1)[2]=previous.scenes.at(-1)[2].filter((p:any)=>p[0]!=='arthur')
    expect(()=>buildFinalCastAudit(reviews)).toThrow('absent at preceding boundary')
  })
})
