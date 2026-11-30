import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const local = name => fileURLToPath(new URL(name, import.meta.url))
const fixture = path.resolve(process.argv[2] ?? local('../../library/le-morte-darthur.pwk'))
const stagedDirectory = path.dirname(fixture)
const temporaryRoot = fs.realpathSync(os.tmpdir())
const temporary = fs.mkdtempSync(path.join(temporaryRoot, 'morte-preview-rebuild-'))
const indexPath = path.join(stagedDirectory, 'index.json')
const coverPath = path.join('le-morte-darthur', 'art', 'generated', 'cover.webp')
try {
  // Seed the shared index so staging has to regenerate our entry while retaining
  // the other Library editions.
  fs.copyFileSync(indexPath, path.join(temporary, 'index.json'))
  execFileSync(process.execPath, [local('./stage-preview.mjs'), temporary], {stdio: 'inherit'})
  const bytes = fs.readFileSync(fixture)
  assert.ok(bytes.equals(fs.readFileSync(path.join(temporary, 'le-morte-darthur.pwk'))),
    'Rebuilt preview differs from the staged package')
  assert.ok(fs.readFileSync(indexPath).equals(fs.readFileSync(path.join(temporary, 'index.json'))),
    'Regenerated catalogue differs from the staged catalogue')
  const cover = fs.readFileSync(path.join(stagedDirectory, coverPath))
  assert.ok(cover.equals(fs.readFileSync(path.join(temporary, coverPath))),
    'Regenerated cover differs from the staged cover')
  const world = JSON.parse(bytes)
  for (const blob of world.blobs) {
    assert.match(blob.url, /^library\/le-morte-darthur\/art\/generated\/[a-z0-9-]+\.webp$/)
    const relative = blob.url.slice('library/'.length)
    assert.ok(fs.readFileSync(path.join(stagedDirectory, relative))
      .equals(fs.readFileSync(path.join(temporary, relative))), `Regenerated art differs: ${blob.id}`)
  }
  const collections = ['chapters', 'events', 'characters', 'characterSnapshots', 'mapLayers',
    'locationMarkers', 'items', 'itemSnapshots', 'relationships', 'knowledgeFacts', 'knowledgeReveals', 'blobs']
  const counts = Object.fromEntries(collections.map(key => [key, world[key]?.length ?? 0]))
  counts.portraits = world.characters.filter(row => row.portraitImageId).length
  counts.illustratedItems = world.items.filter(row => row.imageId).length
  counts.illustratedLocations = world.locationMarkers.filter(row => row.imageId).length
  const report = {
    scope: 'Library package and linked artwork',
    reproducible: true,
    sha256: createHash('sha256').update(bytes).digest('hex'),
    bytes: bytes.length,
    coverSha256: createHash('sha256').update(cover).digest('hex'),
    catalogueReproduced: true,
    counts,
  }
  fs.writeFileSync(local('./PREVIEW_BUILD.json'), JSON.stringify(report, null, 2) + '\n')
  console.log(JSON.stringify(report, null, 2))
} finally {
  assert.equal(path.dirname(fs.realpathSync(temporary)), temporaryRoot)
  assert.ok(path.basename(temporary).startsWith('morte-preview-rebuild-'))
  fs.rmSync(temporary, {recursive: true})
}
