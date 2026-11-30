import fs from 'node:fs'
import crypto from 'node:crypto'
import zlib from 'node:zlib'
import assert from 'node:assert/strict'

export const sha256 = value => crypto.createHash('sha256').update(value).digest('hex')
export const countWords = value => (value.match(/[\p{L}\p{N}]+(?:[’'][\p{L}\p{N}]+)*/gu) ?? []).length
const manifestBytes = fs.readFileSync(new URL('./source/manifest.json', import.meta.url))
assert.equal(sha256(manifestBytes), '913b409e6711bccc1a311571ff2098cc2aa25a8788eb90489e63d9bee7dae8ba', 'Pinned source manifest changed')
export const manifest = JSON.parse(manifestBytes)
for (const file of manifest.files) {
  const bytes = zlib.gunzipSync(fs.readFileSync(new URL(`./source/${file.file}`, import.meta.url)))
  assert.equal(bytes.length, file.bytes, file.file)
  assert.equal(sha256(bytes), file.sha256, `Pinned source changed: ${file.file}`)
}
export const extraction = JSON.parse(fs.readFileSync(new URL('./EXTRACTION_AUDIT.json', import.meta.url)))
export const sections = JSON.parse(fs.readFileSync(new URL('./source-sections.json', import.meta.url)))
export const retained = fs.readFileSync(new URL('./retained-source.txt', import.meta.url), 'utf8')
assert.equal(sha256(retained), extraction.retainedSha256)
assert.equal(sha256(retained), '5623444292296d1d54753d83f832a9d9945052f2b1346f8f6b0f407ea5d23a7a', 'Retained text changed; source review required')
export const corrections = JSON.parse(fs.readFileSync(new URL('./SOURCE_CORRECTIONS.json', import.meta.url)))
for (const correction of corrections) {
  assert.equal(sha256(fs.readFileSync(new URL(`./${correction.scan}`, import.meta.url))), correction.scanSha256, correction.scan)
}
export const retainedReadings = JSON.parse(fs.readFileSync(new URL('./SOURCE_RETAINED_READINGS.json', import.meta.url)))
for (const reading of retainedReadings) {
  assert.equal(sha256(fs.readFileSync(new URL(`./${reading.scan}`, import.meta.url))), reading.scanSha256, reading.scan)
  assert.ok(sections.find(s => s.id === reading.section)?.text.includes(reading.reading), reading.section)
}
assert.equal(sections.map(s => s.text).join(''), retained)
assert.deepEqual(extraction.scanVerifiedCorrections, corrections)
for (const [index, section] of sections.entries()) {
  assert.equal(sha256(section.text), section.sha256, section.id)
  assert.equal(section.blocks.map(b => b.text).join('\n\n') + (index === sections.length-1 ? '\n' : '\n\n'), section.text)
}
assert.equal(sections.length, 507)
assert.equal(sections.filter(s => s.kind === 'narrative').length, 503)
assert.deepEqual(sections.filter(s => s.book === 10).map(s => [s.chapter, s.volume]),
  Array.from({length:88}, (_, i) => [i + 1, i < 19 ? 1 : 2]))

export const paragraphs = section => {
  let offset = 0
  return section.blocks.map((block, index) => {
    const record = {...block, index, offset, endOffset: Math.min(section.text.length, offset + block.text.length + 2)}
    offset = record.endOffset
    return record
  })
}
