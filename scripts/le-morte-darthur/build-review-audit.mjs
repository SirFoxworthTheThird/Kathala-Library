import {sections, sha256, countWords, paragraphs} from './source-text.mjs'
import {sceneReview, sourceCuts, validateSceneReview} from './scene-review.mjs'

export function buildReviewAudit() {
  validateSceneReview(sections)
  const narrative = sections.filter(s => s.kind === 'narrative')
  const reviewed = narrative.filter(s => sceneReview.some(r => r.book === s.book && r.chapter === s.chapter))
  return {
    status:'FIRST SOURCE/BOUNDARY PASS ONLY; final casts, endpoints, world data and release approval remain OPEN',
    narrativeChapters:503, proposedBoundaryChapters:reviewed.length,
    proposedNarrativeScenes:reviewed.reduce((n,s) => n + sourceCuts(s).length,0),
    reviewedContainerWords:reviewed.reduce((n,s) => n + countWords(s.text),0),
    narrativeContainerWords:narrative.reduce((n,s) => n + countWords(s.text),0),
    chapters:reviewed.map(section => {
      const review = sceneReview.find(r => r.book === section.book && r.chapter === section.chapter)
      const cuts = sourceCuts(section), blocks = paragraphs(section)
      return {id:section.id, sourceSha256:sha256(section.text), castAudit:review.castAudit,
        boundaryPass:'PROPOSED; source read, cuts compiled and preservation checked', findings:review.notes,
        scenes:cuts.map((cut,i) => {
          const endOffset = cuts[i+1]?.offset ?? section.text.length
          const block = blocks.find(b => cut.offset >= b.offset && cut.offset < b.endOffset)
          return {number:i+1, title:cut.title, startOffset:cut.offset, endOffset,
            startingBlock:block.index, startsAtBlockBoundary:cut.offset === block.offset,
            sourcePages:block.pages, sourceSha256:sha256(section.text.slice(cut.offset,endOffset)),
            precedingText:section.text.slice(Math.max(0,cut.offset-160),cut.offset),
            openingText:section.text.slice(cut.offset,Math.min(endOffset,cut.offset+160)),
            closingText:section.text.slice(Math.max(cut.offset,endOffset-160),endOffset)}
        })}
    }),
  }
}
