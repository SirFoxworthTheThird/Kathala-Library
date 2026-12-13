# Le Morte d’Arthur — progress

Status: **locally staged reading edition; release checks in progress**.

Worktree: `F:\Projects\WorldBreaker\PlotWeave-Library-le-morte-darthur`.
Branch: `feature/le-morte-darthur-reading-edition`.
Base: refreshed `origin/main` at `3bf5e91c63fdbf8bd871055c0206b00ae6725a22`.
Remote: `SirFoxworthTheThird/Kathala-Library`.

The Library download is a Kathala series with four books covering Caxton’s
Books I–V, VI–XII, XIII–XVII and XVIII–XXI. The volumes share the cast, maps
and artwork. The front matter opens the first volume and the glossary closes
the fourth. Run `stage-preview.mjs` to rebuild the series, or pass
`--standalone-fixture` to reproduce the earlier single-world review layout.

The current staged Library preview rebuilds byte for byte, including its
catalogue entry and cover. `PREVIEW_BUILD.json` records the verified fixture
`00ecc075b5b8` with 5,130 scenes, 456 relief maps, 1,331 markers, 475 portraits,
11 plot threads and 76 knowledge reveals. The custody package `3f138e8ca95f`
added three scene-timed location snapshots. Kathala verified Excalibur's concealment and later loss,
the barge at the final landing, and the banner on Urbino’s walls. Each placement
was checked before and at the reveal in `preview-final-custody.json`.
Use `--map-markers` with `--map-captures` during the browser review to retain
rendered label evidence and flag ambiguous or unrevealed labels for inspection.

Extracted labeled artwork contact sheets from the verified fixture into the
local temporary folder `morte-art-review-028dfb406d84`. The index covers all
1,031 embedded images. The first map sheet was inspected as thumbnails. La Beale
Regard was then checked at larger scale against the Book X.37–38 source review.
The intact image shows roofed buildings, continuous walls and a garden. The
later image keeps the same approach and terrain with broken masonry replacing
the buildings. Both reliefs were retained. Contact sheets support subject
review. Marker placement and the timing of the reveal still require Kathala.
Map sheets 02–04 were also reviewed at thumbnail scale, bringing the inspected
range to 01–04 (96 of 456). In this batch, the named landmarks and interiors
are recognizable, and the generic road and valley scenes show usable terrain.
The visual sweep has not reached sheet 05. The gravel pavilion, Mortoise river
valley, and the two roads in Book XVI should be checked against their pins in
Kathala, where shore, riverbank, and branch positions carry the scene geography.
Map sheets 05–08 extended the thumbnail review to 192 of 456 maps. The review
found two distinct priory-pavilion maps with the same title. They now carry
their Book III and Book IV labels in the staged preview. This title-only
change leaves the extracted illustration comparisons usable, but the rebuilt
package needs fresh byte verification. Check the Three Ways of Arroy relief
against the pins in Kathala. The Book IV.19 source review confirms north,
south and west departures and an earlier approach from the fountain. The
staged map description now identifies the east arm as the editorial approach
and keeps the three text-supported departures distinct.
Reviewed map sheets 09–11, bringing thumbnail coverage to 264 of 456 maps.
The staged map catalogue has no duplicate titles after the priory correction.
The Book III river-crossing relief shows both banks and no constructed ford.
The staged descriptions model a near and far bank. Verify both pin positions
in Kathala, alongside the separate illustrated ford in Book VII.
Reviewed map sheets 12–15, bringing thumbnail coverage to 360 of 456 maps.
The deck and shore have distinct reliefs in Books XIV and XVII. Check the
transfer markers at the white-samite ship and Ship of Faith during playback,
and verify that the London churchyard and church-interior pins remain distinct
in the overhead cutaway. Resume the thumbnail review at sheet 16.
Reviewed sheets 16–19, completing the thumbnail pass on all 456 relief maps.
The Joyous Gard chamber includes a small floor-plan inset. Verify that the
room pins read on the main cutaway at normal zoom. Check the entrance and
vault pins on the paired Gore abbey layers and the stair and cell positions
on the Sarras prison layer. The visual image pass does not verify pin positions,
transitions, or state timing in the application.
Reviewed all 56 item illustrations on sheets 01–03. The separate swords,
scabbards, letters, rings, barges, and white shields are visually distinguishable.
Check the Book IX coat of cloth of gold at larger scale, since cuts in the
garment are difficult to see in the contact sheet. Check the Grail spear and
Boudwin’s shirt at their state changes in Kathala. The stills show the spear and
the clean garment, while the scenes carry the changing details.
Reviewed the cover and all 51 separate location illustrations on the labeled
contact sheets. The cover depicts Arthur beside the churchyard stone. The
ground-level views distinguish interiors, gates, fields, and waterfronts.
The Westminster meadow and stake images depict separate views of the setting.
Verify the stake illustration becomes available at its source moment. Check
Benwick’s chief gate and the open ground before it against their respective
pins. The remaining contact sheets are the 467 character portraits.
Reviewed portrait sheets 01–04 (96 of 467 portraits). The visually similar
Elaine portraits and the two Bors records use separate images. Their cards still
need identity and reveal checks in Kathala. Lucius’s taller crop is distinct
from the surrounding square portraits and needs checking in a square avatar
slot. Resume at portrait sheet 05.
Reviewed portrait sheets 05–08, bringing thumbnail coverage to 192 of 467.
Galahad the Haut Prince, Uwaine les Adventurous and Baudwin of Brittany are
visually distinct from the similarly named portraits on the earlier sheets.
The King of Northumberland and Meliodas use taller images and join Lucius
for avatar crop review. Resume at portrait sheet 09.
Reviewed portrait sheets 09–12 (288 of 467). Separate illustrations were
confirmed for the two Elias records, the Fergus records and the additional
Uwaine at the challenge. The pictured strange beast carries its early neutral
label. The later Questing Beast and Galtisant names are timed in the build and
remain candidates for in-app reveal checks. Resume at portrait sheet 13.
Reviewed portrait sheets 13–20, completing the contact-sheet pass on all 467
portraits. The final sheets distinguish Elaine of Garlot from the other
Elaines and use separate images for the different Carados and Colgrevance
records. Uwaine in the Roman campaign uses a tighter crop than the other
Uwaine portraits. Check that crop in the app. All 1,031 embedded illustrations
have now been viewed at thumbnail scale. Confirm named-character portrait
coverage against the cast review and complete in-app image verification.
The staged character list confirms five unillustrated records whose own names
appear in their labels. They are Selises (the king’s nephew), Uwaine at the
fifth day’s jousts, Sadok in Urre’s roster, Hebes in Urre’s roster, and Sadok
in the exile company. Check the source identity decisions before assigning
portraits, because the package already illustrates figures sharing each name.
This is a candidate screen. Titles, role labels and later name reveals still
need review before closing named-character coverage.
Staged and visually reviewed the five additional scene portraits. The preview
now contains 472 portraits. A scan of remaining unillustrated records found no
aliases or timed name changes and identified 24 labels beginning with a royal,
noble or ecclesiastical title. Several describe separate tournament or report
appearances, while others identify distinct figures by office alone. Review
those title-only records against source before closing the artwork gate.
The local Library browser run downloaded the staged 488,686,723-byte package
and navigated to the world. The startup diagnostic saw all 5,130 stored events
and reading mode enabled in IndexedDB. The dashboard banner was missing when
the browser timed out. The targeted map and reader-page checks did not run.
The local Vite server on port 4217 serves the catalogue, cover and current PWK
from this worktree. Diagnose dashboard rendering before starting full playback.
Built the production reader from PlotWeave revision `37aa07e8` to a local
temporary directory and served it on port 4218 with the staged Library files.
The production run reached the visible reading-mode banner and verified the
download and cover bytes. Its page sweep then exposed a harness error that
expected the dashboard-only banner on every route. The harness now checks
visible route content and confirms the mode in Settings. Production retry
session `49233` reached the portrait sweep after visiting all twelve reader
routes, then stopped because the standard production bundle omits the Dexie
test hook used to seek a scene. Built a production QA bundle with the app’s
documented `VITE_E2E=1` flag. The build replaced the staged catalogue in the
temporary output, so session `63847` stopped before download. The staged
catalogue and cover were restored and the served entry checked. Session
`68068` passed the Library byte checks and all twelve reader routes, with no
reported browser errors. `preview-final-reader-arroy.json` records the Arroy
relief and rendered junction marker at the oath. The three departure markers
were unverified at that moment. Session `65175` passed on the following scene.
The full-width capture and `preview-final-arroy-departures.json` show all four
markers, with two characters on each departure road and no fourth party on
the approach. Session `64506` began the all-layer and gateway sweep. The
capture directory is `morte-final-map-captures` in the local temporary folder.
The map report is checkpointed every ten layers with an incomplete flag.
The sweep has decoded the first two layers. The first full-width capture
places the approach marker on the lane before the enclosure and the hall
gateway on the main building. Other markers on that layer still need scene-
specific checking as they become visible.
The current 488,686,723-byte package, cover, and catalogue rebuilt byte for
byte. `PREVIEW_BUILD.json` records SHA-256 `fb2bdb6a2482` and 472 portraits.
The live map and gateway sweep is session `24324`. The full sequential reading
playback on the same fixture started in session `59585`, through the local
Library entry. It checkpoints every 25 scenes and uses the visible Next moment
control. The repository test suite is still reserved for the final gate.
The first map segment is saved in `preview-final-map-sweep.json`. The resumed
wide-viewport sweep, session `87659`, has reported three timeouts around
Meliagaunce’s castle and continues. A separate successful default-viewport
run exists for the castle. The harness now records the route and displayed
layer titles on a timeout so the next retry can distinguish failure to reveal
the layer from failure to reach the map page. Playback reached scene 625.
Playback continued through scene 725. The resumed sweep captured the challenge
castle and intact La Beale Regard. The approach pin sits on the challenge
castle’s road. La Beale Regard’s castle pin sits within its walls, with the
character group overlapping the location label at that position. The ruins
reveal and garden/postern positions still need separate review.
The browser harness now supports `--author-map-sweep` to open each relief
without seeking through the manuscript for every layer. It waits for the
expected relief bytes after each transition and restores reading mode when
finished. This is for visual coverage of markers at full knowledge. Keep the
reading-mode checks for disclosure timing and first-visit behavior. The new
mode is syntax-checked. Session `82733` timed out while switching modes in
Settings. Author-map retry `56733` uses the local QA hook for that setup step
and will record per-layer evidence in `preview-final-author-map-sweep.json`
and screenshots in the local temporary folder `morte-author-map-captures`.
Reading-mode playback reached scene 975. The reading-mode layer sweep also
decoded the nuns’ abbey in Book IV.
Current reports for fixture `fb2bdb6a2482` contain 21 distinct decoded map
layers and 27 distinct matched marker labels. Six timed-out layer IDs still
lack a decoded result in those reports. This is a count of browser evidence,
with the visual placement review recorded separately. Playback reached 1,100.
The author-map sweep passed its first 120 reliefs, including images that had
timed out in reading mode. Inspected the author-mode captures for the gravel
pavilion and Bors’s two roads. The pavilion marker is on the tent floor and
the road markers follow the fork, woodland branch and uphill track. One
marker on Bors’s map is drawn as a dot and needs a focused capture for label
review. Playback reached 1,200.
The author-mode report reached 217 decoded reliefs. On the Mortoise capture,
the approach, rocky crossing, resting bank and boarding shore align with the
terrain. The separate far-bank marker appears as a dot on the far slope and
needs a focused label check. Reading-mode playback reached 1,225.
The author-mode captures verify that Book III’s near-bank and far-bank pins
sit on opposite sides of the water. On Book VII’s guarded river, the waiting
ground and the far bank flank the shallow crossing and the onward road
follows the far-side track. The crossing dot needs a focused label check.
Reading-mode playback reached 1,250.
The London church capture places the interior marker over the nave, the
precinct marker beyond the porch, and the churchyard marker beside the stone
in the separate enclosure. The author sweep has recorded 334 decoded maps
and 733 exact marker labels, with 142 labels on those layers still unverified
at overview zoom. Reading-mode playback reached 1,275.
The author sweep completed all 456 maps on fixture `fb2bdb6a2482`. The final
report verifies the displayed relief bytes for every layer and records 1,064
matched labels. A further 267 labels on 117 layers need focused review. The
Joyous Gard bed pin sits on the main cutaway, Gore’s tomb pin sits on the
sarcophagus, and Sarras’s prison pin sits inside the cell. The last two stairs
are depicted in the artwork. Their gateway transitions remain open. Session
`39654` passed the focused-marker sample and saved four captures, covering
the Bors return track, Mortoise far bank, and Book VII near bank and crossing.
The Book VII crossing label is visible over the shallow water. A detail panel
partly covers the Mortoise far-bank canvas label, so its pin still needs a
clear visual check. The 117-layer focus follow-up is running in session `48632`.
The focus follow-up passed. Its reports and the overview report jointly
account for all 1,331 marker labels. Continue visual review of the saved
captures. The reading-mode layer run ended on a relief decode error after
some timeouts. Sequential playback reached 3,025 verified scenes before its
browser closed. Session `50760` resumed playback from that exact prefix on
the same package. Session `86370` is exercising all 50 gateways separately.
Generated 29 overview contact sheets from the actual Kathala captures in
the local temporary directory `morte-kathala-placement-review`. Reviewed
the first two sheets (layers 1–32). The cave floor, castle approaches and
hall interiors are visible in place. Some edge labels and markers displayed
as dots require the full-size or focused capture. The review now covers
sheets 01–04, layers 1–64. The visible pins on Evelake’s monastery, the
White Abbey, Carteloise and Bors’s tower separate the named buildings and
approaches. Resume at sheet 05. Four gateway round trips have passed so far.
Reviewed overview sheets 05–06 (layers 65–96). Landing markers follow the
shorelines and Red City’s lists and approach are outside the walls. The cliff
chapel at layer 83 has clustered dots beside the cliff and chapel entrance.
Check those markers individually in the focused captures. Playback resumed
successfully and crossed scene 3,050. Six gateway round trips have passed.
Reviewed overview sheets 07–09 (layers 97–144). The road and vessel markers
at Persides’s bridge, the Chapel Perilous doorway and yard, and the separate
Book XVII beach and deck pins align with the pictured features. Clusters at
Chapel Perilous and Persant’s pavilion need their focused captures. Eight
gateway round trips have passed so far, including Magouns and Castle Case.
Reviewed overview sheets 10–13 (layers 145–208). The positions at the
three-pavilion bridge, Pluere prison, and Saint Michael’s Mount distinguish
the bridge from the onward road, the prison from the field, and the summit
from the path and lower shore. Continue at sheet 14. At least thirteen
reading-mode gateway round trips have passed. Playback reached 3,075.
Reviewed overview sheets 14–17 (layers 209–272). The Roman campaign captures
distinguish town interiors, roads, camps and walls. Corbin separates the town
and bridge from the castle, garden and outlying tomb. Review the denser
Corbin and White Hart castle groups in their focused captures. Continue at
sheet 18. Playback reached 3,100 and seventeen gateway round trips passed.
Reviewed overview sheets 18–21 (layers 273–336). The white-samite ship and
Ship of Faith have distinct deck and shore positions. The Carlisle and
Astolat interiors separate rooms and thresholds. The dense Carlisle and
Castle Dangerous positions still need focused capture review. Playback
reached 3,125, and nineteen gateway round trips have passed.
Reviewed overview sheets 22–25 (layers 337–400). The Humber shore and vessel,
the several chambers aboard the silk-hung ship, and the Westminster landings
and trial ground are visibly distinct. Camelot, Castle Maidens, Westminster
and Joyous Gard have several labels hidden by clustering at overview zoom.
Use their focused captures for the remaining individual placements. Gateway
verification passed the Corbin guest chamber and little house round trips.
Reviewed overview sheets 26–29 (layers 401–456), completing the overview
placement pass on all 456 maps. This includes Tintagil’s chambers and garden,
Lonazep’s lodgings, Benwick’s gate, Sarras, and the Surluse bridges. Dense
groups at Tintagil and the forward approach to Benwick still need the focused
view. All 267 selected-marker screenshots were assembled into 23 focus sheets
in `morte-kathala-placement-review`. Twenty-two gateway round trips passed.
Reviewed focus sheets 01–04 (48 of 267 closeups). La Beale Regard’s postern
is at the garden wall. Chapel Perilous’s outside marker lies beyond the yard
wall, and the interior marker is in the nave. A few selected labels fall
behind the detail panel at this viewport, including the tower at the Lady of
the Rock and Persant’s pavilion hall. Flag these for wider capture. Playback
reached 3,150, and the two-depth Corbin garden-to-tower round trip passed.

