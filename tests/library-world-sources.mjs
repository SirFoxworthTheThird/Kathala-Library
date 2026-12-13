import { readFileSync, readdirSync } from 'node:fs'

const directory = new URL('../library/', import.meta.url)

// Test the shipped bytes without passing large PWKs through Vite's JavaScript transform.
export function readLibraryWorldSources({rawSeries = false} = {}) {
  const {entries} = JSON.parse(readFileSync(new URL('index.json', directory), 'utf8'))
  const seriesFiles = new Set(entries.filter(entry => entry.kind === 'series').map(entry => entry.data))
  return Object.fromEntries(readdirSync(directory).sort()
    .filter(name => name.endsWith('.pwk'))
    .map(name => {
      const source = readFileSync(new URL(name, directory), 'utf8')
      return [`../library/${name}`, !rawSeries && seriesFiles.has(name) ? wholeSeries(source) : source]
    }))
}

// Whole-work audits see prose and references across volumes. Catalogue checks
// request the raw export, and partition checks validate the actual book parts.
function wholeSeries(source) {
  const {series, books, blobs} = JSON.parse(source)
  const whole = {...series}
  for (const [key, rows] of Object.entries(series)) {
    if (Array.isArray(rows)) whole[key] = [...rows, ...books.flatMap(book => book[key] ?? [])]
  }
  whole.blobs = blobs
  return JSON.stringify(whole)
}
