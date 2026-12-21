import fs from 'node:fs'
import path from 'node:path'

/*
  A page per readable book, for search: what the book is, and who and where a
  reader meets at its opening — nothing past it.

  Kathala's promise to a reader is that it never tells them what they have not
  read yet, and these pages keep it. A character's description can give away
  how their story ends ("murdered by the Creature"); a chapter's title can name
  what happens in it, which is why the app withholds the titles of chapters a
  reader has not reached; a place's name can be a reveal ("Mircalla's Hidden
  Tomb"); and a name itself can be one — *The Invisible Man* is "The Stranger"
  for chapters before he is Griffin. So a page carries the catalogue's own words
  (title, author, blurb, size, provenance), and the people and places of the
  opening chapter only, each by the name the book uses by its end.

  Only books with prose — the public-domain ones. The others are references to
  books still in copyright, and a page about each would be a page about someone
  else's book.

  The pages are published with the Library and shown at kathala.net/books/ by a
  rewrite in the app's site, so each names its kathala.net address as canonical.
*/

export const SITE = 'https://kathala.net'
export const LIBRARY_SITE = 'https://kathala-library.netlify.app'

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;')

/** Reading order, as the app computes it: `chapter.number + sortOrder / 1e6`. */
function sortKeys(world) {
  const number = new Map((world.chapters ?? []).map((c) => [c.id, c.number]))
  const keys = new Map()
  for (const e of world.events ?? []) {
    const n = number.get(e.chapterId)
    if (n !== undefined) keys.set(e.id, n + (e.sortOrder ?? 0) / 1_000_000)
  }
  return keys
}

/** Who a scene puts in front of the reader: its cast and its point of view, not those only mentioned. */
const present = (e) => [...(e.involvedCharacterIds ?? []), ...(e.povCharacterId ? [e.povCharacterId] : [])]

/**
 * The name in effect at a place in the book: the last change reached, else the
 * character's own — the app's `nameAt` (`src/lib/characterNames.ts`). A change
 * whose scene cannot be placed is not reached, as there.
 */
export function nameAt(character, cursor, keys) {
  const reached = (character.nameChanges ?? [])
    .map((c, i) => ({ c, i, at: keys.get(c.eventId) }))
    .filter(({ c, at }) => c.name?.trim() && at !== undefined && at <= cursor)
    .sort((a, b) => a.at - b.at || a.i - b.i)
  return reached.at(-1)?.c.name.trim() ?? character.name
}

/**
 * The book's opening: the first chapter anyone appears in, and its people and
 * places in the order a reader meets them. Front matter — a title page, a
 * dedication — puts no one on stage, so it is passed over.
 */
export function openingOf(world) {
  const keys = sortKeys(world)
  const chapters = [...(world.chapters ?? [])].sort((a, b) => a.number - b.number)
  for (const chapter of chapters) {
    const events = (world.events ?? [])
      .filter((e) => e.chapterId === chapter.id && keys.has(e.id))
      .sort((a, b) => keys.get(a.id) - keys.get(b.id))
    if (!events.some((e) => present(e).length)) continue
    const cursor = keys.get(events.at(-1).id)
    const characters = new Map((world.characters ?? []).map((c) => [c.id, c]))
    const markers = new Map((world.locationMarkers ?? []).map((m) => [m.id, m]))
    const people = [], places = [], seen = new Set()
    for (const e of events) {
      for (const id of present(e)) {
        const c = characters.get(id)
        if (!c || seen.has(id)) continue
        seen.add(id)
        people.push(nameAt(c, cursor, keys))
      }
      const m = e.locationMarkerId && markers.get(e.locationMarkerId)
      if (m && !places.includes(m.name)) places.push(m.name)
    }
    return { chapter: chapter.number, people, places }
  }
  return null
}

/** "the-iliad" -> the page's own address. */
export const pageUrl = (id) => `${SITE}/books/${id}/`
export const openUrl = (id) => `${SITE}/#/open/${id}`

const STYLE = `
  :root { --paper:#F6F7F5; --ink:#101418; --slate:#56605E; --line:#D8DCD6; --accent:#176B63; --button-ink:#FFFFFF; }
  @media (prefers-color-scheme: dark) { :root { --paper:#0E1213; --ink:#E8ECE9; --slate:#9AA5A1; --line:#2A3234; --accent:#4FB3A6; --button-ink:#0E1213; } }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--paper); color:var(--ink); font:17px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif; padding:clamp(28px,6vw,64px) clamp(16px,5vw,48px); display:flex; justify-content:center; }
  main { width:100%; max-width:46rem; display:flex; flex-direction:column; gap:24px; }
  header.book { display:flex; gap:24px; align-items:flex-start; flex-wrap:wrap; }
  header.book img { width:9rem; height:auto; border-radius:6px; border:1px solid var(--line); }
  header.book div { flex:1 1 18rem; min-width:0; }
  h1 { font-size:clamp(28px,5vw,40px); line-height:1.15; margin:0 0 6px; letter-spacing:-0.01em; }
  h2 { font-size:18px; margin:0 0 8px; }
  p { margin:0; }
  .by, .size, .small { color:var(--slate); }
  .small { font-size:15px; }
  ul.names { margin:0; padding:0; list-style:none; display:flex; flex-wrap:wrap; gap:8px; }
  ul.names li { border:1px solid var(--line); border-radius:999px; padding:2px 12px; }
  a { color:var(--accent); text-underline-offset:2px; }
  a.open { display:inline-flex; align-items:center; min-height:48px; padding:0 22px; border-radius:8px; background:var(--accent); color:var(--button-ink); font-weight:600; text-decoration:none; }
  a:focus-visible { outline:2px solid var(--accent); outline-offset:3px; }
  nav.foot { border-top:1px solid var(--line); padding-top:16px; display:flex; gap:20px; flex-wrap:wrap; }
`

