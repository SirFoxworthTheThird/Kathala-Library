export const rosterDecisions = new Map([
  ['lamorak-candlemas-conflicting-roster-role', {note: 'lamorak-candlemas', scenes: ['18-23-12']}],
  ['uwaine-urre-conflicting-roster-role', {note: 'urre-roster-conflicts', scenes: ['19-11-4']}],
  ['colgrevance-urre-conflicting-roster-role', {note: 'urre-roster-conflicts', scenes: ['19-11-9']}],
  ['constantine-carados-cornwall-roster-role', {note: 'urre-roster-conflicts', scenes: ['19-11-2']}],
  ['bagdemagus-benwick-conflicting-speaker-role', {note: 'bagdemagus-benwick',
    scenes: ['20-19-5', '20-19-6', '20-19-7']}],
])

export function rosterDecision(identity, eventId) {
  const entry = rosterDecisions.get(identity)
  const match = /^morte-book-(\d+)-chapter-(\d+)-source(?:-(\d+))?$/.exec(eventId)
  if (!entry || !match) return null
  const [, book, chapter, scene = '1'] = match
  return entry.scenes.includes([book, chapter, scene].join('-')) ? entry.note : null
}