## Completed evidence

- Selected Everyman’s Library edition first published 1906; actual 1935/1934
  reprint witnesses and rights evidence recorded in `SOURCE_DECISIONS.md`.
- Full two-volume source acquired before enrichment. All 21 books / 503
  numbered narrative chapters, Rhys’s preface and 40 notes, Caxton’s preface
  and glossary copied into ordered source containers.
- 507 total containers / **358,653 words**, of which 345,181 are in narrative
  containers (including original headings and colophons). Counts use the
  documented Unicode word matcher, not the OCR’s noisy token count.
- Exact reconstruction after documented HTML/layout normalization; retained
  SHA-256 `5623444292296d1d54753d83f832a9d9945052f2b1346f8f6b0f407ea5d23a7a`.
- Book X.19 → X.20 joins without an omission/restart. Whole-DOM extraction
  check, page coverage, quality metadata, source byte hashes and API expansion
  limits validated. Detached note 35 continuation restored to its note.
- Automated scan-OCR screen: 47,185 ordered seven-word anchors across the two
  narrative volumes; no unanchored interior gap over 80 words. **This is not
  visual proofreading.** `SCAN_COMPARISON.json` records its scope.
- First boundary-reading pass of **Books I–XXI / all 503 chapters**: 5,125 proposed
  narrative scenes, covering 345,181 source-container words. Their exact anchors
  compile into 5,129 total draft scenes with no provisional
  whole-chapter narrative containers remaining. Cast/end-state audit is still open.
- `SCENE_REVIEW_AUDIT.json` now records each proposed cut’s exact offsets,
  adjacent source text, scan-page references, hash and chapter findings. The
  validator rejects stale cuts, duplicate review entries and orphan events.
- Restored one omitted T at II.2 from the opened scan, leaf 78 / printed page
  48. `SOURCE_CORRECTIONS.json` retains the exact before/after, image and hash.
  No historical spelling was modernized; original download bytes are intact.
- Removed the extra transcript word heed at VII.7 after opening leaf 219 /
  printed page 189. All six corrections are image-backed; raw downloads intact.
- Removed the extra I between Sir and Tristram at VIII.24 after opening
  leaf 302 / printed page 272; the following I pray remains intact.
- Manuscript mutation regressions reject omission, duplication and reordering;
  catalogue check passes with the existing 59 published worlds unchanged.
- Full Library suite: 26 files / 1,292 tests passed, using two workers. This
  validates the source checkpoint and existing shelf; it is not release QA.
- Required Library gate: 1,292 tests, zero failures, zero expected failures.

- Later targeted scan checks restore and at X.53, they at XVII.18, and printed
  place at XVII.2. Printed child, afroe and your lord remain unchanged.
  SOURCE_CORRECTIONS.json and SOURCE_RETAINED_READINGS.json pin the evidence.

- Seventeen selected continuity findings now have exact unique source anchors, offsets,
  context and hashes in CONTINUITY_FINDINGS.json. These record contradictions
  and explicit uncertainty; they do not approve any final character states.

- The working physical-presence ledger covers Books I–XXI / 503 chapters / 5,125 scenes, with
  individual source evidence, event-specific proposed states, unknown-place
  endpoints, exclusions and explicit rationales for silent continued attendance.
  Five cuts were refined during this pass. These are not final approvals.
  Evidence guards now reject stale cuts, unsupported text, omitted adjacent
  participants and non-adjacent cross-chapter attendance. Four regression tests
  exercise those failures; the two Malory suites pass all 12 tests.
  Books III–IX preserve parallel routes, reported versus witnessed acts,
  incomplete custody transitions, and future summaries without forcing them
  into current physical events. Silent attendees still require the final
  exhaustive cast pass; a source quotation alone does not approve presence.

