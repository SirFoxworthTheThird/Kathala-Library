import assert from 'node:assert/strict'

export function validatePreviewReferences(world) {
  const ids = new Map()
  for (const [collection, rows] of Object.entries(world)) {
    if (!Array.isArray(rows) || !rows.length || !('id' in rows[0])) continue
    const collectionIds = new Set(rows.map(row => row.id))
    assert.equal(collectionIds.size, rows.length, `Duplicate IDs in ${collection}`)
    assert.ok(rows.every(row => row.id && row.worldId === world.world.id), `Invalid ID in ${collection}`)
    ids.set(collection, collectionIds)
  }
  const entityIds = new Set([...ids.values()].flatMap(values => [...values]))
  ids.set('entities', entityIds)
  const references = {
    chapters: {timelineId: 'timelines'},
    events: {
      chapterId: 'chapters', timelineId: 'timelines', locationMarkerId: 'locationMarkers',
      involvedCharacterIds: 'characters', mentionedCharacterIds: 'characters',
      povCharacterId: 'characters', involvedItemIds: 'items', threadIds: 'plotThreads', motifIds: 'motifs',
    },
    sceneTexts: {eventId: 'events'},
    mapLayers: {parentMapId: 'mapLayers', imageId: 'blobs', levelGroupId: 'mapLevelGroups'},
    locationMarkers: {mapLayerId: 'mapLayers', linkedMapLayerId: 'mapLayers', imageId: 'blobs', factionId: 'factions'},
    characters: {portraitImageId: 'blobs'},
    characterSnapshots: {
      characterId: 'characters', eventId: 'events', currentLocationMarkerId: 'locationMarkers',
      currentMapLayerId: 'mapLayers', inventoryItemIds: 'items', travelModeId: 'travelModes',
    },
    items: {imageId: 'blobs'},
    itemPlacements: {itemId: 'items', eventId: 'events', locationMarkerId: 'locationMarkers'},
    itemSnapshots: {itemId: 'items', eventId: 'events'},
    relationships: {characterAId: 'characters', characterBId: 'characters', startEventId: 'events'},
    relationshipSnapshots: {relationshipId: 'relationships', eventId: 'events'},
    plotThreads: {resolvedEventId: 'events'},
    knowledgeFacts: {originEventId: 'events', readerLearnsAtEventId: 'events'},
    knowledgeReveals: {factId: 'knowledgeFacts', characterId: 'characters', eventId: 'events'},
    factions: {coverImageId: 'blobs'},
    factionMemberships: {factionId: 'factions', characterId: 'characters', startEventId: 'events', endEventId: 'events'},
    mapRoutes: {mapLayerId: 'mapLayers'},
    lorePages: {categoryId: 'loreCategories', coverImageId: 'blobs', linkedEntityIds: 'entities', visibleFromEventId: 'events'},
  }
  for (const [collection, fields] of Object.entries(references)) {
    for (const row of world[collection]) {
      for (const [field, target] of Object.entries(fields)) {
        const value = row[field]
        if (value == null) continue
        for (const id of Array.isArray(value) ? value : [value]) {
          assert.ok(ids.get(target)?.has(id), `${row.id} has an unresolved ${field}: ${id}`)
        }
      }
    }
  }
  assert.ok(ids.get('blobs')?.has(world.world.coverImageId), 'Missing world cover')
  const enumeratedFields = {
    events: {status: ['idea', 'outline', 'draft', 'revised', 'final']},
    locationMarkers: {iconType: ['city', 'town', 'dungeon', 'landmark', 'building', 'region', 'custom']},
    mapRoutes: {routeType: ['road', 'river', 'trail', 'sea_route', 'border', 'custom']},
  }
  for (const [collection, fields] of Object.entries(enumeratedFields)) {
    for (const row of world[collection]) {
      for (const [field, allowed] of Object.entries(fields)) {
        assert.ok(allowed.includes(row[field]), `${row.id} has an unsupported ${field}: ${row[field]}`)
      }
    }
  }
  const markers = new Map(world.locationMarkers.map(marker => [marker.id, marker]))
  for (const snapshot of world.characterSnapshots) {
    if (snapshot.currentLocationMarkerId) {
      assert.equal(markers.get(snapshot.currentLocationMarkerId)?.mapLayerId, snapshot.currentMapLayerId,
        `Snapshot location and map disagree: ${snapshot.id}`)
    }
  }
  for (const route of world.mapRoutes) {
    for (const waypoint of route.waypoints) {
      if (typeof waypoint === 'string') {
        assert.equal(markers.get(waypoint)?.mapLayerId, route.mapLayerId, `Invalid waypoint in ${route.id}: ${waypoint}`)
      }
    }
  }
}
