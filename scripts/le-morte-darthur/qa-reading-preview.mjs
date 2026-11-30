import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import path from 'node:path'
import fs from 'node:fs'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'

const [app, base] = process.argv.slice(2)
assert.ok(app && base, 'Pass the Kathala checkout and the local preview URL.')
const {chromium} = createRequire(path.resolve(app, 'package.json'))('playwright')
const fixtureOverride = process.argv.find(arg => arg.startsWith('--fixture='))?.slice('--fixture='.length)
const fixture = fixtureOverride ? path.resolve(fixtureOverride) : fileURLToPath(new URL('./reading-preview.pwk', import.meta.url))
const fromLibrary = process.argv.includes('--library-download')
const browser = await chromium.launch()
try {
  const captureViewport = process.argv.includes('--wide-viewport')
  const page = await browser.newPage(captureViewport ? {viewport: {width: 1920, height: 1080}} : {})
  const errors = []
  const failedRequests = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('requestfailed', request => failedRequests.push(`${request.method()} ${request.url()} ${request.failure()?.errorText}`))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.addInitScript(() => localStorage.setItem('kathala-tutorial', JSON.stringify({step: 0, done: true})))
  await page.goto(base)
  let libraryDownload
  if (fromLibrary) {
    await page.getByRole('button', {name: 'Library', exact: true}).click()
    const title = 'Le Morte d’Arthur'
    const card = page.locator('li').filter({has: page.getByRole('heading', {name: title, exact: true})})
    const cover = card.getByRole('img', {name: `${title} cover`, exact: true})
    await cover.scrollIntoViewIfNeeded()
    const coverURL = await cover.evaluate(async image => {
      await image.decode()
      return image.currentSrc
    })
    const [response] = await Promise.all([
      page.waitForResponse(response => new URL(response.url()).pathname.endsWith('/library/le-morte-darthur.pwk'),
        {timeout: 90000}),
      card.getByRole('button', {name: /^Download \(/}).click(),
    ])
    assert.ok(response.ok(), `Library download returned ${response.status()}`)
    libraryDownload = {url: response.url(), coverURL, status: response.status()}
  } else {
    await page.locator('input[type="file"][accept=".pwk,.pwb,application/json"]').setInputFiles(fixture)
  }
  try {
    await page.waitForURL(/worlds\/le-morte-darthur-world(?:\/|$)/, {timeout: 90000})
  } catch (error) {
    console.error('Import page:', (await page.locator('body').innerText()).slice(0, 3000), errors)
    throw error
  }
  try {
    await page.getByRole('heading', {name: 'Le Morte d’Arthur', exact: true}).waitFor({timeout: 120000})
    await page.getByText('Reading mode is on', {exact: true}).waitFor({timeout: 120000})
  } catch (error) {
    const state = await page.evaluate(async () => {
      const db = window.__pwdb
      if (!db) return null
      const id = 'le-morte-darthur-world'
      const world = await db.worlds.get(id)
      return {
        readingMode: world?.readingMode,
        events: await db.events.where('worldId').equals(id).count(),
        timelines: await db.timelines.where('worldId').equals(id).count(),
        route: window.location.hash,
        placeholders: [...document.querySelectorAll('main .animate-pulse, main .animate-spin')]
          .map(node => node.className).slice(0, 12),
      }
    })
    console.error('Reading mode startup:', state, (await page.locator('body').innerText()).slice(0, 3000), errors, failedRequests)
    throw error
  }
  const next = page.getByRole('button', {name: 'Next moment', exact: true})
  for (let step = 0; step < 5; step++) await next.click()
  const fixtureBytes = fs.readFileSync(fixture)
  const fixtureSha256 = createHash('sha256').update(fixtureBytes).digest('hex')
  const world = JSON.parse(fixtureBytes)
  const artworkBytes = blob => {
    assert.ok(blob?.dataBase64 || blob?.url, blob?.id)
    if (blob.dataBase64) return Buffer.from(blob.dataBase64, 'base64')
    assert.match(blob.url, /^library\/le-morte-darthur\/art\/generated\/[a-z0-9-]+\.webp$/)
    return fs.readFileSync(path.join(path.dirname(fixture), blob.url.slice('library/'.length)))
  }
  const evidence = {fixtureSha256, mapLayers: [], gateways: [], itemArt: [], portraits: []}
  const report = process.argv.find(arg => arg.startsWith('--report='))?.slice('--report='.length)
  if (libraryDownload) {
    // Verify the static response without transferring a second browser-sized
    // buffer into the harness.
    const response = await fetch(libraryDownload.url)
    assert.ok(response.ok && response.body, libraryDownload.url)
    const digest = createHash('sha256')
    for await (const chunk of response.body) digest.update(chunk)
    assert.equal(digest.digest('hex'), fixtureSha256, 'Library download differs from the staged PWK')
    const coverBlob = world.blobs.find(blob => blob.id === world.world.coverImageId)
    const coverResponse = await fetch(libraryDownload.coverURL)
    assert.ok(coverBlob && coverResponse.ok)
    assert.ok(Buffer.from(await coverResponse.arrayBuffer()).equals(artworkBytes(coverBlob)),
      'Library card cover differs from the PWK cover')
    evidence.libraryDownload = libraryDownload
  }
  const worldUrl = new URL('/#/worlds/le-morte-darthur-world/', base).href
  const chaptersById = new Map(world.chapters.map(chapter => [chapter.id, chapter]))
  async function waitForMoment(event) {
    const chapter = chaptersById.get(event.chapterId)
    assert.ok(chapter, event.id)
    const label = `Ch.${chapter.number} · ${chapter.title} — ${event.title} (open timeline)`
    await page.getByTitle(label, {exact: true}).waitFor()
  }
  if (process.argv.includes('--reader-pages') || process.argv.includes('--author-pages')) {
    const readerRoutes = ['', 'timeline', 'calendar', 'characters', 'maps', 'items',
      'relationships', 'arc', 'lore', 'factions', 'knowledge', 'settings']
    const usesBookRoute = await page.getByRole('link', {name: 'Book', exact: true}).count() > 0
    async function visitPage(route, readingMode) {
      const url = worldUrl + route
      const expectedRoute = usesBookRoute && ['timeline', 'corkboard'].includes(route) ? 'manuscript' : route
      const expectedHash = new URL(worldUrl + expectedRoute).hash.replace(/\/$/, '')
      if (page.url() !== url) await page.goto(url)
      const main = page.locator('main').filter({visible: true})
      try {
        await page.waitForURL(url => url.hash.replace(/\/$/, '') === expectedHash, {timeout: 120000})
        await main.waitFor({timeout: 120000})
        await page.waitForFunction(() => [...document.querySelectorAll('main')].some(element =>
          element.getClientRects().length && element.innerText.trim()), null, {timeout: 120000})
      } catch (error) {
        const mode = readingMode ? 'reading' : 'author'
        const content = (await page.locator('body').innerText({timeout: 1000}).catch(() => '')).slice(0, 1000)
        throw new Error(`Kathala ${mode} ${route || 'dashboard'} did not render at ${page.url()}.\n${content}`,
          {cause: error})
      }
      if (!route && readingMode) await page.getByText('Reading mode is on', {exact: true}).waitFor({timeout: 120000})
      if (route === 'settings') {
        const name = readingMode ? 'Turn off reading mode' : 'Turn on reading mode'
        await main.getByRole('button', {name, exact: true}).waitFor()
      }
      assert.equal(new URL(page.url()).hash.replace(/\/$/, ''), expectedHash,
        `Unexpected route while visiting ${route || 'dashboard'}`)
      return route || 'dashboard'
    }
    if (process.argv.includes('--reader-pages')) {
      evidence.readerPages = []
      for (const route of readerRoutes) evidence.readerPages.push(await visitPage(route, true))
    }
    if (process.argv.includes('--author-pages')) {
      await visitPage('settings', true)
      await page.getByRole('button', {name: 'Turn off reading mode', exact: true}).click()
      await page.getByRole('button', {name: 'Turn on reading mode', exact: true}).waitFor({timeout: 120000})
      evidence.authorPages = []
      const authorRoutes = [...readerRoutes, 'manuscript', 'corkboard', 'structure']
      const requestedRoutes = process.argv.filter(value => value.startsWith('--author-route='))
        .map(value => value.slice('--author-route='.length))
      assert.ok(requestedRoutes.every(route => authorRoutes.includes(route)), 'Unknown author route')
      for (const route of requestedRoutes.length ? requestedRoutes : authorRoutes) {
        evidence.authorPages.push(await visitPage(route, false))
      }
      await visitPage('settings', false)
      await page.getByRole('button', {name: 'Turn on reading mode', exact: true}).click()
      await page.getByRole('button', {name: 'Turn off reading mode', exact: true}).waitFor({timeout: 120000})
    }
  }
  async function selectMoment(event, destination) {
    await page.evaluate(() => window.__pwdb.worlds.update('le-morte-darthur-world', {readingMode: false}))
    await page.goto(worldUrl + 'manuscript')
    await page.getByTitle(event.title, {exact: true}).first().click()
    await waitForMoment(event)
    // Leave the author surface before restoring reading mode.
    await page.goto(worldUrl + (destination ?? 'timeline'))
    await waitForMoment(event)
    await page.evaluate(() => window.__pwdb.worlds.update('le-morte-darthur-world', {readingMode: true}))
    await page.getByRole('link', {name: 'Manuscript', exact: true}).first().waitFor({state: 'detached'})
  }
  const timedFacts = world.knowledgeFacts.filter(fact => fact.readerLearnsAtEventId)
  const eventOrder = new Map(world.events.map((event, index) => [event.id, index]))
  const knowledgeOnly = process.argv.includes('--knowledge-only')
  const knowledgeIds = process.argv.includes('--knowledge-reveals') ? timedFacts.map(fact => fact.id) :
    process.argv.filter(arg => arg.startsWith('--knowledge-reveal=')).map(arg => arg.slice('--knowledge-reveal='.length))
  assert.ok(!knowledgeOnly || knowledgeIds.length > 0, 'Select knowledge reveals with --knowledge-reveals or --knowledge-reveal=ID.')
  for (const id of knowledgeIds) {
    const fact = world.knowledgeFacts.find(row => row.id === id)
    assert.ok(fact, `Unknown knowledge fact: ${id}`)
    const index = world.events.findIndex(event => event.id === fact.readerLearnsAtEventId)
    assert.ok(index > 0, `No preceding moment for ${id}`)
    const earlierFact = timedFacts.find(candidate => eventOrder.get(candidate.readerLearnsAtEventId) < index)
    const offstageSubject = fact.tags?.find(tag => tag.startsWith('offstage-death:'))?.slice('offstage-death:'.length)
    if (offstageSubject) {
      const reportEvent = world.events[index]
      assert.ok(!reportEvent.involvedCharacterIds.includes(offstageSubject), reportEvent.id)
      assert.ok(!world.characterSnapshots.some(snapshot =>
        snapshot.eventId === reportEvent.id && snapshot.characterId === offstageSubject), reportEvent.id)
    }
    const visibility = []
    for (const [event, visible] of [[world.events[index - 1], false], [world.events[index], true]]) {
      await selectMoment(event, 'knowledge')
      try {
        await page.getByRole('heading', {name: 'Knowledge', exact: true}).waitFor()
      } catch (error) {
        const pageText = (await page.locator('main').allTextContents()).join('\n').slice(0, 1200)
        throw new Error(`Knowledge route did not render for ${id} at ${event.id}. URL: ${page.url()}\n${pageText}`, {cause: error})
      }
      await waitForMoment(event)
      const factCards = page.locator('main button p')
      if (!visible && earlierFact) await factCards.and(page.getByText(earlierFact.title, {exact: true})).waitFor()
      await factCards.and(page.getByText(fact.title, {exact: true})).waitFor({state: visible ? 'visible' : 'detached'})
      visibility.push({eventId: event.id, visible})
    }
    evidence.knowledgeReveals ??= []
    evidence.knowledgeReveals.push({id, visibility, ...(offstageSubject && {offstageSubject})})
    if (report) fs.writeFileSync(report, JSON.stringify({...evidence, incomplete: true}, null, 2) + '\n')
  }
  const relationshipIds = process.argv.filter(arg => arg.startsWith('--relationship-reveal='))
    .map(arg => arg.slice('--relationship-reveal='.length))
  if (process.argv.includes('--companions-reveal')) relationshipIds.push('morte-relationship-dinadan-palamides')
  for (const id of relationshipIds) {
    const rel = world.relationships.find(row => row.id === id)
    assert.ok(rel, id)
    const start = world.events.findIndex(event => event.id === rel.startEventId)
    assert.ok(start > 0)
    const edge = page.locator(`[data-testid="rf__edge-${rel.id}"]`)
    for (const [event, visible] of [[world.events[start - 1], false], [world.events[start], true]]) {
      await selectMoment(event)
      await page.goto(worldUrl + 'relationships')
      await page.locator('.react-flow__node').first().waitFor()
      await edge.waitFor({state: visible ? 'attached' : 'detached'})
    }
    evidence.relationshipReveals ??= []
    evidence.relationshipReveals.push({id, before: world.events[start - 1].id, at: rel.startEventId})
  }
  if (process.argv.includes('--love-drink-reveal')) {
    const relId = 'morte-relationship-tristram-isoud'
    const change = world.relationshipSnapshots.find(row => row.id === relId + '-lovers')
    const index = world.events.findIndex(event => event.id === change.eventId)
    assert.ok(index > 0)
    const edge = page.locator(`[data-testid="rf__edge-${relId}"]`)
    for (const [event, label] of [[world.events[index - 1], 'Patient and healer'], [world.events[index], 'Lovers']]) {
      await selectMoment(event)
      await page.goto(worldUrl + 'relationships')
      await edge.waitFor({state: 'attached'})
      await page.locator(`[data-edge-label="${relId}"]`).and(page.getByText(label, {exact: true}))
        .waitFor({state: 'attached'})
    }
    evidence.loveDrinkReveal = {before: world.events[index - 1].id, at: change.eventId}
  }
  if (process.argv.includes('--excalibur-hide')) {
    const scenes = [3, 4, 7].map(cut => world.events.find(event => event.id === `morte-book-21-chapter-5-source-${cut}`))
    const itemCard = page.locator('a[href$="/items/morte-item-excalibur"]')
    const lost = itemCard.getByTitle('Condition: lost', {exact: true})
    for (const [index, event] of scenes.entries()) {
      if (index < 2) {
        await selectMoment(event, 'items/morte-item-excalibur')
        const expected = [/^carried by Bedevere/, 'left at Trees below the chapel'][index]
        await page.getByText(expected).first().waitFor()
      }
      if (index === 0) assert.equal(await page.getByText('left at Trees below the chapel').count(), 0)
      if (index < 2) await page.goto(worldUrl + 'items')
      else await selectMoment(event, 'items')
      await itemCard.waitFor()
      await lost.waitFor({state: index < 2 ? 'detached' : 'visible'})
    }
    evidence.excaliburHide = scenes.map(event => event.id)
  }
  if (process.argv.includes('--barge-placement')) {
    const boarding = world.events.findIndex(event => event.id === 'morte-book-21-chapter-5-source-9')
    assert.ok(boarding > 0)
    const itemUrl = worldUrl + 'items/morte-item-arthur-barge'
    const whereabouts = page.getByText('left at Water off the landing', {exact: true})
    await selectMoment(world.events[boarding - 1])
    await page.goto(itemUrl)
    await whereabouts.waitFor({state: 'detached'})
    await selectMoment(world.events[boarding])
    await page.goto(itemUrl)
    await whereabouts.first().waitFor()
    evidence.bargePlacement = {before: world.events[boarding - 1].id, at: world.events[boarding].id}
  }
  if (process.argv.includes('--urbino-placement')) {
    const at = world.events.findIndex(event => event.id === 'morte-book-5-chapter-12-source-10')
    assert.ok(at > 0)
    const route = 'items/morte-item-urbino-banner'
    const placement = page.locator('main li').filter({hasText: /left at .*walls/i})
    for (const [event, visible] of [[world.events[at - 1], false], [world.events[at], true]]) {
      await selectMoment(event, route)
      if (visible) await placement.first().waitFor()
      else assert.equal(await placement.count(), 0)
    }
    evidence.urbinoPlacement = {before: world.events[at - 1].id, at: world.events[at].id}
  }
  const loreIds = process.argv.filter(arg => arg.startsWith('--lore-reveal='))
    .map(arg => arg.slice('--lore-reveal='.length))
  const checkArthurTombLore = process.argv.includes('--tomb-lore-reveal')
  if (checkArthurTombLore) loreIds.push('morte-lore-arthur-tomb')
  for (const id of new Set(loreIds)) {
    const lore = world.lorePages.find(row => row.id === id)
    assert.ok(lore, id)
    const index = world.events.findIndex(event => event.id === lore.visibleFromEventId)
    assert.ok(index > 0)
    for (const [event, state] of [[world.events[index - 1], 'detached'], [world.events[index], 'visible']]) {
      await selectMoment(event)
      await page.goto(worldUrl + 'lore')
      await page.getByText(lore.title, {exact: true}).waitFor({state})
    }
    const revelation = {before: world.events[index - 1].id, at: lore.visibleFromEventId}
    if (checkArthurTombLore && id === 'morte-lore-arthur-tomb') evidence.tombLoreReveal = revelation
    evidence.loreReveals ??= []
    evidence.loreReveals.push({id, ...revelation})
  }
  if (process.argv.includes('--colombe-reveal')) {
    const character = world.characters.find(row => row.id === 'morte-character-colombe')
    const change = character.nameChanges[0]
    const index = world.events.findIndex(event => event.id === change.eventId)
    assert.ok(index > 0)
    for (const [event, name] of [[world.events[index - 1], character.name], [world.events[index], change.name]]) {
      await selectMoment(event)
      await page.goto(worldUrl + 'characters/' + character.id)
      await page.getByRole('heading', {name, exact: true}).waitFor()
    }
    evidence.colombeReveal = {before: world.events[index - 1].id, at: change.eventId}
  }
  if (process.argv.includes('--name-transitions')) {
    const transitions = [
      ['gareth', 'morte-book-1-chapter-19-source-2', 'Gareth'],
      ['gareth', 'morte-book-7-chapter-1-source-2', 'The young petitioner'],
      ['gareth', 'morte-book-7-chapter-1-source-5', 'Beaumains'],
      ['gareth', 'morte-book-7-chapter-5-source-2', 'Gareth'],
      ['la-cote-male-taile', 'morte-book-7-chapter-27-source', 'La Cote Male Taile'],
      ['la-cote-male-taile', 'morte-book-9-chapter-1-source', 'Breunor le Noire'],
      ['la-cote-male-taile', 'morte-book-9-chapter-1-source-8', 'La Cote Male Taile'],
      ['evelake', 'morte-book-14-chapter-3-source-4', 'The wounded king at the monastery'],
      ['evelake', 'morte-book-14-chapter-3-source-6', 'Evelake'],
      ['evelake', 'morte-book-17-chapter-18-source', 'Mordrains'],
    ]
    evidence.nameTransitions = []
    for (const [identity, eventId, name] of transitions) {
      const event = world.events.find(row => row.id === eventId)
      assert.ok(event, eventId)
      await selectMoment(event)
      await page.goto(worldUrl + 'characters/morte-character-' + identity)
      await page.getByRole('heading', {name, exact: true}).waitFor()
      evidence.nameTransitions.push({identity, eventId, name})
      console.log(`Verified ${name} at ${eventId}.`)
    }
  }
  const playbackOnly = process.argv.includes('--playback-only')
  if (playbackOnly || process.argv.includes('--playback')) {
    const rawLimit = process.argv.find(arg => arg.startsWith('--limit='))?.slice('--limit='.length)
    const limit = rawLimit === undefined ? world.events.length : Number(rawLimit)
    assert.ok(Number.isInteger(limit) && limit > 0 && limit <= world.events.length)
    const rawFrom = process.argv.find(arg => arg.startsWith('--playback-from='))?.slice('--playback-from='.length)
    const firstIndex = rawFrom === undefined ? 0 : Number(rawFrom) - 1
    assert.ok(Number.isInteger(firstIndex) && firstIndex >= 0 && firstIndex < limit)
    const route = process.argv.includes('--playback-on-timeline') ? 'timeline' : 'maps'
    const range = firstIndex ? `-from-${firstIndex + 1}` : ''
    const checkpoint = new URL(`./preview-playback-${fixtureSha256.slice(0, 12)}${range}.json`, import.meta.url)
    const visited = []
    if (process.argv.includes('--resume-playback')) {
      const previous = JSON.parse(fs.readFileSync(checkpoint, 'utf8'))
      assert.equal(previous.fixtureSha256, fixtureSha256)
      assert.equal(previous.total, world.events.length)
      assert.equal(previous.visited.length, previous.completed)
      assert.equal(previous.firstIndex ?? 0, firstIndex)
      assert.ok(previous.completed > 0 && firstIndex + previous.completed < limit)
      assert.deepEqual(previous.visited, world.events.slice(firstIndex, firstIndex + previous.completed).map(event => event.id))
      visited.push(...previous.visited)
    }
    const startIndex = firstIndex + visited.length
    const startEvent = world.events[Math.max(0, startIndex - 1)]
    await selectMoment(startEvent)
    await page.goto(worldUrl + route)
    if (startIndex) {
      await waitForMoment(startEvent)
      await next.click()
    }
    for (let index = startIndex; index < limit; index++) {
      const event = world.events[index]
      await waitForMoment(event)
      await page.waitForFunction(() => Array.from(document.querySelectorAll('img.leaflet-image-layer'))
        .every(image => image.complete && image.naturalWidth > 0))
      assert.deepEqual(errors, [], event.id)
      visited.push(event.id)
      if ((index + 1) % 25 === 0 || index + 1 === limit) {
        fs.writeFileSync(checkpoint, JSON.stringify({
          fixtureSha256, total: world.events.length, firstIndex, completed: visited.length,
          complete: firstIndex === 0 && visited.length === world.events.length, visited,
        }, null, 2) + '\n')
        console.log(`Preview playback ${index + 1}/${world.events.length}`)
      }
      if (index + 1 < limit) await next.click()
    }
  }
  function eventAtLayer(layer, includeLateMarkers) {
    const markers = new Set(world.locationMarkers.filter(row => row.mapLayerId === layer.id).map(row => row.id))
    const onLayer = new Set(world.characterSnapshots.filter(row => row.currentMapLayerId === layer.id).map(row => row.eventId))
    if (includeLateMarkers) {
      return world.events.findLast(row => onLayer.has(row.id) || markers.has(row.locationMarkerId))
    }
    // A narrator can describe the place before a scene reveals its map.
    return world.events.find(row => onLayer.has(row.id) && markers.has(row.locationMarkerId)) ??
      world.events.find(row => onLayer.has(row.id)) ??
      world.events.find(row => markers.has(row.locationMarkerId))
  }
  async function assertRelief(layer) {
    const mapBlob = world.blobs.find(row => row.id === layer.imageId)
    assert.ok(mapBlob, layer.name)
    const expectedHash = createHash('sha256').update(artworkBytes(mapBlob)).digest('hex')
    await page.waitForFunction(async ({width, height, expectedHash}) => {
      const image = [...document.querySelectorAll('img.leaflet-image-layer')].at(-1)
      if (!image?.complete || image.naturalWidth !== width || image.naturalHeight !== height) return false
      // A previous layer's object URL can be revoked during the transition.
      const response = await fetch(image.src).catch(() => null)
      if (!response?.ok) return false
      const digest = await crypto.subtle.digest('SHA-256', await response.arrayBuffer())
      return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('') === expectedHash
    }, {width: layer.imageWidth, height: layer.imageHeight, expectedHash}, {polling: 250})
  }
  const requestedLayers = process.argv.filter(arg => arg.startsWith('--map=')).map(arg => arg.slice(6))
  const startLayer = process.argv.find(arg => arg.startsWith('--map-from='))?.slice('--map-from='.length)
  const startLayerIndex = startLayer ? world.mapLayers.findIndex(layer => layer.id === startLayer) : 0
  assert.ok(startLayerIndex >= 0, `Unknown starting map layer: ${startLayer}`)
  const gatewaysOnly = process.argv.includes('--gateways-only')
  const pagesOnly = process.argv.includes('--pages-only')
  const layersToCheck = playbackOnly || gatewaysOnly || knowledgeOnly || pagesOnly || process.argv.includes('--portraits-only') ? [] : requestedLayers.length
    ? requestedLayers.map(id => {
      const layer = world.mapLayers.find(row => row.id === id)
      assert.ok(layer, `Unknown map layer: ${id}`)
      return layer
    })
    : world.mapLayers.slice(startLayerIndex)
  for (const [flag, reportKey, title, before, after] of [
    ['--beale-regard-disclosure', 'bealeRegardDisclosure', 'Ruins of La Beale Regard',
      'morte-book-10-chapter-37-source-6', 'morte-book-10-chapter-38-source-8'],
    ['--pellam-disclosure', 'pellamDisclosure', 'Ruins of Pellam’s castle',
      'morte-book-2-chapter-15-source-7', 'morte-book-2-chapter-15-source-8'],
    ['--liones-disclosure', 'lionesDisclosure', 'Castle and country of Liones in Book X',
      'morte-book-10-chapter-50-source-11', 'morte-book-10-chapter-50-source-13'],
  ]) {
    if (!process.argv.includes(flag)) continue
    evidence[reportKey] = []
    for (const [eventId, expected] of [[before, false], [after, true]]) {
      const event = world.events.find(row => row.id === eventId)
      assert.ok(event, eventId)
      await selectMoment(event)
      await page.goto(worldUrl + 'maps')
      await page.locator('button[data-map-layer]').first().waitFor()
      const map = page.locator('button[data-map-layer]').and(page.getByTitle(title, {exact: true}))
      await map.waitFor({state: expected ? 'visible' : 'hidden'})
      evidence[reportKey].push({eventId, visible: expected})
    }
  }
  if (process.argv.includes('--sarras-disclosure')) {
    const succession = world.events.findIndex(row => row.id === 'morte-book-17-chapter-22-source-3')
    assert.ok(succession > 0)
    for (const [event, revealed] of [[world.events[succession - 1], false], [world.events[succession], true]]) {
      await selectMoment(event)
      await page.goto(worldUrl + 'maps')
      await page.locator('button[data-map-layer]').and(page.getByTitle('Sarras', {exact: true})).click()
      const map = page.locator('.leaflet-container').first()
      const square = map.getByText('Public square at Sarras', {exact: true})
      await map.locator('img.leaflet-image-layer').last().waitFor()
      await square.waitFor({state: revealed ? 'visible' : 'hidden'})
      evidence.sarrasDisclosure ??= []
      evidence.sarrasDisclosure.push({eventId: event.id, revealed})
    }
  }
  const captures = process.argv.find(arg => arg.startsWith('--map-captures='))?.slice('--map-captures='.length)
  const playbackRoutes = [
    ['--corbin-map-playback', 'corbinMapPlayback', 4, [
      ['source-6', 'morte-map-corbin'],
      ['source-7', 'morte-map-corbin-garden'],
      ['source-9', 'morte-map-corbin-garden'],
      ['source-10', 'morte-map-corbin-recovery'],
    ]],
    ['--bliant-map-playback', 'bliantMapPlayback', 6, [
      ['source-4', 'morte-map-corbin-recovery'],
      ['source-5', 'morte-map-castle-bliant'],
      ['source-6', 'morte-map-castle-bliant'],
    ]],
  ]
  for (const [flag, key, chapterNumber, cuts] of playbackRoutes) {
    if (!process.argv.includes(flag)) continue
    const route = cuts.map(([cut, layerId]) => ({
      event: world.events.find(event => event.id === `morte-book-12-chapter-${chapterNumber}-${cut}`),
      layer: world.mapLayers.find(layer => layer.id === layerId),
    }))
    await selectMoment(route[0].event, 'maps')
    await page.getByTitle('Play story on the map', {exact: true}).click()
    evidence[key] = []
    for (const {event, layer} of route) {
      const chapter = chaptersById.get(event.chapterId)
      const cursor = page.getByTitle(`Playing… Ch.${chapter.number} · ${event.title}`, {exact: true})
      await cursor.waitFor()
      await assertRelief(layer)
      const canvas = page.locator('.leaflet-container').last()
      await page.waitForFunction(() => {
        const canvas = [...document.querySelectorAll('.leaflet-container')].at(-1)
        const wrapper = canvas?.closest('div.relative.flex-1.overflow-hidden')
        return wrapper && getComputedStyle(wrapper).opacity === '1' &&
          wrapper.getAnimations().every(animation => animation.playState !== 'running')
      })
      assert.ok(await cursor.isVisible(), `Map settled after playback moved on from ${event.id}`)
      const capture = captures ? `${event.id}-playback.png` : null
      if (capture) {
        fs.mkdirSync(captures, {recursive: true})
        await canvas.screenshot({path: path.join(captures, capture)})
      }
      evidence[key].push({eventId: event.id, layerId: layer.id, ...(capture && {capture})})
    }
    await page.getByTitle('Pause', {exact: true}).click()
  }
  const requestedMarkers = process.argv.filter(arg => arg.startsWith('--focus-marker='))
    .map(arg => arg.slice('--focus-marker='.length))
  for (const id of requestedMarkers) {
    assert.ok(world.locationMarkers.some(marker => marker.id === id), `Unknown marker: ${id}`)
  }
  const focusMapMarkers = requestedMarkers.length > 0 || process.argv.includes('--focus-map-markers')
  const auditMapMarkers = focusMapMarkers || process.argv.includes('--map-markers')
  const includeLateMarkers = process.argv.includes('--map-last-use')
  const authorMapSweep = process.argv.includes('--author-map-sweep')
  const mapFailures = []
  if (captures) fs.mkdirSync(captures, {recursive: true})
  if (authorMapSweep) {
    await page.evaluate(worldId => window.__pwdb.worlds.update(worldId, {readingMode: false}), world.world.id)
    await page.goto(worldUrl + 'maps')
    evidence.mapMode = 'author'
  }
  for (const layer of layersToCheck) {
    const requestedEventId = process.argv.find(arg => arg.startsWith(`--map-event=${layer.id}:`))
      ?.slice(`--map-event=${layer.id}:`.length)
    const event = requestedEventId ? world.events.find(row => row.id === requestedEventId) : eventAtLayer(layer, includeLateMarkers)
    if (!authorMapSweep && !event) {
      mapFailures.push({id: layer.id, eventId: requestedEventId ?? null,
        message: 'No reading event found for this layer'})
      console.error(`No reading event found for ${layer.name}.`)
      continue
    }
    try {
      if (!authorMapSweep) {
        await selectMoment(event)
        await page.goto(worldUrl + 'maps')
      }
      await page.locator('button[data-map-layer]').and(page.getByTitle(layer.name, {exact: true})).click()
      await assertRelief(layer)
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error
      const displayedLayers = await page.locator('button[data-map-layer]').evaluateAll(buttons =>
        buttons.map(button => button.title))
      const visiblePageText = (await page.locator('main').allTextContents()).join('\n').slice(0, 1200)
      mapFailures.push({id: layer.id, eventId: authorMapSweep ? null : event.id, route: new URL(page.url()).hash,
        displayedLayers, visiblePageText, message: error.message})
      if (report) fs.writeFileSync(report, JSON.stringify({...evidence, mapFailures, incomplete: true}, null, 2) + '\n')
      console.error(`Map check timed out for ${layer.name} at ${authorMapSweep ? 'author mode' : event.id}`)
      continue
    }
    const capture = captures ? path.join(captures, `${layer.id}.png`) : null
    const mapEvidence = {id: layer.id, eventId: authorMapSweep ? null : event.id,
      ...(capture && {capture: path.basename(capture)})}
    if (auditMapMarkers) {
      const expectedMarkers = world.locationMarkers.filter(marker => marker.mapLayerId === layer.id)
      const canvas = page.locator('.leaflet-container').first()
      const labels = canvas.locator('.leaflet-marker-icon')
      const sceneMarker = expectedMarkers.find(marker => marker.id === event?.locationMarkerId)
      // Leaflet suppresses labels at low zoom or when they would collide. Keep
      // exact labels as positive evidence and record the rest as unverified.
      if (sceneMarker) await labels.filter({hasText: sceneMarker.name}).first().waitFor({state: 'attached', timeout: 2000}).catch(error => {
        if (error.name !== 'TimeoutError') throw error
      })
      const observed = await labels.evaluateAll(icons => icons.map(icon => ({
        lines: icon.innerText.split('\n').map(line => line.trim()).filter(Boolean),
        position: icon.style.transform,
      })))
      const match = marker => expectedMarkers.filter(candidate => candidate.name === marker.name &&
        candidate.iconType === marker.iconType).length === 1 && observed.some(icon =>
        icon.lines[0] === marker.name && icon.lines[1]?.split(/\s/)[0].toLowerCase() === marker.iconType.toLowerCase())
      mapEvidence.markerAudit = {
        renderedIcons: observed,
        matchedLabelIds: expectedMarkers.filter(match).map(marker => marker.id),
        unverifiedLabelIds: expectedMarkers.filter(marker => !match(marker)).map(marker => marker.id),
      }
    }
    if (capture) await page.locator('.leaflet-container').first().screenshot({path: capture, animations: 'disabled'})
    const markersToFocus = requestedMarkers.length
      ? requestedMarkers.filter(id => world.locationMarkers.some(marker => marker.id === id && marker.mapLayerId === layer.id))
      : mapEvidence.markerAudit?.unverifiedLabelIds ?? []
    if (focusMapMarkers && markersToFocus.length) {
      const section = page.locator('button[aria-expanded]').and(page.getByRole('button', {name: /^Locations\s*\d+$/}))
      if (await section.getAttribute('aria-expanded') === 'false') await section.click()
      const canvas = page.locator('.leaflet-container').first()
      const focused = []
      for (const id of markersToFocus) {
        const marker = world.locationMarkers.find(row => row.id === id)
        const row = page.getByRole('button', {name: marker.name, exact: true}).filter({has: page.getByTitle(marker.name, {exact: true})})
        if (await row.count() !== 1) continue
        await row.click()
        const label = canvas.locator('.leaflet-marker-icon').getByText(marker.name, {exact: true})
        await label.waitFor()
        const closeup = captures ? `${id}.png` : null
        if (closeup) await canvas.screenshot({
          path: path.join(captures, closeup),
          animations: 'disabled',
          style: 'div.absolute.inset-y-0.right-0:has(button[aria-label="Close location panel"]) { visibility: hidden !important; }',
        })
        focused.push({id, ...(closeup && {capture: closeup})})
      }
      mapEvidence.markerAudit.focused = focused
    }
    evidence.mapLayers.push(mapEvidence)
    if (report) {
      fs.writeFileSync(report, JSON.stringify({...evidence, mapFailures, incomplete: true}, null, 2) + '\n')
    }
    console.log(`Decoded ${layer.name} in ${authorMapSweep ? 'author mode' : `reading mode at ${event.id}`}.`)
  }
  if (authorMapSweep) {
    await page.evaluate(worldId => window.__pwdb.worlds.update(worldId, {readingMode: true}), world.world.id)
  }
  const requestedGateways = process.argv.filter(arg => arg.startsWith('--gateway=')).map(arg => arg.slice(10))
  if (gatewaysOnly || process.argv.includes('--gateways') || requestedGateways.length) {
    const gateways = world.locationMarkers.filter(marker => marker.linkedMapLayerId)
    assert.ok(gateways.length, 'No gateways in the fixture')
    const selectedGateways = gatewaysOnly || process.argv.includes('--gateways') ? gateways : requestedGateways.map(id => {
      const gateway = gateways.find(marker => marker.id === id)
      assert.ok(gateway, `Unknown gateway: ${id}`)
      return gateway
    })
    for (const gateway of selectedGateways) {
      const parent = world.mapLayers.find(layer => layer.id === gateway.mapLayerId)
      const child = world.mapLayers.find(layer => layer.id === gateway.linkedMapLayerId)
      assert.equal(child.parentMapId, parent.id)
      assert.equal(gateways.filter(marker => marker.linkedMapLayerId === child.id).length, 1)
      const event = eventAtLayer(child)
      assert.ok(event, child.name)
      await selectMoment(event)
      await page.goto(worldUrl + 'maps')
      const ancestry = [child, parent]
      for (let ancestor = parent; ancestor.parentMapId;) {
        ancestor = world.mapLayers.find(layer => layer.id === ancestor.parentMapId)
        assert.ok(ancestor, gateway.id)
        assert.ok(!ancestry.includes(ancestor), `Cyclic map ancestry: ${gateway.id}`)
        ancestry.push(ancestor)
      }
      const itinerary = ancestry.reverse()
      const layerButton = layer => page.locator('button[data-map-layer]')
        .and(page.getByTitle(layer.name, {exact: true}))
      await layerButton(itinerary[0]).click()

      const locations = page.locator('button[aria-expanded]').filter({hasText: /^Locations/i})
      for (const nextLayer of itinerary.slice(1)) {
        const entrance = gateways.find(marker => marker.linkedMapLayerId === nextLayer.id)
        assert.ok(entrance, nextLayer.id)
        if (await locations.getAttribute('aria-expanded') === 'false') await locations.click()
        await page.getByTitle(entrance.name, {exact: true}).and(page.locator('span')).click()
        await page.getByRole('button', {name: 'Open Sub-map', exact: true}).click()
        await assertRelief(nextLayer)
      }
      for (const previousLayer of itinerary.slice(0, -1).reverse()) {
        await layerButton(previousLayer).click()
        await assertRelief(previousLayer)
      }
      assert.deepEqual(errors, [], gateway.id)
      evidence.gateways.push({id: gateway.id, parentId: parent.id, childId: child.id, eventId: event.id,
        ...(itinerary.length > 2 && {itinerary: itinerary.map(layer => layer.id)})})
      if (report) fs.writeFileSync(report, JSON.stringify({...evidence, incomplete: true}, null, 2) + '\n')
      console.log(`Verified gateway from ${parent.name} to ${child.name} and back at ${event.id}.`)
    }
  }
  const itemArtIds = process.argv.filter(arg => arg.startsWith('--item-art='))
    .map(arg => arg.slice('--item-art='.length))
  if (process.argv.includes('--item-art') || itemArtIds.length) {
    const items = world.items.filter(item => item.imageId && (!itemArtIds.length || itemArtIds.includes(item.id)))
    assert.ok(items.length, 'No illustrated items in the fixture')
    for (const id of itemArtIds) assert.ok(items.some(item => item.id === id), id)
    for (const item of items) {
      const requestedEventId = process.argv.find(arg => arg.startsWith(`--item-event=${item.id}:`))
        ?.slice(`--item-event=${item.id}:`.length)
      const event = world.events.find(row => row.involvedItemIds.includes(item.id) &&
        (!requestedEventId || row.id === requestedEventId))
      const blob = world.blobs.find(row => row.id === item.imageId)
      assert.ok(event && blob, item.id)
      await selectMoment(event)
      await page.goto(worldUrl + `items/${item.id}`)
      await page.getByRole('heading', {name: item.name, exact: true}).waitFor()
      await page.getByAltText(item.name, {exact: true}).click()
      const enlarged = page.getByRole('dialog').getByAltText(item.name, {exact: true})
      await enlarged.waitFor()
      const bytes = await enlarged.evaluate(async image => {
        await image.decode()
        return Array.from(new Uint8Array(await (await fetch(image.src)).arrayBuffer()))
      })
      assert.deepEqual(Buffer.from(bytes), artworkBytes(blob), item.id)
      evidence.itemArt.push({id: item.id, imageId: item.imageId, eventId: event.id})
      console.log(`Verified the original illustration bytes for ${item.name}.`)
    }
  }
  if (process.argv.includes('--identity')) {
    const cases = [
      ['gareth', 'morte-book-7-chapter-1-source-4', 'The young petitioner'],
      ['gareth', 'morte-book-7-chapter-1-source-5', 'Beaumains'],
      ['gareth', 'morte-book-7-chapter-5-source-2', 'Gareth'],
      ['la-cote-male-taile', 'morte-book-9-chapter-1-source', 'Breunor le Noire'],
      ['la-cote-male-taile', 'morte-book-9-chapter-1-source-8', 'La Cote Male Taile'],
      ['maledisant', 'morte-book-9-chapter-7-source-5', 'Bienpensant'],
      ['maledisant', 'morte-book-9-chapter-9-source-5', 'Beauvivante'],
      ['launcelot', 'morte-book-12-chapter-6-source-2', 'Le Chevaler Mal Fet'],
      ['launcelot', 'morte-book-12-chapter-8-source-2', 'Launcelot'],
    ]
    for (const [identity, eventId, name] of cases) {
      const event = world.events.find(row => row.id === eventId)
      assert.ok(event, eventId)
      await selectMoment(event)
      await page.goto(worldUrl + `characters/morte-character-${identity}`)
      await page.getByRole('heading', {name, exact: true}).waitFor()
      console.log(`Verified ${name} at ${eventId}.`)
    }
  }
  assert.deepEqual(errors, [])
  if (process.argv.includes('--portraits') || process.argv.includes('--portraits-only')) {
    const requestedPortraits = process.argv.filter(arg => arg.startsWith('--portrait='))
      .map(arg => arg.slice('--portrait='.length))
    const illustratedCharacters = world.characters.filter(character => character.portraitImageId)
    const characters = requestedPortraits.length ? requestedPortraits.map(id => {
      const character = illustratedCharacters.find(row => row.id === id)
      assert.ok(character, `Unknown illustrated character: ${id}`)
      return character
    }) : illustratedCharacters
    assert.ok(characters.length, 'No illustrated characters in the fixture')
    const eventPositions = new Map(world.events.map((event, index) => [event.id, index]))
    for (const character of characters) {
      const snapshot = world.characterSnapshots.find(row => row.characterId === character.id)
      const event = world.events.find(row => row.id === snapshot?.eventId)
      assert.ok(event, character.id)
      const currentName = character.nameChanges?.findLast(change =>
        eventPositions.get(change.eventId) <= eventPositions.get(event.id))?.name ?? character.name
      await selectMoment(event)
      await page.goto(worldUrl + 'characters/' + character.id)
      const blob = world.blobs.find(row => row.id === character.portraitImageId)
      assert.ok(blob, character.id)
      const expectedHash = createHash('sha256').update(artworkBytes(blob)).digest('hex')
      await page.waitForFunction(async ({name, expectedHash}) => {
        const image = [...document.querySelectorAll('img[role=button]')]
          .find(image => image.alt === name && image.complete && image.naturalWidth > 0)
        if (!image) return false
        const bytes = await (await fetch(image.currentSrc)).arrayBuffer()
        const digest = await crypto.subtle.digest('SHA-256', bytes)
        return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('') === expectedHash
      }, {name: currentName, expectedHash}, {polling: 250})
      evidence.portraits.push({id: character.id, imageId: blob.id, eventId: event.id})
      console.log(`Verified the original portrait bytes for ${character.name}.`)
    }
  }
  assert.deepEqual(errors, [], 'Kathala reported errors during the preview session')
  if (report) fs.writeFileSync(report, JSON.stringify(mapFailures.length ?
    {...evidence, mapFailures, incomplete: true} : evidence, null, 2) + '\n')
  assert.deepEqual(mapFailures, [], 'Some map checks timed out')
  console.log(`Kathala imported the preview, advanced five moments, and decoded ${evidence.mapLayers.length} relief maps.`)
} finally {
  await browser.close()
}