- Explicit final physical-cast decisions cover Books I–XXI / 503 chapters / 5,125 scenes in
  FINAL_CAST_AUDIT.json, separate from the 5,125-scene working ledger. The
  gate rejects missing cuts, fabricated report presence, unsupported evidence
  and silent carry from absent/non-adjacent boundaries. This is a partial
  cast review, not a canonical identity or world-generation approval. Separate
  hand-reviewed modules cover six complete books and the opening Gareth adventures, including
  silent continuing participants, split deployments, real deaths versus falls,
  horse custody, disguise knowledge and explicit source contradictions.

## Open work

- Final narrative scene-boundary/source approval: **503/503 chapters** have proposed
  cuts; 369 chapters still require final cast and endpoint decisions.
- Expand compressed first-pass audit shorthand into readable findings during
  the final source/cast review. Working-ledger statuses remain OPEN; the separate
  final review does not approve canonical identities or world snapshots.
- Complete transcription/format review, including comparison of printed
  captions and any scan uncertainties. The OCR screen is only partial evidence.
- Characters, states, names/disguises, relationships, objects/custody, reveals,
  factions, goals, threads, motifs and reader notes: **not built**.
- Geography, topographic maps, interiors/floors, gateways, coordinates and
  routes: **not built**. Unknown locations must remain unknown.
- Artwork inventory/generation, original review, compression, integration and
  in-app image review: **not started**.
- Chronology audit, full application/browser QA, continuous playback, final
  deterministic generation and release packaging: **not performed**.

The PWK under this scripts directory is an authoring manuscript only. Keep it
outside `library/`; do not add it to the public catalogue until every gate is
complete. No remote release actions are authorized for this new book.

Book XXI closes the physical cast audit. Keep Arthur’s attributed body distinct from his last witnessed appearance alive; preserve the reported and visionary accounts separately. The final three chapters retain the seven travelling companions, nine knights at the later vigil, and competing accounts of the survivors’ departure. All ten source and audit artifacts regenerate byte-for-byte. Next: reconcile identities and endpoints before producing reader state.

The local reading preview is generated with `node scripts/le-morte-darthur/build-reading-preview.mjs`.
It preserves the full manuscript in 5,129 scenes and includes 4,802 snapshots for
12 principal characters, the edition colophon, and three death revelations.
The preview is for local review. Release work still includes wider cast and
identity coverage, location mapping, artwork, and complete playback review.

The preview now embeds two generated topographic plates for Camelot and Joyous Gard. Seven markers are placed on the illustrated terrain, using 14 reviewed endpoint keys. Their layout is interpretive and has no measured scale.

The current preview includes 8,089 snapshots for 37 characters and three topographic illustrations, with ten markers tied to 17 reviewed endpoint keys. Bors and Bors the Younger use one character record. The hermitage layer includes the woodland approach, chapel and dwelling.

The preview now contains 68 characters, 9,206 snapshots, four illustrated topographic maps, twelve markers, eight relationships and two plot threads. Chromium decoded the four relief layers at mapped scenes. The 1,298-test repository gate passed. The browser check covers import, five opening moments and one mapped scene per layer. Complete playback, full cast and location reconciliation, item state and distinct entity art remain open.

The current preview has 196 character records, 11,969 character snapshots, eight items with 37 scene states, four illustrated relief maps, 18 markers, eight relationships, and four facts. Use the generator for current counts. The named cast remains incomplete.

The staged authoring preview at `library/le-morte-darthur.pwk` contains 5,130 scenes, 14,105 character snapshots, 853 character records, 294 illustrated map layers, 879 markers, 141 portraits, 44 illustrated items and 101 relationships with 15 updates.

The coverage report found map pins on 3,361 scenes and 570 distinct unresolved endpoint identifiers. Of the 853 character records, 712 lack portrait artwork. Books VII–X have the most unresolved endpoints by book. These counts reflect the staged file and precede final verification. The older byte-identical build and browser checkpoints apply to earlier previews. See RESUME.md for checkpoint history and CHECKLIST.md for the remaining release requirements.

The latest staging places Arthur’s six passing knights on the illustrated track separately from their observers, and ties Dinadan’s encounter with the defeated riders to the roadside well where the jousts occurred. Three Book X references have documented reasons for remaining unpinned. The current report counts 411 illustrated layers, 3,858 pinned scenes, and 187 distinct unresolved endpoints, including 17 in Book X. Marker placement in Kathala and final tests remain pending.

Book X now has an original illustrated topographic layer for Alein and Trian’s bridge and tower. The two cuts of Mark’s conversation with Tristram before the departure for Tintagil are intentionally unpinned because the source gives no venue. The staged coverage report lists 412 illustrated layers, 15 unresolved endpoints in Book X, and 185 overall. Browser review and final tests remain deferred.

Placed the two pursuits of Breuse on opposite sides of the encounter with the three knights and set a separate verge marker for Bersules’s burial near the encounter on Mark’s English road. These roads have illustrated terrain. The placement and travel direction are editorial. The staged report lists 3,864 pinned scenes, 12 unresolved Book X endpoints, and 182 overall.

Staged an original illustrated topographic layer for Galahalt’s mountain castle and Dinadan’s road encounter after leaving. The road and relative distances are interpretive. The rebuilt preview contains 413 illustrated layers, 10 unresolved Book X endpoints, and 180 overall. Final tests and in-app playback remain deferred.

Staged an illustrated topographic relief of the unnamed priory lodging where Lamorak, Palamides and Dinadan spend the night. The church, guest range and surrounding terrain are interpretive. The current preview has 414 illustrated layers and 179 unresolved endpoints, nine in Book X. Final tests and in-app review remain deferred.

Staged an illustrated Cornish topographic plate with separate positions for the tournament field and the first castle visited after it. The source leaves their relative position, route, and distance unspecified. The prison castle remains its own location. The staged report lists 415 illustrated layers and 177 unresolved endpoints, seven in Book X.

Staged a separate topographic illustration for Epinogris’s castle and placed the escort’s destination in its ward. The route, architecture and valley are editorial. The rebuilt preview has 416 illustrated layers, six unresolved Book X endpoints and 176 overall.

Staged the illustrated topographic relief for Castle Beale-Valet in Book X. It places Dinadan’s report to Palamides at the castle hall. The building layout and terrain are editorial. The preview now has 417 illustrated layers, five unresolved Book X endpoints and 175 overall.

Staged the original illustrated topographic relief for King Carados’s tournament and its seaside approach. The shape and distance of the coast are editorial, and Morgan’s later pavilion remains a separate unresolved endpoint. The staged report lists 418 illustrated layers and 174 unresolved endpoints, four in Book X.

Staged a separate original relief for Morgan’s pavilion where four knights report an encounter with Alisander. The site and ground are interpretive. The rebuilt preview has 419 illustrated layers, three unresolved Book X endpoints and 173 overall.

Staged an illustrated relief for the meadow where Tristram meets Kay and Dinadan. The track and surrounding hills are interpretive. The staged edition has 420 illustrated map layers and 172 unresolved endpoints, including Benoye and the pre-duel hunting ground in Book X.

Staged an original illustrated relief for the pre-duel hart hunt. Benoye remains explicitly unpinned because the passage summarizes arrival and residence without identifying a specific site or route. The coverage report now shows 421 illustrated layers, zero unresolved Book X endpoints and 170 overall. In-app verification and final tests remain pending.

Placed eleven Book XI references on the existing Camelot and Corbin illustrations for court audiences, conversations, departures and visits. Where the source names a compound but gives no room, the placement is editorial. The staged coverage report counts 3,900 pinned scenes and 159 unresolved endpoints, 18 in Book XI. In-app placement checks and final tests remain pending.

Staged an illustrated topographic relief for Goodewin’s castle and the nearby churchyard. It distinguishes the hall, fighting court, gate, outside verge and churchyard. The route and building layout are interpretive. The staged preview now has 422 illustrated layers and 155 unresolved endpoints, 14 in Book XI.

Staged an original illustrated topographic map with separate markers for Persides’s bridge and pillar, the vessel beneath the arch, and the castle reached from the bridge. The valley and distances are interpretive. The rebuilt preview now has 423 illustrated layers and 152 unresolved endpoints, 11 in Book XI.

Placed Percivale and Ector’s onward ride on the existing Book XI forest relief. The direction is interpretive. Documented the unspecified route of Elaine’s feast procession and the unlocated stages of the three knights’ search. The staged report shows eight unresolved Book XI endpoints and 149 overall.

Staged the unnamed priory burial ground as its own illustrated relief, distinct from the churchyard where the squire is discovered. The layout and terrain are editorial. The rebuilt preview now has 424 illustrated layers, seven unresolved Book XI endpoints and 148 overall.

Staged a separate illustrated topographic relief for Persides’s home and the overnight hospitality to Percivale. The buildings, terrain and approach are editorial. The staged report lists 425 illustrated layers and 147 unresolved endpoints, six in Book XI.

Staged an illustrated topographic relief of Castle Case and linked its guest wing to the existing chamber cutaway. The terrain and building plan are interpretive. The staged report shows 426 illustrated layers and 146 unresolved endpoints, five in Book XI. The new gateway still requires an in-app check.

Staged an original topographic relief of Cardican Castle and placed the lodging and midnight conversation at its lodging range. The layout and surrounding hills are interpretive. The rebuilt preview has 427 illustrated layers and 145 unresolved endpoints, four in Book XI.

Staged an illustrated topographic layer for Pellinore’s widow’s court and the squire’s encounter on the departure road. The court’s layout and the ride’s distance are interpretive. The rebuilt preview has 428 illustrated layers and 143 unresolved endpoints, two in Book XI.

Staged the illustrated forest road for Elaine’s escorted departure. Melion’s meeting is documented as unpinned because its road and distance from court are unspecified. The staged report shows 429 illustrated layers, zero unresolved Book XI endpoints and 141 overall.

Placed four Book XII references at Corbin. Elaine’s private appeal and the grant use the castle compound, since their rooms are unspecified. Launcelot’s recovery and subsequent visits use the existing tower chamber for orientation. The rebuilt preview has ten unresolved Book XII endpoints and 137 overall.

