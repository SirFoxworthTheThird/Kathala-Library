# Book example release checklist

Le Morte d’Arthur is **prepared for Library release** as `1727eaf4ae01`. The complete retained
manuscript reconstructs from the pinned Everyman text. The package covers 503
narrative chapters and 5,130 scenes. The location review records 456 illustrated
map layers, 4,096 pinned scenes and zero unresolved endpoint identifiers.
All 1,316 repository tests and the build reproducibility check passed. The
book-specific scene boundary exception is recorded below.

> [!CAUTION]
> This checklist is a release gate. Complete it for every new or substantially revised example. An unchecked applicable item means the example is not finished and must not be merged.

Read and follow the [mandatory authoring rules](../../docs/AUTHORING.md) before starting. Rule IDs below refer to that document. Start a book-specific copy of this checklist before enrichment. Mark an item “N/A” only with a written reason in the generator, pull request, or review notes.

## Source and structure

- [x] The staged text reconstructs the pinned Everyman transcription in order. The builder checks all 503 narrative chapter headings and four additional source sections against the pinned extraction, with at least one scene in each section. The independent scan OCR comparison screened for omissions. (`EX-001`–`EX-002`)
- [x] All 503 chapters have scene-by-scene source review. The event, cast,
  location, item, and pacing ledgers account for the major changes in the
  retained text. The printed-paragraph review is recorded under `EX-012`. (`EX-003`)
- [x] The single timeline follows the printed reading order, including recollections and interleaved adventures. The builder checks each event’s timeline and sequence. Lore explains the editorial day numbers. (`EX-004`)
- [x] The builder checks scene-level tension ratings for all 5,126 narrative scenes, non-negative travel-day values, and editorial day numbers in printed reading order. The edition uses no custom calendar. Lore explains the day numbering and preserves Malory’s durations in the prose. (`EX-005`–`EX-006`)
- [x] The 5,130 drafts in the staged PWK reconstruct the complete pinned
  transcription in chapter and scene order. The packaged Lore and staged
  catalogue both identify Everyman’s Library, the 1906 edition, the 1935
  and 1934 reprint witnesses, and the public-domain source. Lore links the
  Wikisource transcription. `SOURCE_DECISIONS.md` records the excluded later
  annotations and the provenance of the retained text. (`EX-007`)
- [x] The edition, publication and rights evidence, retained source boundaries, and every excluded packaging block are recorded. The complete retained narrative was copied before enrichment and reconstructs exactly under a documented normalization, with word count checked. (`EX-011`) SOURCE_DECISIONS.md, EXTRACTION_AUDIT.json and SOURCE_AUDIT.json; 358,653 words; no worldbuilding/artwork added.
- [x] Reviewed scene boundaries against the Everyman text. This edition allows
  cuts within a printed paragraph where the action changes. The original
  paragraphs are preserved in the source. The scene and cast audits record
  the reviewed divisions. (`EX-012`, book-specific exception)

## Characters and continuity

- [x] `FINAL_CAST_AUDIT.json` covers all 5,126 narrative scenes. The identity
  report reconciles every reviewed appearance. The package tracks 183
  relationships with 26 scene-timed changes, including parentage disclosures,
  vows, courtship, and political alignments. (`EX-101`, `EX-107`)
- [x] All 14,175 snapshots on fixture `052f7e9d1905` match the involved
  character IDs exactly across all 5,130 scenes, including empty casts.
  The coverage report reconciles source-reviewed individual appearances
  against those snapshots and documented exceptions, with zero unresolved
  identities. No duplicate or orphan snapshot was found. (`EX-102`)
- [x] The scene-state ledger provides source-anchored individual notes. All
  14,175 staged snapshots have a nonempty note unique within the event, and
  every referenced marker belongs to the snapshot’s map. The endpoint audit
  records intentionally unpinned settings, and movement was checked under
  `EX-208`. (`EX-103`–`EX-105`)
- [x] The book review ledgers distinguish witnessed events, reports, dreams,
  recollections and stays of execution. The reading-mode checks verified 60
  timed facts, ten reports of offstage deaths, and the final additions to
  custody and map timing. The build validates the timing and consistency of
  item ownership and placement. (`EX-106`)
