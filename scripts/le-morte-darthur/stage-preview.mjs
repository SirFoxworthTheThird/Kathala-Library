import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {deriveEntryFields} from '../build-index.mjs'
import {readingSeries} from './reading-series.mjs'

const destination = process.argv[2]
assert.ok(destination, 'Pass a staging directory')
const directory = path.resolve(destination)
fs.mkdirSync(directory, {recursive: true})
const id = 'le-morte-darthur'
const data = `${id}.pwk`
const dataPath = path.join(directory, data)
const local = relative => fileURLToPath(new URL(relative, import.meta.url))
execFileSync(process.execPath, [local('./build-reading-preview.mjs'), dataPath], {stdio: 'inherit'})
const world = JSON.parse(fs.readFileSync(dataPath))
assert.equal(world.world.id, 'le-morte-darthur-world')
const cover = fs.readFileSync(local('./art/cover.webp'))
assert.ok(cover.equals(Buffer.from(world.blobs.find(blob => blob.id === world.world.coverImageId).dataBase64, 'base64')))
const coverRelative = `${id}/art/generated/cover.webp`
const coverPath = path.join(directory, coverRelative)
fs.mkdirSync(path.dirname(coverPath), {recursive: true})
fs.writeFileSync(coverPath, cover)
for (const blob of world.blobs) {
  assert.match(blob.id, /^[a-z0-9-]+$/)
  assert.equal(blob.mimeType, 'image/webp')
  if (blob.id === world.world.coverImageId) {
    blob.url = `library/${coverRelative}`
  } else {
    const relative = `${id}/art/generated/${blob.id}.webp`
    fs.writeFileSync(path.join(directory, relative), Buffer.from(blob.dataBase64, 'base64'))
    blob.url = `library/${relative}`
  }
  delete blob.dataBase64
}
// The authoring and review scripts can still request the original one-world fixture.
const edition = process.argv.includes('--standalone-fixture') ? world : readingSeries(world)
const bytes = Buffer.from(JSON.stringify(edition) + '\n')
fs.writeFileSync(dataPath, bytes)
const entry = {
  id, title: 'Le Morte d’Arthur', author: 'Thomas Malory',
  blurb: 'Arthur gathers the knights of the Round Table. Their quests, loyalties, and rivalries carry the fellowship from its founding to its last days.',
  data, dataBytes: bytes.length,
  notice: 'Unofficial reading edition of the public-domain text of Everyman’s Library nos. 45 and 46, first published in 1906. The modernized spelling follows the 1935 and 1934 reprints (Internet Archive scans lemortedarthur01malo and lemortedarthur02malo). Four editorial reading volumes group Caxton’s 21 books. Editorial scene divisions, illustrated maps, and artwork provenance are documented in Lore.',
  cover: `library/${coverRelative}`,
  ...deriveEntryFields(edition),
}
const indexPath = path.join(directory, 'index.json')
const catalogue = fs.existsSync(indexPath)
  ? JSON.parse(fs.readFileSync(indexPath, 'utf8'))
  : {version: 1, entries: []}
assert.equal(catalogue.version, 1)
assert.ok(Array.isArray(catalogue.entries))
const existing = catalogue.entries.findIndex(row => row.id === id)
if (existing === -1) catalogue.entries.push(entry)
else catalogue.entries[existing] = entry
const sortKey = row => row.title.replace(/^(the|a|an)\s+/i, '').toLocaleLowerCase()
catalogue.entries.sort((a, b) => sortKey(a).localeCompare(sortKey(b)))
fs.writeFileSync(indexPath, JSON.stringify(catalogue, null, 2) + '\n')