Staged Castle Blank and its grounds as an illustrated topographic layer, with separate markers for lodging, window, slope, postern, departure track, and hunting ground. The routes, distances, and plan are editorial. The rebuilt preview lists 430 illustrated layers and 130 unresolved endpoints, three in Book XII.

Staged Brandegore’s court as a distinct illustrated topographic layer. Its layout and terrain are interpretive. The staged report shows 431 illustrated layers, no unresolved Book XII endpoints, and 127 unresolved references from Book XIII onward.

Staged the Severn valley relief for the Castle of Maidens in Book XIII. Eight markers distinguish the approach, crossing, near gate, field, street, farther gate, hall and departure road. The castle plan and exact encounter positions are interpretive. The staged preview has 432 illustrated layers and 116 unresolved endpoints, 22 in Book XIII.

Staged an original illustrated relief for Galahad’s knighting abbey, with separate markers for the compound and the abbess’s chamber. The architecture and chamber position are editorial. The staged preview has 433 illustrated layers and 109 unresolved endpoints, 15 in Book XIII.

Linked an illustrated broken-chapel submap to the stony cross. The chapel marker stays outside where Launcelot can see the altar. The rebuke and grief remain at the cross, consistent with the equipment discovery and the departure on foot occurring later. The staged report has 434 illustrated layers and 102 unresolved endpoints, eight in Book XIII. The new gateway still needs in-app review.

Staged the Vagon topographic relief and mapped the overnight reception at the castle and the dispersal on the roads below the city. The layout and junction are editorial. The rebuilt preview has 435 illustrated layers, six unresolved Book XIII endpoints and 100 overall.

Staged the illustrated chamber where Galahad lodges at Camelot, with a dedicated parent gateway. Gawaine’s meeting with Aglovale and Griflet is intentionally unpinned because the source supplies no route or landmark. The rebuilt preview records 438 illustrated layers, zero unresolved Book XIII endpoints and 94 overall. In-app verification remains pending.

Staged original Book XIV reliefs for the yeoman’s road, Evelake’s fortified monastery and Percivale’s rescue valley. Added the water brink and mountain slope to the existing coastal relief and linked the final departure to the white-covered ship. The terrain and exact positions are interpretive. The staged report has 441 illustrated layers, zero unresolved Book XIV endpoints and 82 overall.

Completed the map reference review through Book XVII. The new illustrated house of white monks is distinct from Mordrains’s monastery. The three questers’ reunion remains unpinned because the text gives no landmark. The staged preview counts 456 illustrated layers and 29 unresolved endpoints across Books XVIII–XXI. In-app validation and final tests remain pending.

The staged location coverage report now has zero unresolved endpoint identifiers across all 21 books. It counts 456 illustrated layers and 4,095 scenes with map pins. The remaining Book XXI references are documented as intentionally unpinned where the narrative gives only regional activity or omits the specific site. This is source endpoint coverage. In-app map and playback verification, artwork coverage and final release checks remain open.

Added and visually inspected distinct portraits for Emperor Lucius, King Meliodas of Liones, and the King of Northumberland. Their roles are grounded in Books V, VIII, and XVIII respectively. The costumes, features, and backgrounds are editorial. Rebuilt the staged Library package. Coverage now reports 708 character records without portraits and zero unillustrated items. Final in-app verification and tests are pending.

Staged and visually inspected distinct portraits for Ettard, Darras, Sadok, Pinel le Savage, and the lady aboard Percivale’s black ship. The lady’s portrait shows her as she first appears to Percivale. The staged package now records 703 characters without portraits. Added scene-anchored links for Mark and Sadok, Sadok and Dinas, and Pinel and Lamorak. Mark and Sadok’s link changes at Sadok’s open defiance in Book X. The rebuilt package contains the new relationship records and the change at the intended event. Final Kathala playback and tests remain pending.

Staged distinct inspected portraits for Hue of the Red Castle, Melion of the Mountain, Menaduke, the later roster’s Nerovens, and Selises. The staged package has 698 character records without portraits. Book XX spelling variants for Menaduke and Nerovens now appear from their attested scenes. Added five source-anchored kinship links. The edition calls Lionel both Launcelot’s nephew and his brother, so the relationship uses the shared description “Kinsmen.” The rebuilt preview passed the builder’s source-anchor checks. Final playback and tests remain pending.

Staged twelve distinct, inspected portraits, including all three Arroy guides, the Queen of Ireland, and Gawaine’s sons Florence and Lovel. Corrected the three guides’ labels to reflect ages rather than the size of a party of knights. Added the companionship links at the choice of guides and ended each at its narrated departure. Added the Irish queen’s kinship to Marhaus and her daughter Isoud. Reconciled Faramon’s messenger with Hebes le Renoumes from the explicit identification in Book VIII.9 and preserved the unnamed messenger title in VIII.5. The rebuilt package has 685 character records without portraits, all tracked items illustrated, 456 illustrated map layers, and zero unresolved endpoint identifiers.

Staged and visually inspected twelve more portraits, including Ablamar, Bliant, Amant, Sir Ebel, and the recluse who recognizes Galahad. Clothing and appearance are interpretive. Ablamar and Bliant now display unnamed roles until the source names them. Earlier Book XII scene titles and the pavilion label use the unnamed role or setting. Added Bliant and Selivant’s brotherhood and the recluse’s kinship with Percivale at their explicit source disclosures. The rebuilt package reports 673 records without portraits, 456 illustrated layers, zero unresolved endpoints, and no missing reviewed person snapshots after recorded editorial decisions.

Staged twelve more inspected portraits and three ground-level, interpretive location illustrations for Camelot’s royal court, Tintagil’s royal hall, and the lower court of Joyous Gard. The location illustrations have their own image references on those markers. The rebuilt edition has 661 character records without portraits and 1,327 location markers without separate location artwork, alongside 456 illustrated topographic layers and zero unresolved endpoint identifiers. Reworded the messenger from Lile’s role label, held back the name of the chained knight until Persides introduces himself, and anchored Tor’s roadside companionship and the heiress of La Beale Regard’s kinship to their source scenes. Final playback and tests remain pending.

Staged twelve inspected portraits and distinct location views of Bernard’s house at Astolat, the hall at Corbin, and the Winchester tournament field. Aries is depicted as a cowherd, and Baudwin of Brittany as a hermit. Aries and Tor now receive their names at the scenes where they introduce themselves. Tor’s biological and foster relationships follow the disclosures in Book III. Added and illustrated Colgrevance’s Carlisle harness, with eight scene states and seven Launcelot inventory entries from the transfer through the farewell. At the threshold it remains on the body and is recorded without a character inventory snapshot. The staged build reports 649 character records and 1,324 location markers without separate artwork, and zero unillustrated tracked items.

Staged twelve inspected portraits and ground-level views of Salisbury Plain, Benwick’s chief gate, and the Sarras waterfront. Added the illustrated Liones silver vessel with two source states and a placement in the children’s chamber. The later vessel has no demonstrated continuity with this one. Anchored Pelles and Eliazar’s kinship, Howell’s connection to his daughter, and the Liones household’s marriage, confession, and reconciliation to their source scenes. The staged package has 637 character records and 1,321 location markers without separate artwork, and zero unillustrated tracked items.

Staged twelve inspected portraits and ground-level art for the red pavilion interior, Turquine’s ford and shield tree, and the gate of Castle Pluere. Added the illustrated prison keys and recorded Gaheris’s seizure and use of them. The reader identifies Belleus when his lady arrives and follows his encounter with Launcelot from opposition to reconciliation. Added the Brittany family disclosures and the transition from Isoud’s care of Tristram to their marriage. The staged build reports 625 character records and 1,318 locations without separate artwork, 456 illustrated topographic layers, zero unresolved endpoints, and zero unillustrated tracked items.

Staged and inspected twelve portraits, including King Pellam, Tirre of Astolat, and separate roles for the Scots kings at Anguish’s trial and in Arthur’s early alliance. Added three ground-level views of Pellam’s feast hall and the Lonazep priory window and pavilion well. The illustrated fragment of the spear that killed Herlews follows the maiden, Balin, and the placement at the feast. Pellam’s kinship with Garlon and challenge to Balin begin at Pellam’s declaration. The staged build has 613 character records and 1,315 location markers without separate artwork. All tracked items are illustrated. The coverage report now ranks missing location illustrations by distinct scenes that use each marker, including character placements.

Staged and inspected twelve portraits and six ground-level views of the most frequently used unillustrated markers, at Lonazep, Bedegraine, Joyous Gard, Carlion, the Castle of Maidens, and Surluse. Illustrated Boudwin’s doublet and shirt separately and recorded Anglides retaining and showing both before Alisander receives the shirt. The staged package dates Alisander’s knowledge of the murder to Anglides’s account, after the reader witnesses the act. Added Arthur’s bargain with the Lady of the Lake and Uwaine’s commitment to the Lady of the Rock. Coverage reports 601 character records and 1,309 locations without separate artwork, 456 illustrated topographic maps, and zero unillustrated tracked items.

Staged twelve inspected portraits and six ground-level views of Carlisle’s upper court, the Damas and Ontzlake field, the Carlion spring, the forest hermitage, Carbonek’s chief hall, and Castle Dangerous’s meadow. Anchored the disputed tower’s sisters and the rescued maiden’s cousin to the explicit disclosures in Book XVI. Bors receives the traveller’s report about Lionel and the abbot’s correction at separate scenes. Earlier scene titles stay within what Bors then sees and hears. The rebuilt package has 589 character records and 1,303 location markers without separate artwork, 456 illustrated topographic layers, and no unillustrated tracked items.

Staged twelve inspected portraits and six ground-level views at Westminster, London, Glastonbury, Surluse, Arthur’s pre-wedding hall, and the Ship of Faith. Merged the Book V governor role with the earlier Baudwin of Britain on the explicit name and epithet, preserving Bawdwin as a scene-anchored variant and the distinct Baudwin of Brittany. Added the Duke of Tintagil’s marriage to Igraine and the illustrated Windsor hunting arrow. The reader sees the accident as it happens, and Launcelot learns it was accidental when the huntress speaks. Lavaine’s later presence has no reveal for the accident. The rebuilt package records 576 characters and 1,297 locations without separate artwork, 456 illustrated layers, zero unillustrated tracked items, and no missing reviewed person snapshots after recorded editorial decisions.

