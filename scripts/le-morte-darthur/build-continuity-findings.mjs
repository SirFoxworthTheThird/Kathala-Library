import fs from 'node:fs'
import assert from 'node:assert/strict'
import {sections, sha256} from './source-text.mjs'
import {continuityFindings} from './continuity-findings.mjs'

const findings = continuityFindings.map(f => ({...f, references:f.references.map(([book,chapter,anchor]) => {
  const section = sections.find(s => s.book === book && s.chapter === chapter)
  assert.ok(section, `Missing source for ${f.id}`)
  const offset = section.text.indexOf(anchor)
  assert.ok(offset >= 0 && section.text.indexOf(anchor,offset+1) < 0, `Ambiguous evidence for ${f.id}`)
  return {section:section.id, anchor, offset, sourceSha256:sha256(section.text),
    context:section.text.slice(Math.max(0,offset-100),offset+anchor.length+150)}
})}))
fs.writeFileSync(new URL('./CONTINUITY_FINDINGS.json',import.meta.url), JSON.stringify({
  status:'SELECTED VERIFIED SOURCE FINDINGS; not an exhaustive or approved state audit', findings,
},null,2)+'\n')
console.log(`Verified ${findings.length} source findings; all state audits remain OPEN`)
