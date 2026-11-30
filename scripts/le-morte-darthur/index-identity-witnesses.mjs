import fs from 'node:fs'
import {buildFinalCastAudit} from './build-final-cast-audit.mjs'

// These are source identifiers, not canonical people. Keep kinds separate even
// when a review uses the same identifier for a living person and their body.
export function indexIdentityWitnesses(audit) {
  const inventory = new Map()
  for (const chapter of audit.chapters) {
    for (const [index, scene] of chapter.scenes.entries()) {
      for (const row of scene.cast) {
        const key = JSON.stringify([row.kind, row.identity])
        if (!inventory.has(key)) inventory.set(key, {
          identity: row.identity, kind: row.kind, witnesses: [],
        })
        inventory.get(key).witnesses.push({
          chapter: chapter.section, scene: index + 1, title: scene.title,
          scope: scene.scope, endpoint: row.endpoint, status: row.status,
          evidence: row.sourceEvidence,
        })
      }
    }
  }
  return [...inventory.values()].sort((a,b) =>
    a.identity < b.identity ? -1 : a.identity > b.identity ? 1 :
    a.kind < b.kind ? -1 : a.kind > b.kind ? 1 : 0)
}

const audit = buildFinalCastAudit(undefined, {requireComplete:true})
const entries = indexIdentityWitnesses(audit)
const output = {
  status: 'SOURCE WITNESS INDEX; no canonical identity decisions implied',
  retainedSha256: audit.retainedSha256,
  entries,
}
const query = process.argv[2]
if (query === '--summary') {
  const counts = {}
  for (const entry of entries) counts[entry.kind] = (counts[entry.kind] ?? 0) + 1
  console.log(JSON.stringify({entries: entries.length, kinds: counts,
    witnesses: entries.reduce((n,entry) => n + entry.witnesses.length,0)}, null, 2))
} else if (query) {
  console.log(JSON.stringify(entries.filter(entry => entry.identity.includes(query)),null,2))
} else {
  fs.writeFileSync(1, JSON.stringify(output,null,2)+'\n')
}