Staged twelve inspected portraits and six ground-level views at Pluere, Balan’s island, London, Carlisle, Corbin, and Nacien’s hermitage. The two illustrated rings at the Carlisle farewell are assigned to the opposite recipients at the exchange. Their designs are editorial. Bors learns of the ambush when Launcelot recounts it. Added scene-anchored family ties for Tristram’s parents and the brothers Breuse and Bertelot. The staged catalogue byte count matches the rebuilt package, which has 564 unillustrated character records, 1,291 markers without separate art, 456 illustrated topographic layers, and zero unillustrated tracked items.

Staged eight inspected portraits and four location views at Benwick, Camelot, and the Westminster Candlemas field. Garnish, Allardin, Manassen, and Percivale’s sister display unnamed roles until their source disclosures. Added Manassen’s kinship with Accolon and the gentlewoman’s kinship with Percivale and Pellinore at those disclosures. The staged preview now weighs 463,803,081 bytes and has 556 unillustrated character records and 1,287 markers without separate artwork. The current whole-JSON builder uses a Node runtime with a maximum string length of 536,870,888 code units. The 456 map image source files alone total 288,904,158 bytes before base64. Release packaging needs sufficient headroom for the remaining art and must preserve readable relief detail and verify Library playback.

Staged twelve reviewed portraits for named figures, including Marhalt, Allardin, Constantine, and Garlon. The revised cast states time Sorlouse and Brian’s names to their introductions, Garlon’s name to his first identification, and Constantine’s royal title to his accession. Added the brothers’ relationship and Constantine’s relationship to Cador from explicit source wording. Coverage records 544 character records without portraits across named and unnamed roles. The checklist now points to the source cast review when assessing the named-character illustration requirement and to the illustrated maps for gates, rooms, and routes.

Staged twelve named-character portraits and the illustrated monastery crown. Books XIV and XVII now follow one Evelake/Mordrains record based on the long vigil, blindness, and Galahad’s arrival. The staged record preserves both source names in order and records the king’s death at the embrace. The crown is placed on the monastery altar, and Percivale learns the king’s name from the brother. The crown designs in the portrait and item view differ and need visual reconciliation. Added the source-attested Bors–Helin and Mark–Boudwin family links. The staged package has 319 portraits.

Staged ten more inspected named-character portraits. The monastery crown item now matches the crown in Evelake’s portrait. Reconciled Pertolepe and Perimones with Gareth’s Green Knight and Red Knight of the White Tower, using the existing distinct portraits and Persant’s naming scene. Persant’s brother Percard remains a separate knight and now has a death snapshot at his last combat. Added the three brother links from Persant’s account. The staged package contains 329 portraits.

Staged twelve new portraits and reconciled the later Nerovens roster record with Nerovens de Lile, using the shared accounts of Launcelot’s knighting and the paired Plenorius episode. The staged character preserves Nerounes and Neroneus as time-anchored spellings, with one portrait. Added explicit sibling, cousin, and parent links for Nero, Sadok of Orkney, Patrise, and Persides of Bloise. Verified Perin’s death at his burial and Tawleas’s at the rescue in the built package. The staged edition has 340 portraits.

Staged twelve inspected portraits, a ground-level view of Bleise’s dwelling, and a ground-level view of Brandegore’s court. Added the illustrated battle account and placed it in Bleise’s inventory at the scene where he writes it. Added Merlin and Bleise’s relationship and four source-grounded family links. The rebuilt package contains 352 portraits and 45 separate location illustrations. All tracked items have illustrations.

Staged twelve inspected portraits, including Idrus, Floris, and the Camiliard cousins. Added the source links for Idrus and Berel, Floris and Floridas, and Guenever with Guy and Garaunt. Floris and Florence remain separately tracked because the text uses both forms in different appointments. The staged knowledge entry distinguishes the taking of Urbino from Arthur’s later sight of his banner. The rebuilt edition has 364 portraits and 456 illustrated map layers.

Staged eleven inspected named-character portraits. One Morganore record carries the inconsistent title King Morganore from the northern rally in Book I and returns to Morganore at the later roster. The source does not describe an accession. The different spelling Morganor in Book VIII remains separate pending stronger evidence. Pedivere of the Straight Marches receives his name and oath link when he identifies himself to Bors, with the other Pedivere record kept separate. Added Arthur and Lionors’s relationship at their explicit scene. The staged package now contains 375 portraits.

Staged twelve inspected portraits. The staged cast now follows the Book IX searcher to the knight who names Uriens as his father, preserves both Andret and Andred in their source order for Tristram’s cousin, and reveals Ulfin’s name at the nighttime summons. Added Uwaine’s family relationships, the Grail episode’s sworn brotherhood, and Mark’s kinship with Argius. The recorded Book XVI death belongs to the Uwaine role in that episode. The rebuilt package contains 386 portraits after consolidating the duplicate Andret record.

Staged twelve inspected portraits and the source-attested Arthur–Bohart relationship. Added eight death states at the Carlisle ambush and rescue, including the separately tracked Colgrevance ambush role and the Green and Red Knights. The staged world rebuilt with 5,130 scenes and 14,117 character snapshots.

Staged five inspected portraits and the source-attested marriage of Nentres and Elaine. Canonicalized Dodias le Savage and the later Dodinas roster key under Dodinas le Savage, preserving one portrait for the knight. The rebuilt preview has 402 portraits.

Added six reviewed portraits, including Estorause in his role as king of Sarras. The staged package records his death at the scene where the three prisoners forgive him. The rebuilt preview contains 408 portraits and 14,118 character snapshots.

Staged five visually reviewed portraits and recorded Gainus, Galapas, and Ferant’s witnessed deaths in the Roman campaign. Added Galapas as a named one-scene figure and anchored Gainus’s kinship with Lucius to the Roman audience. The rebuilt package contains 413 portraits.

Compared source-reviewed body appearances with the staged fate snapshots. Added nineteen missing death states, including Elizabeth of Liones, Boudwin, Allardin, and Nabon. The builder checked each scene against its source-reviewed body record and rebuilt the preview with 14,140 character snapshots.

Added twenty reviewed death states from Books II–XIX. Checked the selected identities against later living appearances and retained the episode where Linet restores the knight as a separate continuity case. The prior closing-book death reports retain their existing report-based timing.

Staged both witnessed deaths and both magical restorations of the same unnamed knight in Book VII. The builder requires each source-anchored restoration to follow a staged death and preserves the guard against unsupported returns. The rebuilt preview has 14,162 character snapshots.

Staged the Book XVII tomb inscription as the reader and Launcelot's first disclosure of Bagdemagus's death. The inscription creates no cast snapshot for the entombed king. His later speech at Benwick remains in the source sequence with the existing scene-timed Lore note on the discrepancy. Preview staging succeeded.

Staged the report of Percivale's mother's death at the recluse's disclosure and anchored Arthur's and Gawaine's knowledge of the deaths of Gareth and Gaheris to their separate reports. The reader learns both deaths in the preceding rescue scene. Preview staging completed.

Staged the source-timed knowledge of Galahad's and Percivale's deaths for the witnesses in Sarras and Bors's listeners at Camelot. Preview staging succeeded.

Visually reviewed and staged distinct portraits for Colombe, Percivale’s mother, and the armed intruder at Gringamore’s castle. Their appearance and costume are interpretive. Renamed the unnamed intruder's reader label to identify his role without disclosing Linet’s intervention.

Illustrated and visually reviewed the Questing Beast using Malory's serpent head, leopard body, lion hindquarters, and hart feet. The later name Galtisant and its Lore note appear in the Book IX scene that names it. Preview staging succeeded.

Staged three visually reviewed portraits for Fergus, the lady on the white palfrey, and the woman pursued by Pedivere. Their appearance and clothing are interpretive. Names, the marriage disclosure, and the Grail message follow the source sequence. Preview staging succeeded.

Extended the final Kathala playback harness to record visits to the reader pages, check knowledge facts immediately before and at disclosure, and capture browser console errors through the last covered step. Syntax checked. End-to-end execution remains deferred until the final verification pass.

Staged four visually reviewed portraits for Breunor’s wife, Rience’s messenger, the captor at the fountain, and the maiden who warns of Morgan’s ambush. Appearance and clothing are interpretive. Recorded Arthur hearing Rience’s demand and Rience learning Arthur’s reply when the messenger returns. Preview staging succeeded.

Changed PWK output to write artwork entries incrementally. The rebuild matched the prior staged package byte for byte (483,682,871 bytes, SHA-256 7e0d566785a7a990c6b930be07f6fd1313143de521b3d6af01f51ebcc2823d61). This removes the whole-document stringify allocation in the builder. The staging tools and Kathala still parse a complete JSON document and need final package playback verification.

Staged six visually reviewed portraits for Galahalt of the Mountain, Hervise of the Forest Savage, Lamiel of Cardiff, Vains, Gerine le Grose and Kay de Stranges. Appearance and clothing are interpretive. Added Gerine's marriage and Galahalt's hospitality to Lamorak, Palomides and Dinadan at their source scenes. Preview staging succeeded.

Unified Gaunter, Gilmere and Raynold with the Gautere, Gillemere and Reynold forms using Book XIX’s explicit bridge-adventure identification and Book XX’s repeated trio. Each retains its original portrait and brother relationships, with living Urre appearances and death snapshots at the rescue. Verified the staged records and their source-timed spellings.

Used the shared epithet of Gore to connect the Book I knight Colgrevaunce de Gorre to the Book XX ambusher named at the chamber door. The staged cast retains the Grail-quest Colgrevance separately and leaves Urre’s unqualified roster entry ambiguous. Added inspected portraits of Colgrevaunce of Gore and Naram. Appearance and costume are interpretive. Preview staging produced 14,172 character snapshots.

Staged six visually reviewed portraits for Harvis, Goneries, Hew, Madok, Osanna and Gumret. Clothing and appearance are interpretive. Corrected invalid sentiment values on Gerine’s marriage, Galahalt’s hospitality and Pedivere’s marriage, and added a builder check for Kathala’s supported relationship sentiments and strengths. Preview staging succeeded.

Verified the staged text and all 507 section headings against the pinned Everyman extraction in the builder. Validated the single narrative sequence and added Lore explaining editorial day numbers. The source and reading-order gates now record this evidence. Scene-level pacing review and final Kathala playback remain open.