- [x] Kathala showed each of the ten tagged offstage death facts at the
  report scene and hid it at the immediately preceding scene. The packaged
  cast and snapshots exclude each absent subject at their report.
  `preview-final-knowledge-card.json` records the scene pairs on fixture
  `fb2bdb6a2482`. (`EX-108`)

## Maps and locations

- [x] All 456 reliefs were visually reviewed as terrain, deck plans or
  architectural cutaways. Kathala decoded and matched every displayed map
  against the package bytes and recorded captures in the author sweep for
  fixture `fb2bdb6a2482`. Placement and reveal timing have their own checks.
  (`EX-201`)
- [x] All necessary submaps exist, contain locations, and have exactly one valid parent gateway. (`EX-202`–`EX-204`)
  The staged fixture has an image and at least one marker on each of its 456
  layers. All 50 submaps have exactly one inbound gateway on their declared
  parent. The containment tree is acyclic and reaches two submap levels.
  The source coverage report resolved every onstage endpoint. The visual pass
  checked the drawn locations, and the reading-mode gateway pass verified all
  50 parent–child round trips.
- [x] Place descriptions were screened for references to the dataset, recaps,
  and wording that anticipated later events. Two passes revised 86 descriptions
  to focus on the terrain, buildings, and physical setting of the place. (`EX-205`)
- [x] Reviewed the 456 map overviews and 267 individually selected marker
  captures in Kathala on fixture `fb2bdb6a2482`. The overviews account for
  1,064 label matches and the wider captures resolve the other 267 marker IDs,
  covering all 1,331 markers. `PROGRESS.md` records the visual follow-up.
  (`EX-206`)
- [x] All 50 gateways were exercised in Kathala reading mode, including the
  two-depth Corbin path. Each test entered the child, decoded its relief, and
  returned to the parent. `preview-final-gateways.json` records the gateway,
  parent, child, and reading event for fixture `fb2bdb6a2482`. (`EX-207`)
- [x] Playback was tested across layers, including first arrival and later movement. (`EX-208`)
  On `3f138e8ca95f`, running playback moved from Corbin into its garden and
  recovery chamber, then from the chamber into Castle Bliant later in Book XII.
  Reviewed seven settled captures for the first arrival and later action.
  `preview-final-settled-playback.json` records the scenes and decoded reliefs.

## Images

The preview coverage report counts every cast record and marker. Use the source
cast review to verify the named-character illustration requirement. Use the
topographic layers and marker evidence to review depicted gates, rooms, routes,
and other scene positions. Review every separate location illustration against
the actual place or passage it depicts.

- [x] Opened and reviewed all 1,039 embedded images on labeled contact sheets
  or individually, including the portraits added after the contact-sheet
  extraction. The illustrated terrain and its markers also received a
  separate Kathala review. (`EX-301`)
- [x] The cover depicts Arthur at the churchyard stone. Portraits, tracked
  items, and standalone location illustrations were reviewed against their
  subjects. The 456 navigable illustrated layers serve as terrain reliefs,
  decks, and architectural cutaways. (`EX-302`, `EX-308`)
- [x] The preview builder compares image hashes across maps, portraits, items, location views, and the cover, and rejects reuse. (`EX-303`)
- [x] Named characters and distinct items have distinct suitable illustrations. (`EX-304`)
  Added illustrations for five records from the initial name screen. They depict
  the Book X Selises and fifth-day Uwaine, Sadok and Hebes in the Book XIX Urre
  roster, and the Sadok who receives Surlat in Book XX. The art represents the
  source passages, whose links to other same-name records remain uncertain.
  The final roster pass also identified and illustrated the second Dinas in
  Urre’s roll, the Duchess de la Rowse and the Queen of the Waste Lands.
  The remaining unillustrated records are anonymous people, role-based
  witnesses and collectives. All 56 tracked items have individual artwork.
- [x] Artwork matches the genre, avoids unwanted photographs/cartoon styles, and has no broken URLs. (`EX-305`–`EX-306`)
  The Library package links to 1,039 same-site WebP files. Each matches the
  corresponding image in the verified standalone edition byte for byte.
