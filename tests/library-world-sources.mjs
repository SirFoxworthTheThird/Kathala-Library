import { readFileSync, readdirSync } from 'node:fs'

const directory = new URL('../library/', import.meta.url)

// Test the shipped bytes without passing large PWKs through Vite's JavaScript transform.
export function readLibraryWorldSources() {
  return Object.fromEntries(readdirSync(directory).sort()
    .filter(name => name.endsWith('.pwk'))
    .map(name => [`../library/${name}`, readFileSync(new URL(name, directory), 'utf8')]))
}