function shell({ title, description, url, image, jsonLd, body }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kathala">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
${image ? `<meta property="og:image" content="${esc(image)}">\n<meta name="twitter:card" content="summary_large_image">\n` : ''}<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>${STYLE}</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`

function sizeLine(counts = {}) {
  const parts = []
  if (counts.chapters !== undefined) parts.push(plural(counts.chapters, 'chapter', 'chapters'))
  if (counts.characters !== undefined) parts.push(plural(counts.characters, 'character', 'characters'))
  if (counts.locations !== undefined) parts.push(plural(counts.locations, 'place', 'places'))
  return parts.join(' · ')
}

/** The author, without the translator: "Dante Alighieri; translated by …" -> "Dante Alighieri". */
const firstAuthor = (author) => author.split(';')[0].trim()

/** One book's page. `opening` is `openingOf(world)`. */
export function bookPage(entry, opening) {
  const url = pageUrl(entry.id)
  const image = entry.cover ? `${LIBRARY_SITE}/${entry.cover}` : null
  const description = entry.blurb.length > 155 ? `${entry.blurb.slice(0, 152).replace(/\s+\S*$/, '')}…` : entry.blurb
  const list = (names) => `<ul class="names">${names.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>`
  const size = sizeLine(entry.counts)
  const body = `<header class="book">
${image ? `<img src="${esc(image)}" alt="" width="144">\n` : ''}<div>
<h1>${esc(entry.title)}</h1>
<p class="by">${esc(entry.author)}</p>
</div>
</header>
<p>${esc(entry.blurb)}</p>
${size ? `<p class="size">In Kathala: ${esc(size)}, mapped scene by scene.</p>\n` : ''}${opening ? `<section aria-labelledby="who">
<h2 id="who">Who you meet in chapter ${opening.chapter}</h2>
${list(opening.people)}
</section>
${opening.places.length ? `<section aria-labelledby="where">
<h2 id="where">Where it begins</h2>
${list(opening.places)}
</section>
` : ''}` : ''}<p class="small">Nothing past the opening is named here. In Kathala the rest comes as you read: set the chapter you are on, and you see where everyone is, who knows whom and what has happened by then, and nothing from further on.</p>
<p><a class="open" href="${esc(openUrl(entry.id))}">Open ${esc(entry.title)} in Kathala</a></p>
<p class="small">Free, with no account. It runs in your browser and keeps the book on your device.</p>
<p class="small">${esc(entry.notice)}</p>
<nav class="foot" aria-label="More">
<a href="${SITE}/books/">All books</a>
<a href="${SITE}/">Kathala</a>
</nav>`
  return shell({
    title: `${entry.title} — read it with Kathala`,
    description,
    url,
    image,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Book',
      name: entry.title,
      author: { '@type': 'Person', name: firstAuthor(entry.author) },
      description: entry.blurb,
      url,
      ...(image ? { image } : {}),
    },
    body,
  })
}

/** Sorted as a shelf: past a leading article. */
const shelfKey = (title) => title.replace(/^(the|a|an|os|o)\s+/i, '').toLowerCase()

export function indexPage(entries) {
  const sorted = [...entries].sort((a, b) => shelfKey(a.title).localeCompare(shelfKey(b.title)))
  const url = `${SITE}/books/`
  const body = `<header>
<h1>Books to read with Kathala</h1>
<p class="by">${plural(entries.length, 'classic', 'classics')}, each with its people, places and story mapped scene by scene.</p>
</header>
<p>Open one and read it alongside the map: set the chapter you are on, and Kathala shows where everyone is and what has happened by then — and nothing from further on.</p>
<ul>
${sorted.map((e) => `<li><a href="${esc(pageUrl(e.id))}">${esc(e.title)}</a> <span class="by">— ${esc(e.author)}</span></li>`).join('\n')}
</ul>
<nav class="foot" aria-label="More">
<a href="${SITE}/">Kathala</a>
</nav>`
  return shell({
    title: 'Books to read with Kathala',
    description: 'Classic novels and poems with their people, places and story mapped scene by scene, to read alongside without spoilers.',
    url,
    image: null,
    jsonLd: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Books to read with Kathala', url },
    body,
  })
}

export function sitemap(entries) {
  const urls = [`${SITE}/books/`, ...entries.map((e) => pageUrl(e.id))]
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}
</urlset>
`
}

/** The books that get a page: those with prose, as single books. */
export const pagedEntries = (catalogue) => catalogue.entries.filter((e) => e.hasProse && e.kind !== 'series')

/** Write `books/` into `output`, from the catalogue and worlds under `root/library`. */
export function buildBookPages(root, output) {
  const library = path.join(root, 'library')
  const catalogue = JSON.parse(fs.readFileSync(path.join(library, 'index.json'), 'utf8'))
  const entries = pagedEntries(catalogue)
  const dir = path.join(output, 'books')
  fs.rmSync(dir, { recursive: true, force: true })
  fs.mkdirSync(dir, { recursive: true })
  for (const entry of entries) {
    const world = JSON.parse(fs.readFileSync(path.join(library, entry.data), 'utf8'))
    fs.mkdirSync(path.join(dir, entry.id), { recursive: true })
    fs.writeFileSync(path.join(dir, entry.id, 'index.html'), bookPage(entry, openingOf(world)))
  }
  fs.writeFileSync(path.join(dir, 'index.html'), indexPage(entries))
  fs.writeFileSync(path.join(dir, 'sitemap.xml'), sitemap(entries))
  return entries.length
}
