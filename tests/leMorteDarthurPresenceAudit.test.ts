import {describe,it,expect} from 'vitest'
// @ts-expect-error Source-audit modules are authored as Node ESM.
import {buildPresenceAudit} from '../scripts/le-morte-darthur/build-presence-audit.mjs'
// @ts-expect-error Manual source ledger, not an application module.
import {presenceBookOne} from '../scripts/le-morte-darthur/presence-book-1.mjs'
// @ts-expect-error Manual source ledger, not an application module.
import {presenceBookTwo} from '../scripts/le-morte-darthur/presence-book-2.mjs'

const copy=()=>structuredClone([...presenceBookOne,...presenceBookTwo])
describe('Malory source presence evidence guards',()=>{
  it('compiles the working evidence without claiming final cast approval',()=>{
    const audit=buildPresenceAudit()
    expect(audit.status).toContain('not final cast approval')
    expect(audit.chapters.every((c:any)=>c.status.includes('not approved'))).toBe(true)
  })
  it('rejects stale boundaries and evidence from outside the current source span',()=>{
    const missing=copy()
    missing[0].scenes.splice(1,1)
    expect(()=>buildPresenceAudit(missing)).toThrow('scene plan diverged')
    const unsupported=copy()
    unsupported[0].scenes[0][1][0][3]='Sir Launcelot arrives at the feast'
    expect(()=>buildPresenceAudit(unsupported)).toThrow('unsupported evidence')
  })
  it('rejects cross-chapter attendance when the participant was omitted at the boundary',()=>{
    const reviews=copy()
    const previous=reviews.find((r:any)=>r.book===2&&r.chapter===16)
    previous.scenes.at(-1)[1]=previous.scenes.at(-1)[1].filter((c:any)=>c[0]!=='hermel-daughter-lover')
    expect(()=>buildPresenceAudit(reviews)).toThrow('character absent from preceding scene')
  })
  it('rejects non-adjacent chapter evidence instead of carrying a person indefinitely',()=>{
    const reviews=copy()
    const current=reviews.find((r:any)=>r.book===2&&r.chapter===17)
    const participant=current.scenes[0][1].find((c:any)=>c[0]==='balin')
    participant[3].section='book-2-chapter-14'
    expect(()=>buildPresenceAudit(reviews)).toThrow('non-adjacent chapter reference')
  })
})