Replaced uniform pacing in Book XXI and XVII.20–23 with scene-level editorial tension ratings. The staged builder checks that the reviewed chapter counts match the source cuts. Earlier chapters still need the same review.

Completed scene-level editorial pacing for Books XIX–XX, including the Meliagrance and Urre episodes, the chamber ambush and rescue, Joyous Gard, and Benwick. The staged package now has reviewed pacing for Books XIX–XXI and XVII.20–23.

Completed the scene-level editorial pacing review for Book XVIII. The rebuilt package now includes reviewed tension for XVII.20–23 and Books XVIII–XXI.

Completed the scene-level pacing review of Book XVII, from Galahad’s tournament through the voyage, Carbonek and the conclusion at Sarras. Preview staging succeeded.

Staged Book XVI’s scene-by-scene pacing, including Nacien’s counsel, Bors’s choice at the crossroads, the deceptive court, and Lionel’s confrontation. Books XVI–XXI now have reviewed ratings.

Staged scene-level pacing throughout Books XIV and XV, including Percivale’s ordeal and Launcelot’s penance. Books XIV–XXI now have reviewed ratings. Final repository tests and playback remain deferred.

Staged pacing for Books XII–XIII, from Launcelot’s recovery and Palomides’s baptism through Galahad’s knighting, the Grail departure, and Launcelot’s confession. Books XII–XXI now have reviewed ratings.

Staged scene-level pacing for Book XI and Book X chapters 1–12. Continue Book X from chapter 13. The build verified the ratings against the current scene counts.

Staged pacing for Book X chapters 13–33. The review now reaches Sadok’s protection of Alisander, after the Cornwall campaign and Boudwin’s death. Continue with X.34.

Staged the pacing review for Book X chapters 34–53, including Alisander’s adventures, Surluse, Tristram and Isoud’s escape, and Breuse’s deception. Continue with X.54.

Staged scene-level pacing for Book X chapters 54–71, including the reports of Lamorak’s death, the avenging of Hermance, and the first day at Lonazep. Continue with X.72.

Completed Book X’s editorial pacing from chapter 72 through chapter 88. The rebuilt package now has scene-level ratings throughout Books X–XXI. Continue with Book IX.

Staged the opening 20 chapters of Book IX with scene-level pacing. The review extends through Arthur’s rescue from Annowre and the brachet’s recognition of Tristram. Continue IX.21.

Completed and staged Book IX chapters 21–43, including the Castle of Maidens, Darras’s prison, and Morgan’s painted shield. Books IX–XXI now have reviewed pacing. Continue with Book VIII.

Staged scene-level pacing for Book VIII chapters 1–20, through Tristram’s childhood, the fight with Marhaus, and the first stay in Ireland. Continue VIII.21.

Completed Book VIII’s scene-level pacing through the trial for Anguish, the love drink, Pluere, Brittany and Servage. Preview staging succeeded. Books VIII–XXI now have reviewed ratings. Continue with Book VII.

Staged scene-level pacing for Book VII chapters 1–18, from Gareth’s arrival at court to the surrender at Castle Dangerous. Continue VII.19.

Completed and staged Book VII’s pacing through Linet’s interventions, the changing ring, Gareth’s reunion and the weddings. Books VII–XXI now have reviewed ratings. Continue with Book VI.

Completed Book VI’s pacing review, from Lionel’s capture and Castle Chariot through the defeat of Turquine, the bridge brothers, Chapel Perilous and the return to court. Books VI–XXI now have reviewed ratings. Continue with Book V.

Staged Book V’s full pacing review: the Roman embassy, Saint Michael’s Mount, the campaign against Lucius, the Tuscan siege, and the coronation. Books V–XXI now have reviewed scene-level ratings. Continue with Book IV.

Completed Book IV’s pacing review and staged the preview. Books IV–XXI now have reviewed tension ratings. Continue with Book III.

Completed pacing for Books II and III, covering Balin and Balan, the Dolorous Stroke, Arthur’s wedding, and the first Round Table quests. Preview staging succeeded. Book I is the remaining narrative pacing review.

Completed Book I and the full narrative pacing review. The pacing module records the editorial scale and asserts one rating per narrative scene across Books I–XXI. The staged package rebuild matched byte for byte after moving the ratings into the module. The release checklist records the pacing and chronology evidence.

Staged six visually reviewed portraits for Dame Laurel, Godelake, Grip, Gromere, Ider, and Guyart le Petite. Clothing and appearance are interpretive. Added Laurel’s kinship with Liones and Ider’s relationship to the Uwaine of the Roman council at their source disclosures. The rebuilt preview has 444 portraits.

Staged nine individually reviewed portraits for Leomie, Jubance, Gwiniart, Lardans, Gratian, Melot, the Marquis of Moises Land, Gherard, and Chestelaine. Clothing and appearance are interpretive. Added the three named Tuscan casualties at their source scenes and Gawaine’s guardianship of Chestelaine at the narrator’s disclosure. The rebuilt preview contains 453 portraits and 14,175 character snapshots.

Staged six visually reviewed portraits for Marrok, Guinas, Graciens, Ladinas, Mariet, and Morians. Appearance and clothing are interpretive. Unified Marrok’s two appearances and placed his werewolf account at its Urre disclosure. Linked Uwaine Blanchemains to Uriens’s son using Book IX’s explicit alternate name and linked Book VII’s qualified Avoutres to the Grail knight, preserving the posthumous Urre listing as a separate roster discrepancy. The rebuilt preview contains 459 portraits.

Staged eight individually reviewed portraits for Kainus, Hectimere, Gerin, Carados of Scotland, the early Pinel and three separately tracked Uwaine appearances. The Roman-council Uwaine’s portrait is cropped to show only that figure. These portraits use interpretive appearances and do not imply new identifications across episodes. The rebuilt preview contains 467 portraits. Tightened the playback harness to match the complete chapter-and-scene cursor label.

Staged six visually reviewed ground-level illustrations for Westminster’s stake, the London churchyard, the vale below Castle Dangerous, the exposed saddle in Lanceor’s encounter, Gringamore’s hall, and Baudwin’s sickroom. Architecture and exact terrain are editorial. The package keeps separate illustrated relief maps and location views.

Added explicit preview build checks for collection references, including event POV, cast, items, snapshot owners, knowledge, lore, and route waypoint layers. The preview rebuilt successfully. The checklist records the build evidence for reference integrity, item custody conflicts, and artwork reuse.

Validated staged event statuses, location icon and route types, and the agreement of every placed snapshot’s marker and map layer. The rebuilt preview passed these checks. Final repository tests and Kathala playback remain open.

Restored zero unresolved endpoints after the continuity changes exposed Bendelaine’s castle itself as a missing location. Inspected the existing topographic art and pinned the depicted castle separately from the ground outside it. No unsupported room or precise place of death is inferred.

Revised the first 20 place descriptions identified in a scan for scene recaps and map-authoring language. The new descriptions focus on the terrain, buildings, or spaces shown, with the interpretation of undocumented positions still explained in layer descriptions and Lore. Preview staging succeeded.

Staged 38 more place-focused map descriptions across the Red City, Arroy, Pluere, Castle Chariot, Tuscany, Ebel’s coast, and related routes. The review moved story outcomes out of these location descriptions. Preview staging succeeded.

Revised the 62 remaining map descriptions flagged by the first scene-recap and authoring-language scan, and removed plot details from three marker labels. Preview staging succeeded. The broader marker and in-app review remains open.

Revised twelve event-dependent marker names and affected descriptions, including Isoud’s tower, Castle Chariot’s storage and horse yard, the lake road and the wells near the herdmen’s pasture. The rebuilt labels identify places before the associated plot beats.

Verified the PWK, generated Library cover, and complete Library index byte for byte through a fresh staging run. PREVIEW_BUILD.json records both hashes and the current counts, including 51 dedicated location illustrations. This is packaging evidence for the current preview. Repository tests and full Kathala playback remain deferred.

Added a Library-shelf entry point to the final Kathala playback harness. The option clicks the real download button, checks that the published shelf cover decodes, and compares the served PWK and cover bytes with the local staged fixture. Syntax checked. Browser execution remains deferred to the final verification pass.

Staged the continuing thigh wound for Gareth in Book VII and the continuing side wound for Launcelot in Book XVIII. Snapshot notes follow the source’s partial recovery, reopened wounds, treatment, and completed healing. The builder checks each milestone against a living snapshot.

Staged wound continuity for Tristram’s accidental arrow injury and for Gawaine’s Benwick head wound through its fatal aggravation at Dover. The Dover note follows Gawaine’s own account and leaves the attacker unnamed. Preview staging succeeded.

Staged four source-grounded motif tracks with 33 scene links: fellowship, arms and disguise, mercy in combat, and the Grail and healing. Motif descriptions give context without naming later outcomes. Preview staging succeeded.

Added source-ordered plot threads for Balin’s sword, Gareth’s three gifts, and Elaine of Astolat. Expanded the Grail thread from the first vow through Bors’s return with the account from Sarras. The rebuilt package checks the order of every thread’s linked scenes.

Added source-scene memberships for Pellinore, the eight replacement knights, Pelleas and Marhaus, Gareth’s wedding admissions, Tristram, Helin, Galahad, Urre, and Lavaine. The builder verifies each knight’s presence at the seating or admission before emitting the membership. Preview staging succeeded.

Staged Launcelot’s exile fellowship with the five named pledgers and the source’s 24 named Benwick grants. For the five pledgers, the companion role ends at the scene of their grant and the new title starts there. Source spellings and separate identities remain in the staged records. Preview staging succeeded.

Staged two offstage death disclosures: Palomides tells Tristram about Kehydius, and Pelles tells Launcelot about Elaine, Galahad’s mother. Each disclosure carries the narrator’s report timing and adds no physical snapshot for the absent subject. Preview staging succeeded.

Focused Kathala placement sheets 05–07 were inspected, bringing the contact-sheet review to 84 of 267 focused captures. The castle gate and ditch at Balin's approach, the Mount's tidal margin, and the open valley floor at Sessoine are readable against the relief. Follow-up is needed where the location panel covers or clips the selected marker, especially Arroy's cross, the castle chapel and Pellam's chamber passage (49, 52, 55), the manor cluster beyond Turquine's ford (68–72), and the Barflete royal tent (79). The Gringamore interior cluster (73–78) needs a wider, panel-free view to check room assignments individually.