- [x] The staged Lore page “Text and edition” identifies the Everyman volumes,
  reprints, transcription source, U.S. public-domain status and generated art.
  It documents the editorial terrain, building layouts and representative
  character ages. (`EX-307`)
- [x] The staged build validates collection IDs and their references, including POV, cast, inventory, scene locations, snapshot owners, and route waypoint layers. (`EX-409`)
- [x] The staged build checks item state, inventory owners, and ground placements together. A non-collective item cannot have multiple holders or a simultaneous placement. (`EX-410`)
- [x] The staged builder checks scene status, location icon types, route types, and relationship sentiment and strength against Kathala’s enumerated values. (`EX-411`)

## Worldbuilding and reading mode

- [x] The world description introduces Malory’s Britain, quests and the Round
  Table. The staged world uses Kathala’s fantasy theme, also visible in the
  reading-mode map captures. (`EX-401`, `EX-406`)
- [x] Supporting data includes 11 plot threads, four motifs, 15 lore pages,
  two factions with 53 memberships, 60 knowledge facts, 56 tracked items and
  two routes. Scene notes, threads, and timed facts already carry the vows and
  quests that drive these events. Separate goal records would repeat those
  commitments. The map paths use reliefs and cutaways with gateways where the
  action moves between them. (`EX-402`–`EX-403`)
- [x] The staged file passes the reference validator and the full repository
  spoiler and name checks. Kathala displayed all ten checked name states at
  their intended scenes on the final fixture. Earlier fixture-bound reports
  verify the timed facts, offstage deaths, maps and item placements. The
  successive package comparisons account for every change between those
  fixtures and the final one. (`EX-404`–`EX-405`)

## Packaging and validation

- [x] The sole staged download is `library/le-morte-darthur.pwk`. The browser
  checked the bytes from that catalogue path. (`EX-501`)
- [x] The Library ships the PWK with 1,039 linked illustrations and no separate `.pwb`. (`EX-502`)
- [x] The staged catalogue entry was checked against the title, source notice,
  cover path, world ID and entity counts for fixture `1727eaf4ae01`. Its
  download size is 15,404,969 bytes. (`EX-503`)
- [x] An isolated copy of the committed files from `494c7e2d` reproduced the
  package, catalogue and cover byte for byte. The deployment variant independently reproduces its PWK, catalogue, cover,
  and every linked WebP file byte for byte. (`EX-504`)
- [x] The full `npm test -- --maxWorkers=1` run passed all 27 suites and 1,316
  tests on `00ecc075b5b8`. The full suite includes the catalogue and example
  quality gates. (`EX-505`)
- [x] The Library download was opened in reading mode and the application
  pages were visited in reading and author mode. (`EX-506`)
  `preview-final-reader-arroy.json` proves the download and twelve reading-mode
  routes for fixture `fb2bdb6a2482`. `preview-final-author-meliagrance.json`
  records fifteen author-mode routes for the same fixture, including Manuscript,
  Corkboard and Structure. The run restored reading mode after the author pass.
  The current app build `6144ae73` reopened the exact `00ecc075b5b8` shelf
  download and passed all twelve reading routes, all fifteen author routes,
  and the ten name transitions. The evidence is in `preview-final-current-reader.json`,
  `preview-final-current-author-pages.json`, `preview-final-current-author-arc.json`
  and `preview-final-name-transitions.json`.
- [x] Completed browser validation without console errors in separate reading
  and author sessions. The combined sweep exceeded the render timeout at
  Character Arc. That route rendered successfully in a fresh author session.
  The package reference and embedded image checks passed. (`EX-507`)
- [x] This checklist, `PROGRESS.md`, and `PREVIEW_BUILD.json` record the
  package counts, validation evidence, fixture checksums, and limitations.
  (`EX-508`)
- [x] The book-specific checklist records completed checks and remaining work.

## Required completion statement

Local release review complete for the Everyman’s Library edition. The package
contains 503 narrative chapters, 5,130 scenes, 840 character records, 1,331
location markers, and 456 illustrated map layers. All 1,316 repository tests
passed, and the package, catalogue, and cover rebuilt byte for byte. Kathala
checked 12 reader routes and 15 author routes. All 1,039 embedded images decoded.
The book-specific scene boundary exception is recorded under EX-012.