Reviewed focused placement sheets 08–12 (144 of 267 captures). Castle Dangerous shows the inner and outer gate pins on opposite sides of the entry route. The Carlisle passage is visibly outside the Queen's chamber on the interior relief. Wider captures are needed for Sessoine's fallen leaders (85), the Tuscan walls and town (86–87), White Hart prisoner lodging (89), Corbin's castle-side destinations (94–97), the two Tristram–Dinadan slope pins (105–106), and the panel-side anchors at the Tower, Bedegraine, Carlion, Castle Dangerous siege tents, Astolat, and Mordred's lines (115, 117, 120, 128, 135, 137). Verify the guarded-river passage (101) against the full view so the water pin can be distinguished from the opposite-bank anchor.

Reviewed focused sheets 13–16 (192 of 267 captures). The Humber relief separates the royal and small pavilions, and the Grail Castle of Maidens shows the water crossing, street and far gate in sequence. Wider views are needed for the two wayside wells (148, 152), Annowre's ground beneath the tower (159), the Castle of Maidens tournament pavilions (176), Westminster's river-chamber route (180), and Camelot's eastern tournament grounds and court cluster (184–192). The latter group needs individual anchors visible alongside the city walls and ground beyond them.

Reviewed sheets 17–23, completing first inspection of all 267 focused captures on fb2bdb6a2482. The Camelot and Tintagil cutaways show chamber versus passage placement, the Joyous Gard ascent shows the separate gate approaches, and Benwick shows both sides of the chief gate and the external siege road. Additional wider views are needed for Camelot's viewing ground (194), Dover's chapel precinct (215), Tintagil's outer siege, relief and tribute grounds (226–233), the herdsmen's well and tree (234–235), the eastern IONAZEP cluster (242–243, 246–247), Pellinore's route at Pendragon (263, prison-tower approach), and the Orgulous window and postern anchors (265–267). EX-206 remains open for wider views of the exceptions recorded across these batches.

The panel-free 1920×1080 Kathala captures are working. Reviewed wide sheets 01–04 (24 of 267 captures on fb2bdb6a2482). At the Lady of the Rock, the tower is on the keep and the outlook is on the adjacent wall platform. Baudwin's dwelling, the postern in La Beale Regard's garden wall, the narrow passage on Rience’s road, Rowse’s tower above the gate and Evelake's bed in the nave are distinguishable. The Meliagrance captive-chamber pin needs a label-to-anchor check in its full-size image.

Checked the full-size Meliagrance capture against the builder: captive-chamber is displayed as Queen’s reception chamber and is pinned on the tower level below the cutaway bedchamber. Reviewed wide sheets 05–07 (42 of 267 captures). The Mortoise far-bank marker is on the opposite bank, separately from the rocky crossing and water’s edge. The Book XVI two roads and return branch match the illustrated junction. Marhaus’s island keeps the landing, inland ground, far shore, and ships separate. Playback reached 3,225 scenes, and the Camelot royal chamber, Uwaine’s chamber, and adjoining chambers each passed their gateway round trip.

Reviewed wide sheets 08–09 (54 of 267 captures). Arroy's marker is on the stone cross, the Book XVII vigil is in the chapel beside the ruined enclosure, and Persant's pavilion hall is on the open main room separately from the bedchamber. Castle Blank's ground below the window and Balin's gate, ditch, and inner enclosure are also visible against their corresponding features.
Wide sheet 10 brings the review to 60 of 267 captures. Pellam's chamber passage is at the opening between the feast hall and the side chamber. Darras's manor anchors separate the hall, guest room and prison. At Adtherp the pasture lies outside the gate and apart from the open field below the wall.
Reviewed wide sheets 11–13 (78 of 267 captures). The Turquine views distinguish the manor gate, courtyard, supper, prison and compound from the ford and shield tree. At Gringamore the hall is in the central cutaway, questioning and meeting are on the west side of the hall, and council, guest lodging and Linet's chamber have separate east-side anchors. The ferry landing is at the sandy end of the mainland track opposite Castle Bliant.
Reviewed wide sheets 14–15 (90 of 267 captures). The Barflete royal tent identifies the largest tent above the landing. At Sessoine, ground beside the road, the fallen leaders, open valley and both elevated groups have separate anchors. The Tuscan city walls, enclosed town and camp below are distinguishable, as are White Hart's prisoners' lodging and the other buildings inside the wall.
Reviewed wide sheets 16–18 (108 of 267 captures). Corbin's hall, guest-chamber access, little-house access and garden access are individually visible. On Gareth's guarded river relief, the passage sits in the shallows between the near and far banks. Both Tristram and Dinadan slope markers are visible above separate positions beside the track. Playback reached 3,250. Four gateway round trips passed at Joyous Gard and Tintagil.
Reviewed wide sheets 19–21 (126 of 267 captures). The ground outside the Tower is on the landward slope, separate from the exterior camp and inner enclosure. At Bedegraine, the ground apart from the battle passage is near the wooded edge and the little river is on the opposite side of the clearing. Carlion shows the approach inside the strong tower's enclosure separately from the ground below it. Castle Dangerous shows the meadow edge where the road meets the open ground.
Reviewed wide sheets 22–24 (144 of 267 captures). The Castle Dangerous tent ground is among the tents beyond the dykes, Bernard's house is on the lower compound outside Astolat’s garden, and the Salisbury relief places the open ground for each camp on opposite sides of the meeting ground. Carlisle's threshold and outer passage are on opposite sides of the chamber door. The Hard Rock viewing chamber and side room show separate anchors.
Reviewed wide sheets 25–27 (162 of 267 captures). Both wayside wells sit on the illustrated wellheads, and the open ground beneath Annowre’s tower is separately pinned from the approach and departure tracks. Pellounes’s bay-window anchor is on the projecting window beside the guest room. Gateway round trips passed for the Gore vault and Sarras hermitage.

Reviewed wide sheets 28–30 (180 of 267 captures). The pavilions at the Castle Maidens tournament sit outside the rail, and Westminster's river-chamber access is inside the royal precinct. The ship cutaway places all three bedchambers on their respective beds. The reading-mode gateway run finished with 50 round trips on fixture fb2bdb6a2482, including both levels of the Corbin path. Playback reached 3,300 scenes. The separate run of 76 timed knowledge disclosures has started.

Reviewed wide sheets 31–35 (210 of 267 captures). Camelot’s east wall tower, viewing ground, judges' place, lists, pavilions and adjacent open ground are distinguishable; the lodgings and approaches to the three royal chambers remain inside the walls. Joyous Gard’s three gates, quire, siege ground and parley wall are distinct on the coastal relief.

Reviewed wide sheets 36–45, completing all 267 focused placements. At Dover the chapel ground is inside the ring wall. At Tintagil the two field sides and the siege positions are on the mainland, and the coastal castle is linked by the bridge. Lonazep's field edge and royal ground are distinct from the priory and wood. At Pendragon the prison approach is in the courtyard beside the tower. Castle Orgulous shows its window on the chamber wall and the postern at the woodland track. The report for the 456 overviews and the wide report match fixture fb2bdb6a2482, with 1,064 unique initial label matches and 267 remaining IDs covered by 267 individual captures across 117 layers.

Meliagrance's cave, the castle above it, and Baudwin's hermitage now load and decode in reading mode on the verified Library fixture. The reading-mode reports identify 166 distinct layers with successful visits so far. A separate sweep of the 290 without a recorded success has started. These counts track successful rendered visits, and do not by themselves establish first-disclosure timing. Playback reached 3,350 scenes.

Validated the chapters and 5,130 scene drafts extracted directly from the staged PWK against the pinned Everyman transcription. Compared the packaged edition Lore and staged catalogue notices. The package has 60 facts with reader reveal timing and 76 separate character knowledge reveal records. The first reader fact run recorded four before-and-after passes before a route timeout. The retry is in progress. The staged cast contains 840 records and 472 portraits. Of the 368 unillustrated records, 23 have labels beginning with royal, noble, or ecclesiastical rank and use an office, realm, or episode to identify the person. Named-character coverage still needs the remaining alias and role-label review. Sequential playback reached 3,400 scenes.

The unillustrated cast has no aliases and one timed title change for the Queen of the Waste Lands. The role-label audit found a source-named character hidden by an initial article, the second Dinas in Urre’s roster. Book XIX names Dinas the Seneschal and then separately lists Sir Dinas. It gives the latter no identifying office or heraldry. Added a distinct portrait to the generator with interpretive clothing and appearance. The running browser jobs still use the previous fixture. Rebuild a fresh fixture, compare content and image references with the verified baseline, and verify the new portrait in Kathala before release.

Two isolated staging runs produced identical PWK, catalogue and cover bytes. The new fixture is c201b8f294b1ced31aaa985e813129776347ab0ba7c7d68bf2264a79d8d24cb7 (488,745,774 bytes). Removing the new portrait blob and reversing its character reference reconstructs the previous PWK byte for byte. The catalogue's only change is the Arthur entry's download size. The working Library and active browser runs still use fb2bdb6a2482. Playback reached 3,525 scenes. The knowledge retry now navigates away from the author-only Manuscript route before restoring reading mode, preventing the Manuscript guard from redirecting it to the dashboard.

Reviewed the 13 punctuation-screen hits in Books XVIII–XXI against both source excerpts. Among the changes of action, XVIII.17 separates Launcelot's exertion from the reopened wound, XIX.6 separates the injury from its treatment in his chamber, XX.19 separates Mordred’s appointment from Arthur's landing, and XXI.1 separates the Canterbury coronation from the coercion at Winchester. XXI.6 changes Bedivere’s state at waking and XXI.7 separates the passage to Almesbury from the queen's taking the habit. XX.18's two cuts divide a continuous list of Benwick grants and need closer review of whether distinct events are warranted. XX.15's Carados recollection begins mid-speech and should be evaluated as a change of subject in that speech. These are prose and event-boundary checks. The printed paragraph review remains open.

Compared those Book XX examples with the final cast ledger. XX.15 is an editorial change of subject within Launcelot’s same address to the return audience. The recalled Carados and rescue are outside the current cast. XX.18 keeps one parliament and divides successive grants by recipient. Each group records a different set of source-attested title changes while the same three new kings and the assembly stay present. The source gives no interval between those grants.

Reviewed the 26 punctuation-screen hits in Books XIII–XVII. In XV.2 the discovery of the unburned body remains a report, and the account leaves the cause and moment of death unstated. In XVI.2 Ector’s vision moves to the well and receding water without placing Launcelot at a physical well. Opened the retained scan of volume II leaf 242 (printed p. 238) for both flagged cuts in XVII.2. They are printed within the same paragraph. The first follows a semicolon and moves from reaching the shore to identifying and joining the people aboard. The second moves from Galahad’s speech to the voyage through the rocks. The scan has a space and capital By after Our Lord with no visible period. The drafts preserve that reading rather than supplying punctuation.

Reviewed the adjacent text of 21 flagged cuts in Books XI–XII. XI.8 explicitly changes the narrative's focus to Guenever's messenger, XII.2 separates the removal of the bindings from the attack outside the postern, and XII.4 distinguishes bringing Launcelot to the vessel from uncovering the Grail. Playback recorded 4,525 scenes before the browser closed and restarted from that checkpoint. The reading sweep verified 238 additional layers and stopped when the map selector could not infer a scene for the Liones muster. The tail run covers 52 layers and explicitly probes the Book X.50 mobilization scene. The knowledge retry now targets the fact cards after a topic heading and a fact card shared Nacien's title.

The reading-mode probe showed that Liones was absent from the layer selector during the country-wide mobilization. It was the only staged map without a reference from a scene marker or character snapshot. Book X.50 explicitly closes the scene with the towns and castles of Liones being garrisoned, so the generator now uses that regional marker for the event while retaining individual snapshots at Arbray. The builder checks that every map has a reading scene. Staging produced fixture 1cc0ded8bc8f (488,745,805 bytes), which differs from the portrait-only candidate by that single scene marker reference. Runtime verification of the new anchor is pending. Existing browser playback reached 4,575 scenes on fb2bdb6a2482.

Kathala verified that Liones is hidden before the rally and visible at the muster, with the displayed relief matching the package bytes. The same run verified the Dinas portrait at XIX.11. The exact new fixture is recorded in preview-final-liones-dinas.json. A second isolated build reproduced its PWK, catalogue and cover byte for byte. On the earlier fixture, the reading-mode reports cover every other layer (455 unique layers), and all 60 reader facts passed at their reveal boundaries, including ten offstage deaths. The only overlapping map coverage change is the Liones scene marker. Sequential playback reached 4,900 scenes on the earlier fixture.

The latest fixture passed automatic map playback through Corbin, its garden, and the nested recovery chamber in XII.4. The four captures show a centered castle position, the garden well on arrival, the later garden path position, and the party inside the tower. The report is preview-final-corbin-playback.json. The separate sequential run on the earlier fixture reached 5,000.

Sequential Kathala playback finished with exit code 0 on the Library download fixture fb2bdb6a2482. The complete checkpoint contains 5,130 ordered, unique scene IDs, compared directly against the packaged events. It starts at Rhys’s introduction and ends at the glossary. The Library-download receipt is preview-final-playback-browser.json and the scene-by-scene evidence is preview-playback-fb2bdb6a2482.json. The later fixture has identical scene order and prose, with the verified Liones location reference and Dinas portrait changes. Its separate ending replay is still running.

The ending replay completed scenes 5,001–5,130 on fixture 1cc0ded8bc8f. Promoted that reproducible fixture to the local Library and started the shelf download and reader route check. An additional marker-description screen found 50 places that still used editorial positioning or recapped scene actions. Revised those descriptions in the builder to describe the depicted place. The isolated new build is 052f7e9d1905 (488,743,807 bytes). The package comparison verified that exactly 50 description strings changed and all other package data remained byte-identical.

Promoted 052f7e9d1905 after a second isolated staging run produced the same package, catalogue and cover bytes. All 1,037 embedded WebP files decoded on this fixture. The source coverage report found zero unresolved person identities and zero unresolved endpoints. An independent package check found exactly 14,175 snapshots matching the event casts, each with a nonempty note distinct within its scene and with its map matching its marker wherever placed. The new shelf and focused reader checks are running. The Book X punctuation review covered 38 flagged cuts. It distinguishes custody at Hermance’s letter, the change from demobilization to recapture in X.51, and the later judgement and roadside recognition in X.84.

Reviewed the adjacent excerpts for 47 punctuation-screen hits in Books VIII–IX. In VIII.8 the queen retaining the fragment follows Marhaus's death, and in VIII.11 seeing the broken sword edge changes what she knows. IX.8 separates the action at the other bridge from the later release of the prisoners. IX.36 separates Dinadan's injury from Tristram's subsequent pursuit and wounding of Lucan. The scan at volume I leaf 302 (printed p. 272) presents the love drink handoff, embarkation, and drinking within the same printed paragraph. Their three scene records preserve that order without inventing an exclusive owner for the flask during the joint handoff.

Reviewed both source excerpts for the 40 punctuation-screen hits in Books V–VII. The ledgers distinguish Sir Caliburn of Pavie from the sword in Book V, record the Chestelaine's death, and track the porter and key when Launcelot releases Turquine’s prisoners in Book VI. The printed-paragraph gate remains open.

Reviewed the flagged opening and closing excerpts in Books I–IV. The first sword travels from the churchyard to Kay before Ector’s failed attempt. Excalibur later passes from the hand in the lake to Arthur before the hand sinks. In II.18, recognition, Balan's death, Balin's death at midnight, and their burial remain distinct. In III.14 the bodies by the well are found after departure from the host, and in IV.8 the reader learns about the counterfeits before Arthur sees his false sword break. All 21 books now have a punctuation-screen pass. This records the prose review of flagged cuts. The separate printed-paragraph requirement remains open.

The seven settled playback captures on `3f138e8ca95f` show Corbin’s overview, the garden at arrival and later action, the recovery chamber and both the company arriving and Launcelot remaining at Castle Bliant. The reading-mode report recorded the expected image bytes for each entry. The local Library and the isolated production shelf both contain the reproduced `3f138e8ca95f` package.

Staged two built-in ImageGen portraits for the Duchess de la Rowse and the Queen of the Waste Lands. The prompts called for painted medieval head-and-shoulders portraits, with an aubergine gown and wimple against stone for the duchess and a blue cloak and narrow gold circlet against a subdued shore for the queen. Clothing and appearance are editorial. Added plot threads for the Roman demand for tribute and Mordred’s charge in England. Their first-event descriptions use information available by the first linked scene. The package comparison found changes only to two portraits and two plot threads linked to fifteen existing events. The isolated package, catalogue and cover rebuilt byte for byte as `a05d920b697c`. The prior shelf rerun reached author-mode routes and timed out during a page render check. The harness now includes the route and page content in a timeout error.

Kathala decoded both new portraits at their first appearances. The Queen of the Waste Lands’s portrait appears under the source-timed label “A queen aboard the barge.” The package decoded all 1,039 embedded WebP images. In a separate build, revised 36 location descriptions to focus on the depicted place. Compared with `a05d920b697c`, only those description fields changed. Independently staged and reproduced `c9da7b33c3f3` and copied its package and catalogue to the local Library and the isolated production shelf.

Fixed the full catalogue test import failure by reading shipped PWKs directly from disk. Vite’s JavaScript transform could not load the 489 MB package into the twelve fixture-dependent suites. With the direct read, 1,315 of 1,316 tests passed. The name audit flagged a premature Gareth thread label and the text’s Mordrains name at the abbey arrival, along with distinct Gauter and Persides records and generic wording about other wounded kings. The revised package rewords the Gareth title, qualifies the injured Evelake’s display label, and exposes Mordrains at the source’s named arrival before the host appears. Fixture `00ecc075b5b8` reproduced exactly and differs from `c9da7b33c3f3` only in those three fields. Scoped the name scan to distinguish the recorded homonyms and the historical account before the abbey encounter. Indexed the source fields in that test after its exhaustive scan exceeded its five-second test timeout. The original browser QA app lacks `nameChanges` support, so the name-transition rerun uses the existing Kathala QA checkout at `6144ae73`.

Final repository execution on `00ecc075b5b8`: `npm test -- --maxWorkers=1` passed 1,316 tests across 27 suites. The catalogue check found 60 worlds on disk and matched the generated index. The locally staged Git LFS pointer matches the package checksum and exact 488,888,290-byte size.

Committed the package, generator, used artwork, audits and selected QA records as `494c7e2d`. An isolated copy of the committed authoring files rebuilt the package, index and cover byte for byte. An independent final-package check reconstructed the pinned source, validated all package references, and matched the IDs and order of all 5,130 scenes against the completed sequential Kathala playback report. The later package revisions leave that sequence intact. In the new Kathala build, all ten name transitions rendered as expected, including Mordrains at the abbey arrival. The first run encountered missing cover requests for other shelf entries in the isolated QA server. Staged the catalogue’s local cover files and updated the route check for the current app’s redirects from Timeline and Corkboard to Manuscript.

The focused name run then exited successfully with the exact local shelf download, ten named states, and no console errors (`preview-final-name-transitions.json`). The all-pages run on `6144ae73` passed the reader routes before timing out on author-mode Character Arc. A fresh session checks that screen independently. The Arc uses a table with all cast records and chapter columns in author mode.

Separate browser sessions on `6144ae73` passed all 12 reader routes, all 15 author routes, and the ten timed name states on `00ecc075b5b8`, with no console errors. The isolated Character Arc run passed. Each report verifies the local shelf download and cover. The final release item was `EX-012`. The retained Everyman paragraphs and the reviewed scene cuts serve different structures. Literal enforcement would collapse separate changes of location, cast and custody in the documented examples. The checklist records the book-specific exception to retain the reviewed cuts.

The refreshed shelf check exposed three custody locations whose item placements were recorded before Kathala revealed the corresponding map markers. Added source-timed location states for Excalibur's tree, the barge at the landing, and the banner on the walls of Urbino. The builder now checks each placement against the first reader-visible use of its location. The custody candidate built successfully and its targeted browser run is in progress. At Bliant, automatic playback loaded the expected relief after Corbin and later centered the group within the island castle. The first-arrival capture still shows a departing label during the visual transition. Check settled first-arrival framing before closing EX-208.
