# Resume Le Morte d’Arthur

Use this existing worktree/branch; do not restart on another source:

```powershell
Set-Location F:\Projects\WorldBreaker\PlotWeave-Library-le-morte-darthur
git status --short
git log -1 --oneline
```

Read `CLAUDE.md`, `docs/AUTHORING.md`, `docs/CHECKLIST.md`, then this directory’s
`SOURCE_DECISIONS.md`, `PROGRESS.md`, `CHECKLIST.md` and `scene-review.mjs`.
The Everyman source choice is settled; do not substitute Gutenberg/Pollard,
Morris, or Standard Ebooks (the latter is based on Pollard/Gutenberg).

Reproduce the current source import offline:

```powershell
python -m pip install -r scripts/le-morte-darthur/requirements.txt
python scripts/le-morte-darthur/extract-source.py
python scripts/le-morte-darthur/compare-scan.py
node scripts/le-morte-darthur/import-manuscript.mjs
node scripts/le-morte-darthur/validate-manuscript.mjs
node scripts/le-morte-darthur/build-continuity-findings.mjs
node scripts/le-morte-darthur/build-presence-audit.mjs
npm install --legacy-peer-deps
npx vitest run tests/leMorteDarthurSource.test.ts --maxWorkers=2
npm run catalogue:check
git diff --check
```

`acquire-source.py --output scripts/le-morte-darthur/source` reuses cached
downloads. Do not delete source files and refresh them without explicit source
review and updating the pins; online HTML/API/cache timestamps may change.

The local shelf serves `library/le-morte-darthur.pwk` (`00ecc075b5b8`). It has
5,130 scenes and 456 illustrated topographic layers. All 503 narrative chapters
have source-anchored cuts, and the endpoint coverage review spans all 21 books.
Use the book checklist and the latest entries in `PROGRESS.md` for release
evidence. The checklist records the book-specific exception for scene cuts within printed paragraphs. Refresh the coverage
and reproduce the staged package, catalogue and cover with:

```powershell
node scripts/le-morte-darthur/report-preview-coverage.mjs library/le-morte-darthur.pwk
node scripts/le-morte-darthur/verify-preview-build.mjs library/le-morte-darthur.pwk
```

The browser at `http://localhost:4219` serves the production build of Kathala
`6144ae73` with this package and the local Library catalogue. This build
supports timed names. The earlier preview at port 4218 was built from
`37aa07e8`. The checkpoint notes below retain the earlier review history.

Git’s Windows long-path support is required by existing Ivanhoe evidence names;
`core.longpaths=true` is set locally. This worktree was created with
`GIT_LFS_SKIP_SMUDGE=1` to avoid fetching unrelated historical art originals.
Only pull the LFS material needed by a later review; existing shipped WebP/PWK
reader files are ordinary Git files. Do not mistake LFS pointers for decoded
artwork evidence. The Les Misérables and Ivanhoe branches remain separate.

Local commits are allowed. Do not push, create PRs, merge, publish or delete
branches for this edition without separate authorization. Prior Ivanhoe merge
authorization applied to Ivanhoe, not to this new book.

The working presence pass is in presence-book-1.mjs and PRESENCE_AUDIT.json:
All 503 reviewed chapters through Book XXI have proposed individual states and source
evidence, not final approval. The ledger imports presence-bedegraine.mjs and
presence-early-quests.mjs. The later ledgers are presence-book-2.mjs through presence-book-21.mjs. Continue with final exhaustive cast and state review, retaining silent participants only with explicit adjacent-boundary
reasoning. Unknown places are not coordinates; narrated reports are not visits.

The working ledgers distinguish active named participants from scene findings
that still describe silent attendees or unnamed groups. Complete that exhaustive
physical-cast pass before approval or snapshot generation. A passing quotation
guard proves an anchor is current, not that every cast is complete. In III.9
Felot/Petipase are named without securely mapping first versus second jouster;
retain that uncertainty. In IV.28 the young guide reappears without a narrated
return. The new selected findings cover these and the Merlin heading, Marhaus
admission, Pelleas Grail claim and Excalibur/scabbard custody gaps.

Book VII is fully covered in the working ledger. Its named tournament rosters
still require exhaustive individual cast completion; do not approve them from
the collective findings alone. The Mortaise report at VII.24 resolves the
river guardians: Gherard drowned, Arnold died on land. Ring custody and
protection end when Gareth returns the ring. Distinguish new wedding rings.

Book VIII working review is complete. Preserve its retrospective birth story,
Merlin’s active appearance in that earlier history, the distinct Isouds,
Tramtrist alias, delayed recognition from the sword fragment, and the repeated
wound and mount changes. VIII.11 explicitly says the fragment was removed
after Marhaus died, resolving the earlier unreported extraction timing.
Segwarides/Sagwarides is linked by the explicit reference to his wife in VIII.38;
do not automatically merge him with Palomides’s brother from the earlier roster.
Blamore’s judicial battle ends by negotiated settlement without surrender.
The last courtesy dialogue with Belliance has tangled speaker wording: retain
that uncertainty. Collective tournament casts still require the final exhaustive
individual cast pass; no chapter is finally approved by quote checks alone.

Book IX working review is complete. Keep fabricated death separate from survival,
the hermit’s removal of Dagonet’s sword separate from Dinaunt’s later weapon,
and recognition by each observer separate from narrator knowledge. The Castle
of Maidens uses three tournament days and changing shields/allegiances.
Palomides does not identify his generous host until Dinadan discloses the name
in prison. Darras’s three dead and two living sons remain distinct. Preserve
the selected source conflicts concerning child/shield rescue, the sons’ return
and later deaths, and Launcelot’s black-shield explanation. Hemison survives
his mortal wound until the explicit death on returning to Morgan. The painted
shield’s anti-Launcelot purpose is initially unknown to Tristram. IX.43 continues
directly into X.1, with Arthur and Uwaine questioning him.

Book X.1–9 working review is complete. The covered-shield strong knight is
revealed as Launcelot in X.6; retain the alias until that knowledge point.
Tristram and Launcelot fight unknowingly at the peron, exchange names and
reconcile. Tristram then formally joins the Round Table. Mark murders Bersules;
Amant and two squires leave and bury him. Mark remains disguised to Lamorak
and Dinadan until Berluse identifies him at Tor’s castle in X.9. Tor owns the
castle but is not personally shown receiving them. Continue with final exhaustive cast and state review.

Book X working review now reaches X.40. Keep Dagonet/Mordred borrowed gear
separate from the Launcelot false identity, Palomides’s mother’s report, and
Amant’s final speech while mortally wounded. The volume join at X.20 contains
an unresolved Sir Ganis in the returning roster; do not silently emend him.
Morgawse dies physically at Gaheris’s hands in X.24; Lamorak escapes alive.
The Alisander story spans years and ends with future death/son summaries,
without forcing the parallel Arthurian court thread onto an invented calendar.
His unnamed rescuer/heiress is distinct from Alice and remains with both lovers
to Benoye. Boudwin’s shirt passes from Anglides to Alisander. The year/day oath
is kept spatially in the ruined castle grounds; Mordred’s attempted removal
fails. X.40 returns to the haut prince’s eight-day Surluse tournament: Arthur
explicitly stays behind, Guenever goes under Galahalt’s protection, and Dinadan
arrives disguised. Continue with final exhaustive cast and state review.

Book X working review now reaches X.52. At Surluse, Palomides’s horse is
beheaded accidentally and replaced by Galahalt’s own gift; keep mount custody
separate. The eight-day announcement ends in the detailed text after day seven.
Arthur appears at a nearby castle on day five despite his earlier nonattendance
plan; no arrival is narrated. The later anti-Launcelot tournament expressly
attributes hostile intent to Galahalt and Bagdemagus; do not sanitize it based
on earlier friendship. Mark substitutes disguised Tristram, drugs him, and
confines him in a second castle. Percivale frees him; Mark then captures him
again after Dinas demobilizes under the forged crusade scheme. Isoud and
Tristram escape only after the countercapture of Mark and a second release.
X.52 brings both lovers to Joyous Gard under Launcelot’s hospitality. The ring
message prevents their joust. Lonazep’s May Day tournament is announced next.
Continue with final exhaustive cast and state review; all final cast and endpoint approvals remain OPEN.

Book X working review reaches X.67. Lamorak’s murder is report evidence:
an eyewitness squire tells Palomides, who tells the others. Gareth explicitly
disavows Gawaine, Agravaine, Gaheris and Mordred. Palomides completes Hermance’s
Red City vengeance and returns from his separate voyage. Ebel wrote Hermance’s
dictated letter and saw him wounded, not necessarily the actual spear attack.
The unnamed hostile host in X.60 is presumed dead, not confirmed. Berrant le
Apres is explicitly the hundred-knights king; helmet history links North Wales
queen, Isoud, Tristram and temporary bearer Dinadan. Marhalt in X.66 is named
Ireland’s king and Marhaus’s father; do not silently merge him with Anguish.
Tristram borrows Palomides’s white horse, causing Gawaine and Galihodin to
misattribute Palomides’s victories to him. The four travel in green with Isoud
and attendants; at the well pavilions Gareth is bruised in preliminary jousts
against Selises. Main jousts are tomorrow. Continue with final exhaustive cast and state review.

Book X working review is complete through X.88. Lonazep’s three main days
follow a preliminary day; changing colours, borrowed mounts and asymmetric
recognition are deliberate. Tristram borrows North Wales’s horse, captures
Arthur’s for that king, later changes mount and red armour, then next day black.
Palomides swaps armour with a wounded knight to betray Tristram; Isoud sees
it, the others learn later, and his denial is false despite repeated pardons.
Keep the later prize/party-change reports distinct from the direct action.
Surluse’s advertised eight days versus narrated seven, missing-seat ten versus
nine names, shifting Wales/Ireland escort kings, and Launcelot’s own-horse claim
after his mount dies remain in readable scene findings. Guenever missed
Lonazep through illness and later recovers at an unnamed seaside castle.
Epinogris’s lady and the two brothers’ unknown duel are distinct from Palomides’s
unreturned Isoud love. Local capture condemns Palomides; Launcelot rescues him
before Tristram arrives. After a prolonged Joyous Gard stay, Tristram hears
the love song himself. Their fifteen-day duel fails because an accidental
arrow wounds Tristram and kills his horse. His suspicion of Palomides is false;
the latter keeps the appointment. The four-to-three sergeant count is retained.
Tristram heals within a month and searches through summer; Launcelot forbids
his envious kin to harm him. Continue with final exhaustive cast and state review. No final approvals or release.

Book XI working review is complete. Its opening resets retrospectively before
Galahad’s conception. Launcelot’s encounters with Elaine use enchantment and
identity deception; preserve his lack of informed consent and the later
recognition points. The unnamed rescued scalding-tower lady is not automatically
Elaine. Grail bearers/visions and prophetic animals must not create ordinary
world deaths, especially Bors’s dragon vision of Arthur. Bors’s shoulder wound
and night adventures do not receive an invented cure. The later Launcelot
flight has a two-year summary followed by immediate court reactions; do not
advance all search events two years. The doomed mother’s squire is distinct
from Aglavale’s surviving Cardican squire. Persides at the chain bridge needs
identity comparison with the earlier Persides de Bloise. Percivale and Ector
nearly kill each other, then are explicitly healed by the passing Grail; their
damaged armour still requires repair. Continue with final exhaustive cast and state review.

Book XII working review is complete. Bliant’s Castle Blank and the later
Castle of Bliant/Joyous Isle are not automatically the same place. The dwarf’s
Lonazep recognition and Castle Blank durations complicate the retrospective
chronology; preserve the text. Bertelot loses a hand and escapes alive. The
hunter’s horse dies under the boar, the taken sword is thrown, and Launcelot’s
thigh wound heals without restoring nutrition or mental state. The Grail at
Corbin restores his mind, but a further fortnight of soreness remains. Keep
Mal Fet’s alias until unhelming or spoken recognition. Bors’s child named
Elaine in XI is Helin le Blank under Brandegore in XII; no invented second
union. Galahad is explicitly fifteen at Pentecost, despite the earlier birth
and two-year search framing; do not manufacture thirteen bridging years.
Tristram rides without armour but with sword/spear, borrows Galleron’s gear,
and fights Palomides. Baptism is actual only at XII.14, with Tristram and
Galleron godfathers. The prior beast-capture condition is not narrated achieved.
Galleron’s loan return is unreported. Continue with final exhaustive cast and state review.

Books XIII–XV working review is complete. Galahad’s sword and shield have
separate acquisition points; Melias is the earlier shield-reporting squire.
Percivale’s aunt is the earlier Galahad-recognizing recluse. His dead mother
is reported offstage; dream figures remain distinct from physical arrivals.
His sword and helm reappear after being discarded without a recovery account.
Launcelot receives replacement equipment after three days, later recovers his
original horse, but no explicit original sword or helm recovery is narrated.
The black-and-white tournament is explicitly real, not enchantment. The
subsequent riverbank attack knocks down his horse without explicitly killing
it. Continue with final exhaustive cast and state review; final approvals and all release gates remain OPEN.

Books XVI–XVII working review is complete. Uwaine les Avoutres and Colgrevance
actually die; later contradictory appearances remain flagged. Lionel survives
the false corpse illusion and the fiery cloud. Both brothers’ shields burn.
Percivale’s sister dies after communion; her body travels by barge, is seen by
Launcelot and Galahad, and is buried at Sarras. Pelles and the crowned maimed
king are separate physical participants in XVII.19, despite the earlier
Pelles-maiming account. Galahad heals the latter before he joins white monks.
Galahad receives the Strange Girdles sword; Bors receives the separately
repaired Joseph-thigh-wound sword. Ship/bed identity and unreported equipment
transfers remain explicit findings. Galahad dies at Sarras after a prison year
and a kingship year; Percivale dies fourteen months later. Bors returns alive
and delivers the final message. Continue with final exhaustive cast and state review. The full gate passed
1,292 tests with zero failures at completed XVI; no final cast approvals,
world enrichment, artwork or release are implied.

Book XVIII working review is complete. The 24 London diners are enumerated;
Pinel’s narrator-revealed guilt precedes the court’s knowledge. Bors’s
conditional promise and Launcelot’s disguised Westminster defence preserve
public versus private identity. Mador’s thigh wound is explicitly healed
before a later unhealed claim. Winchester produces a separate side wound
from Bors’s accidental blow, relapse in an armour trial and later explicit
recovery. Brasias near Windsor and Baudwin of Brittany remain distinct
hermits. Elaine of Astolat’s unreturned love, ten-day decline, dictated letter,
death, steered Thames barge and burial are separate from the dead Pelles
daughter and Percivale’s sister. The Windsor huntress’s buttock shot is an
accident and has separate treatment and recovery state. The Candlemas
Lamorak contradiction is retained; no living snapshot is approved. The
Surluse haut prince is not dead Grail Galahad despite the printed name.
Continue with final exhaustive cast and state review; final cast/state/map/art/release gates remain OPEN.

Book XIX working review is complete. Ten green-clad escorts remain wounded
and alive through Meliagrance’s abduction. Guenever’s ring reaches Launcelot;
the white rescue horse is shown dying before its death is later confirmed.
Launcelot actually kills the first carter and porter. His cut hand causes
the bed blood; the ten wounded escorts are innocent of the specific charge.
Meliagrance traps him, hides Lavaine’s horse and feigns a departure. The
cave keeper’s coercive sexual demand is refused; a later kiss buys release.
Meliagrance surrenders, then accepts a renewed duel with Launcelot’s head
and left side exposed and left arm bound, before the fatal blow. Urre’s
seven wounds heal explicitly; Lavaine and Urre enter the Round Table, and
Lavaine marries Felelolie. The 110-examiner roster has a duplicate Constantine,
Uwaine/Colgrevance conflicts, and several names needing final exhaustive
cast expansion. Bellangere’s vengeance sentence is grammatically compressed;
do not confidently infer Tristram killed Mark after death. The omitted
cart-only year conflicts with narrated horseback scenes and remains an
attributed retrospective aside. Continue with final exhaustive cast and state review. All final approvals OPEN.

Books XX–XXI working source review is complete: all 503 chapters / 5,125
narrative scenes. All final cast and endpoint approvals remain OPEN. Important
endings: chamber party count tensions are retained; Mordred alone escapes
wounded. Gaheris and Gareth attend unwilling and unarmed and Launcelot
unknowingly kills them. Gawaine’s feud changes only after that news. Arthur’s
safe conduct protects the queen’s return but Gawaine blocks reconciliation.
Benwick and Joyous Gard modern identifications remain disputed. Gawaine’s
old head wound recurs in two duels and the Dover landing before his explicit
death. Mordred’s forged Arthur-death report is false; Guenever fortifies the
Tower and no marriage occurs. Mordred and Lucan explicitly die. Arthur leaves
alive in the barge; later corpse identification is expressly uncertain.
Bedivere’s two false Excalibur reports precede actual water return. The
Canterbury bishop is the same fugitive hermit and later restored prelate.
Guenever and Launcelot part without the requested kiss. Lionel dies near
London during the search, not from earlier recoverable wounds. Launcelot’s
habit, six-year penance, ordination and priestly year precede Guenever’s
death. Seven unnamed selected fellows fetch her while nine former knights
later carry Launcelot. Ector searches seven years before rejoining at the
corpse. Bedivere stays a hermit; nine others leave, and four are finally
reported dead on Good Friday in the Holy Land. Both final colophons retained.
Next: exhaustive silent/named/collective cast expansion, individual endpoints
and canonical identities, then real world/state/items/reveals/maps/art and
full packaged application QA. This working source ledger is not approval
and cannot be converted blindly into snapshots. No public artifact exists.

Final physical-cast pass has begun, distinct from the completed working
ledger. Read final-cast-review.mjs and build-final-cast-audit.mjs. Explicit
decisions cover Book I.1–8, 90 scenes. Continue final review at I.9 after
reading current source and the working rows. Every chapter must explicitly
cover every ordered scene; preserve silent people through documented
adjacent evidence and distinguish person/collective/animal/body/apparition.
Endpoints are actual story-place keys or null, never fabricated coordinates.
Do not convert working rows into final approval automatically.
Run node scripts/le-morte-darthur/build-final-cast-audit.mjs; release mode
--require-complete currently correctly fails. Run the three Malory suites
(17 tests). Full gate 1,296 passed before the fifth final-cast regression
was added; do not claim that exact gate result covers the additional test.
Current final data includes mediating lords, council, bounded armed forces,
postern attendants, nursing foster mother, baptism officiant and retinues.
An unknown location stays null. Uther’s disguise/deception is not retroactively
consensual because of later marriage. Arthur’s oath and offices are timed
separately. Early Canterbury bishop and later fugitive are not automatically
the same person. Continuing guards are a rota, not ten simultaneous named
men. The last Carlion cut has Merlin and Arthur inside the tower; kings
stay outside. This paragraph records the earlier opening-review milestone.

Final cast review now covers Books I–XXI / 503 chapters / 5,125 scenes;
continue with canonical identity reconciliation. The
first full gate with all five final-cast regressions passes 1,297 tests, zero
failures. Three focused Malory suites pass 17 tests. Explicit cross-chapter
silent evidence is allowed only at the first cut with the immediately
preceding reviewed final boundary; chapter headings alone cannot prove
attendance. The seven named All Hallows councillors retain individual rows
through the night and resumed council; do not hide known people in a
generic group. The foreign tournament cohort and other participants are
nonoverlapping. The first Bedegraine castle meeting differs from the hidden
forest valley; the coalition leaves a residual siege while its eleven
leaders advance. Their pledges sum 53,000 mounted against the next stated
50,000 aggregate, and the prior Scotland ruler is absent from the oath
list. Merlin’s plan reports do not automatically place him in every scout
interrogation or battle rank. The current working state is unchanged:
503/503 chapters read, 5,125 narrative scenes, final review still PARTIAL.

The final modules are `final-book-1-battle-review.mjs`,
`final-book-1-later-review.mjs`, `final-book-2-review.mjs` and
`final-book-3-review.mjs`, `final-book-4-review.mjs`, `final-book-5-review.mjs`
`final-book-6-review.mjs` and `final-book-7-review.mjs`,
imported by `final-cast-review.mjs`. They are authored
against source cuts, not generated by approving the working speaker ledger.
Preserve the first Lake Lady’s death separately from Nimue, the maiden’s
unreported return at II.4, Balin’s broken-sword/two-sword tension, the guide’s
actual ruin death, the brothers’ separate death times and later sword prolepsis.
The twelve dead kings are not automatically the Bedegraine eleven plus Nero:
Uriens explicitly attends the interment alive. In III.9, Felot and Petipase
are named but the text does not securely map each name to first/second challenger;
keep the injured second role unresolved until an explicit canonical decision.
The prewedding court has no assumed London coordinate; the actual wedding is
explicitly at Saint Stephen’s in Camelot. Gawaine’s lady-killing, captivity,
arrow wound, conditional release and court oath are separate actual events.

IV.1 explicitly confirms Nimue is the rescued wedding guest. Earlier final
rows still use `wedding-brachet-claiming-lady`; map that source-revealed identity
to `nimue` in the canonical pass, while preserving reveal timing. Similarly
the well maiden is Eleine, Pellinore’s daughter, and her dead lover is Miles
of the Launds, not automatically the earlier Miles. Meliot of Logurs is the
rescued woman’s cousin; Brian of the Isles is a described sworn brother.
The five invading titled kings cannot be matched by title to each of the
five fatal courses. Do not create ten kings from the title and victim-role
keys. The later group confirms all five dead. Merlin speaks alive in IV.5
despite IV.1’s death heading. Accolon’s and Arthur’s separate weapon deliveries,
scabbard protection, head injury, mercy and distinct abbey outcomes are reviewed.
Scabbard retrieval after Arthur’s throw remains unreported; Morgan later
actually sinks it in a different lake. Her stone form is reversible, not death.
Uwaine saves Uriens yet is later expelled on suspicion, with Gawaine leaving
voluntarily. Gaheris remains at court. Marhaus’s shield accusers and his
counteraccusation are attributed claims. Three guides at Arroy are 60+, 30
and 15, and no guide choice or separate road is enacted until IV.19.

All three route choices and quests are now reviewed through IV.28. Gawaine’s
young guide leaves with a new escort in IV.20 and the next rendezvous approach
explicitly says he lost her; nevertheless the anniversary has her speaking.
Keep both boundaries without an invented reunion. Gawaine’s Carados host is
not automatically a king, the Dolorous Tower knight or the earlier old manor
host. Pelleas stays alive through Gawaine’s false-death story. The horse and
armour exchange is enacted; return of those loaned objects is not narrated.
Ettard’s compliance with Gawaine depends on deception and a manipulated promise;
Nimue later explicitly enchants Ettard’s love before her reported death.
Marhaus’s six living ducal opponents differ from the seven already dead sons.
Taulurd loses his right arm, then actually dies in the water; Taulas is a
separate giant in a future Tristram reference. Fergus’s half-land offer is
declined, while the giant’s riches are acquired. Uwaine’s new duel wounds and
nearly-half-year recovery are separate from his earlier left-side injury.
The three knights return and recount after the fountain meeting. Marhaus
and Pelleas are formally admitted at Pentecost; the future Marhaus death
and Pelleas Grail claim remain prolepses rather than present state events.

Book V preserves Scottish Anguish separately from Irish names; Uwaine/Ider
his son, the unqualified Little Britain king and West Wales lord remain
explicit identity questions. The twelve-man embassy, the emperor’s armies
and large casualty totals are source narrative claims. Gainus is actually
beheaded by Gawaine; Caliburn is a man of Pavie, not a sword alias. Berel is
rescued in V.6 and reported dead in V.7. Idrus is not automatically Ider or
Idres. The Egyptian/Ethiopian royal-body count is grammatically ambiguous.
Priamus’s ancestry and Gawaine’s initial wardrobe-servant story are attributed
claims, the latter expressly corrected by his true name. Their complete
healing within an hour is explicit. Priamus requests conversion in V.10,
fights with the fellowship in V.11 and is actually baptised/admitted in V.12;
the later Lorraine grant is distinct from his initial lineage claims.
Floris/Florence names and the seven-hundred herd-followers need canonical
review. The unnamed besieged Tuscan city is not Urbino. The duke is sent
toward Dover while his family receives rents. Urbino, Milan’s dispatch,
Rome’s negotiations and coronation, and the Sandwich homecoming are separate
geographic and temporal events. Do not invent a historical pope or Roman
date. Guenever remains in England until the homecoming reunion.

Book VI final review is complete. Lionel leaves Launcelot asleep and is
captured separately from the queens’ abduction; neither learns the other’s
fate automatically. Ector de Maris is not Arthur’s foster father. Bagdemagus’s
unnamed daughter is the supper/escape maiden at Chariot. The four queens’
lover demand is coercive and refused. Belleus’s mistaken bed embrace, wound,
staunched bleeding and later table admission are distinct events. Turquine
actually dies in VI.9; Gaheris then frees the prisoners and lends his saved
mount to Launcelot, whose duel mount is broken-backed. The later Kay swap
passes that earlier loan mount into Kay’s custody; Launcelot rides Kay’s
horse thereafter. Equipment returns after captivity must not duplicate the
rescuer’s already-lent horse. The three night attackers and three bridge
brothers are distinct cohorts. Unqualified Uwaine at the oak remains a
canonical identity question. Gilbert’s hall-to-chapel body transfer remains
unreported; Hellawes describes his earlier missing left hand, refuses no
boundary for Launcelot’s body, and her fatal-kiss trap fails because he refuses.
Meliot’s actual complete healing follows recovery of Gilbert’s sword and
shroud piece; the sister’s and wife’s contrary knowledge stays timed.
Phelot’s wife swoons without a stated death. Pedivere’s wife denies the
adultery charge, the supposed pursuing riders are a distraction, and her
actual murder precedes corpse-carrying penance. Pedivere’s later Roman burial
and hermitage are a proleptic summary. At Pentecost the witnesses’ reports,
borrowed-armour recognition and Belleus’s actual admission are separate
events, not a replay that physically introduces every reported villain.

VII.1–12 final decisions keep Gareth’s name private until the disclosure
to Launcelot in VII.5, under an explicit secrecy promise. Kay’s low-birth
and abbey stories are speculation; his apparently dead fall is followed
by actual difficult healing. Gareth takes Kay’s shield/spear and the dwarf
takes Kay’s horse; the shield’s unreported return to carry Kay is not a
second shield. Linet’s contrary fight narratives remain attributed claims.
Six thieves die in two three-person groups. At the river the first guardian
actually drowns after a stunning blow; the second is killed on the bank.
Percard’s spear wound precedes ninety more minutes of fighting and actual
death. Gareth takes the black armour and horse; original kit’s disposal is
unreported. The Green Knight’s promised retainers protect him overnight,
not imprison him. The black shield is cleft with no narrated replacement.
The White Tower Red Knight differs from the Red Laundes besieger; fifty
offered retainers versus sixty guards is preserved. VII.12 names the Green
Knight Pertolepe and the White Tower Red Knight Perimones: map role keys to
these names explicitly later. Both horses actually die in Persant’s charge,
so the black mount cannot be reused alive without a new source event.
The earlier promise to reach the siege that day is superseded by the actual
overnight stay. Persant’s eighteen-year-old daughter says she came under
her father’s command, not her own will; Gareth refuses intercourse, gives
a kiss and she reports back. No ongoing romance or marriage is supplied.
VII.13 reveals the sisters’ names and Gareth’s name/lineage to Persant and
Linet under secrecy; Arthur and Gawaine explicitly still do not know. The
dwarf tells Liones royal origin but withholds the name, and likewise gives
only Beaumains to the besieger. The two passage victims are Gherard and Arnold
de Breuse, but their names are not securely mapped to drowning versus bank
killing. Provisions and precious vessels are sent via a hermitage, and the
dwarf returns with the vessels rather than Gareth receiving a permanent
gift of all the plate. Persant rides an explicitly new hackney; Gareth’s
replacement after his black horse’s death is real by later riding but the
giver and handoff are omitted. VII.15 supplies the coastal castle, double
dykes, sea-side ships, challenge horn and nearly forty actual hanged knight
bodies. Their history is learned after sight. Two barons and an earl arm
the besieger, who rides alone to the visible duel vale; do not add those
attendants as combatants or expose the enemy’s later true name prematurely.

VII.16–35 final review is complete. The siege fall is a swoon, and Ironside’s
conditional mercy, restitution, future fellowship promise and actual day-two
admission remain distinct. Liones obtains Gareth’s identity by coercing the
abducted dwarf. Linet’s knight is explicitly restored twice after beheading;
Gareth survives blood-loss swoons, needs her later salve for the thigh wound,
and subsequently suffers a separate side wound in the unrecognized Gawaine duel.
The colour-changing ring is loaned, passed to the dwarf, recovered, then returned
to Liones; the later exchanged gift rings are not automatically that same object.
The public name revelation is the herald reading the helm. Gringamore’s bay
courser is killed by Bendelaine’s retainers; Gareth takes a replacement horse.
Sixteen slain retainers and four fleeing survivors partition the attacking twenty.
VII.24 resolves Gherard as the drowned elder river guardian and Arnold as the
second guardian killed on land; Mortaise is named there. Cornish Arnold is
distinct. Dinadan the Seneschal versus later Dinas, Dinadan’s dual-party listing,
Gawaine greeting Liones in VII.34, and active Carados/Turquine contradictions
remain preserved. Final canonical merging must resolve role keys and overlapping
retinues without summing time-specific thirty/fifty or three/five/six-hundred
counts. Actual marriages occur on Michaelmas; the brothers, Ironside and Rowse
receive Round Table admission on three separate days despite the earlier
same-day promise. No release artifact, world, maps or final art exists yet.

Book VIII final review is complete (195 chapters / 2,079 scenes overall).
Its childhood retrospect does not free Merlin from later confinement. Elizabeth
dies after the birth, the threatened infant survives, the poisoning kills the
stepmother’s own son, and her execution is averted. Tristram’s knighting, alias
Tramtrist, Irish poison cure, sword-fragment revelation, and both courts’ knowledge
changes remain timed. The fragment is extracted after Marhaus’s death. Mark’s
night ambush is unknown to Tristram, despite narrator identification. Segwarides’s
wife explicitly rejects Tristram and requests her husband’s abbey; Segwarides’s
reported near-death is not death. Sagramore’s actual thigh fracture differs from
Dodinas’s almost broken neck. The Anguish trial is settled without Blamore
yielding or dying; Carados and the Scottish king are simultaneously separate
judges despite earlier title apposition. Prior affection conflicts with the
narrator’s claim love first began with the potion. The Weeping Castle wife and
Breunor actually die; the loaned/recovered horse is killed, while the next mounted
duel has an unreported replacement. The haut prince Galahad must not become
Grail Galahad; Galahad/Galahault needs canonical review. Carados’s repeated rescue
tale and source-order deaths remain unresolved, with no resurrection invented.
Bragwaine, Lambegus, Adtherp and the queen survive their dangers. Isoud’s intended
drowning is prevented. Andred’s chapel escape leaves ten knights dead and a
previously whole forty escort no longer all alive; the later crowd may overlap.
Tristram’s new poisoned shoulder arrow is cured by White Hands, a distinct woman
whom he later marries without consummation. Guenever’s sorcery explanation is
speculation, not proof against the bride. Servage is explicitly on the Welsh
coast; Nabon kills Lamorak’s borrowed horse, then Tristram kills Nabon and son.
Sagwarides is linked to Segwarides by the explicit shared wife grievance. Frol’s
four attackers split into two dead and two fleeing; Frol himself is later killed.
Belliance’s older sons episode is only reported here, and awkward final mercy
speaker wording is retained. He recovers at the abbey before Lamorak returns.
Canonical role/alias/cohort review and all world, map, art, final release and UI
gates remain outstanding. Continue at IX.1 rather than rebuilding source import.

IX.1–23 final review is complete. La Cote Male Taile/Breunor le Noire is
distinct from the slain Pluere lord. The lion’s death, novice’s actual knighting,
black-shield undertaking, horse exchange at Orgulous, escape and two-versus-twelve
reported castle deaths remain separate. Maledisant learns Launcelot’s name only
after Pendragon; Bienpensant and Beauvivante are later names of the same wife.
Plenorius’s mercy and staunching precede full healing; his five brothers are
explicitly six men with him, and actual Pentecost admission follows a conditional
promise. Pendragon is granted separately after the novice refuses Plenorius’s
livelihood. The shield-rescue memory conflicts with the earlier printed child.
Lamorak/Tristram renew the horn quarrel despite Servage friendship and make a new
oath. Arthur’s unrecognized joust wounds Lamorak; the unnamed Scottish king and
King Carados remain source-title tensions. Annowre’s seduction is refused, her
beheading is actual, Nimue carries the head, and Arthur does not learn Tristram’s
name. After the secret Cornwall reunion, Isoud’s pity letter is not proof of
Tristram’s accusation; Kehydius’s chess-window cover story is false. His later
failure to recognize Mark conflicts with that encounter. Tristram’s distress
includes abuse by shepherds, not a replacement identity. Dagonet’s two squires
partition into one beheaded and one fleeing. Matto identification and Andred’s
death/burial/succession tale are false. Isoud’s sword attempt is prevented.
Tawleas dies while Dinaunt lives; Dinaunt’s sword differs from Dagonet’s removed
weapon. Gentle care restores Tristram’s remembrance before people recognize him.
The French princess’s brachet is explicitly linked to Isoud’s dog and reveals
him; Mark learns after the women and Andred. Banishment is ten years imposed,
not elapsed. Dinadan joins voluntarily then is coerced to stay for the thirty-
knight rescue. Twelve ambushers are explicitly killed, ten flee, eight lack
individual outcomes; do not invent named eight deaths. Launcelot arrives only
after that battle. Dinadan’s present wounds and bruises survive the subsequent
castle contests; the priory gives rest, not an explicit cure. Continue IX.24.

Book IX final review is now complete (238 chapters / 2,522 scenes). The
Pellinore priory challenger is an unqualified knight, not automatically the dead
king. Passe-Brewel is explicitly named and kept by Fergus during the crisis;
no killed horse is revived. Launcelot’s Cornish shields destroy the old emblem’s
unique identification. Palamides’s second-night sword goes into the fountain
without a stated recovery; his restraint and water entry are not a drowning.
Darras’s five-live/three-dead sons conflict remains, as does Palamides’s later
fresh name revelation after earlier named reproaches. The catastrophic broken
backs of unnamed guards have no explicit death times, unlike the named beheadings.
Uwaine Uriens-son is explicitly Blanche Mains in IX.37, linking the prior roster
role for later canonical merging; les Avoutres remains distinct. Mark’s unprovoked
Uwaine ambush is not Andred’s act; Kay’s suspicion must not supersede narrator
knowledge. The Black Cross abbey explicitly heals Uwaine. At Perilous Lake, Mark
and Andred survive defeat and receive mercy; Mark’s friendship oath is a promise,
not a guaranteed permanent trait. Dinas recovers his two brachets and refuses his
paramour; the rival has actual arm/leg fractures. Darras releases the three with
preserved horses and gear, and Tristram recovers before the route split. His
Cornwall-born statement conflicts with the earlier Liones birth. Morgan’s gold
shield is accepted without knowledge of its Launcelot target. Hemison remains
alive after the wound, dies on return, and is then buried; his apparent hearing
of the name versus later denial is preserved. Hard Rock/Roche Dure is the next
venue. Arthur believes a false Brittany report, and Tristram gives shield
provenance but not his own name at the final IX boundary. Continue X.1.

X.1–8 final review continues the shield inquiry. Arthur suffers an actual
left-side wound after the compelled joust, Uwaine falls alive, and neither
learns the rider’s name then. The tower battle fluctuates between nine attackers
including Breuse and nine plus Breuse in later recounting. Slain versus running
horses are distinct, and the fleeing knights are not invented fatalities.
The covered-shield sleeper wounds both Tristram and Palamides; the future duel
is a fortnight appointment near Camelot at Merlin’s peron, with sick/prisoner
exceptions. Galardoun’s corpse is seen and his wife reports the hostile knight
killed him; other attacks are reported by Gawaine/Bleoberis and Kay/Dinadan.
The priory good-man host followed by widow farewell remains a source tension.
At the peron Tristram mistakes white-clad Launcelot for Palamides. Four hours of
mutual wounds precede reciprocal identification and reconciliation. The court
then explicitly reveals Launcelot as the former covered-shield strong knight,
requiring canonical merge of that role; do not erase his prior reported killing
or injuries. Actual Tristram Round Table membership is X.6, not earlier general
Arthurian labels or invitations. Mark’s expulsion account is retrospective; he
travels with Bersules, Amant and two squires, kills the refusing Bersules, and
the remaining three renounce service and bury the victim. Amant promises name
secrecy, not cancellation of the accusation. Mark is still disguised when he
overhears Lamorak’s Morgawse complaint. Dinadan’s claim Lamorak is Kay is false.
Lamorak defeats and spares the king. Continue X.9.

X.9–20 final review reaches the Volume I/II join without restarting Book X.
Berluse recognizes Mark as his father’s killer, protects him while a guest, then
attacks outside. Dinadan protects the disliked king under an escort promise and
saves Berluse from Mark’s killing. The second bridge guardian is confirmed as
Tor by the host. Mark’s menial retinue appears without narrated arrival; do not
reassign the two renounced squires. The six-rider roster gives Uwaine les
Aventurous, then the same place is called les Avoutres: this retains the death/
alias continuity problem. Dagonet wears Mordred’s loaned gear; Dinadan falsely
identifies the shield as Launcelot’s, and Mark flees. Palamides defeats Dagonet
plus six riders, leaving Mordred unarmed and Dinadan behind. His mother names
him to Mark’s varlet; neither she nor the refreshment varlet is a new unnamed
lover. Dinadan’s Lamorak guess is wrong. Mark’s later judicial victory mortally
wounds Amant despite the narrator explicitly making Amant right. Amant speaks
while the spear fragment remains, then is treated as slain; no removal instant
is invented. The two Isoud messengers disclose Mark’s identity. Launcelot brings
him back alive under Arthur’s order; Mark drops from his horse without a blow.
The love-day accord is explicitly broken/uneasy, not genuine permanent trust.
Palamides’s missed peron meeting is explained by unshown imprisonment under an
unnamed lord; do not automatically label that Darras. At Morgan’s castle, Lamorak
in red asks for the solo challenge, then forces courses on both watchers. Of
twelve castle entrants four die and eight swear/release; the fourth has an
actual broken back/neck, while the fifth’s exact fatality time is unprovided.
The fifth mount’s back is actually broken, unlike ordinary falls. Palamides’s
new side spear wound persists through revenge foot combat and weakens him.
Lamorak names Pellinore and half-brother Tor, and they reconcile. One night’s
staunching is not a cure: at Galahalt’s mountain castle Palamides requests three
days’ rest and is still not fit to travel when Dinadan reaches Camelot. The
returned seven’s Sir Ganis label is an unresolved reporting role, not an eighth
new defeated knight. Their retelling supplies seven falls with one spear; Mark
resolves the protector’s name. Continue XV.1.

Final review extension X.21–26: distinguish tournament falls from deaths; retain Percivale’s earlier-knight chronology conflict; seat him beside, not in, Siege Perilous. Morgawse is actually killed by Gaheris; Lamorak’s Balin allegation contradicts Book II and remains a claim. Arthur’s “let” means prevent. Dinadan’s murder is future narration; Palamides remains wounded at Beale-Valet. Mark excludes the maiden and secretly sends a distinct varlet to Carlion. Continue XV.1.

Final review extension X.27–38: Guenever silently remains through Arthur’s private rereading; Dinadan reads Launcelot’s letter. Tristram’s new siege wounds heal explicitly, then he is wounded again fighting Elias and healed again. Elias captain dies; Elias de Gomeret is distinct and alive. Missing troop totals are not exact deaths. Boudwin is Mark’s brother, actually stabbed; Sadok’s child-drowning report is false. Alisander’s informer overlaps his twenty companions. Bloody shirt custody passes Anglides→Alisander at departure. Mark’s four attackers and informer are killed by Sadok. Malgrin actually beheaded; Alisander sixteen wounds near fatal but survives. Morgan harms then relieves then heals him under confinement oath; original castle differs from La Beale Regard. Heiress, married Malgrin castle maiden, and Alice are distinct. Morgan’s sexual intent is reported by heiress, no enacted assault. Castle burns without stated human fatalities; Alisander keeps within garden/site and defends ruins. Continue XV.1.

Final extension X.39–50: two women explicitly coexist (heiress rescuer and Alice); Alisander daily year challenges then travels to Benoye with both. His and Tristram’s later deaths/Bellengerus revenge are prolepsis, not present state. Eight-day Surluse proclamation vs seven described battles retained. Galahalt haut-prince links prior galahad-haut-prince, not Grail Galahad. Goneries and brother Archade separately beheaded. Palamides’s mount killed by Galahalt accidental slipped sword; living gift mount and prince replacement distinct. Meliagaunce’s hypothetical neck break not actual. Blamore near-fatal fall then eventual surgeon recovery, not instant cure. Arthur explicitly near Surluse separate castle X46 despite initial nonattendance; unqualified Uwaine/Elise son ambiguous. Corsabrin actually beheaded; narrator odour religious rhetoric retained as attribution. Palamides inward belief and future seven-battle baptism vow, no rite yet. Dinadan costume prank coercive despite subsequent humour. X50 new Galahalt/Bagdemagus hostility against Launcelot retained continuity shift; Mark deliberately substitutes Tristram, Launcelot absent. Injured Tristram drugged at first castle then secretly imprisoned at another with man/woman food attendants. Sadok learns imprisonment then ambushes: Mark flees, four nephews dead, one Sadok cousin dead, one adversary killed; cohort overlap explicit. Dinas renounces Mark and musters Liones from Arbray. Continue XV.1.

Final extension X.51–56: burial calls prior four nephews cousins; no extra bodies. Forged papal letters are Mark’s, Pope absent; four wounded warning knights alive and distinct from buried kin. Percivale actually frees Tristram; Mark’s false crusade oath demobilizes Dinas; second capture then Dinas/Sadok plan confines Mark and frees Tristram again. Lovers sail Logris, Isoud ring stops Launcelot challenge, Joyous Gard hospitality not permanent ownership transfer. Lonazep May Day future. Questing Beast physically at well then heraldic/report distinctions maintained. Breuse falsely names Bleoberis as Breuse, obtains three knights’ protection, attacks fallen men, escapes; all four protectors/pursuer alive. Palamides reports Lamorak’s offstage murder X54; Percivale learns then swoons nonfatally. Tristram knows hearsay by X55 unexplained communication route. Epinegris identity separate, Dinadan fails to recognize concealed Tristram. Agravaine/Gaheris kill unnamed Joyous Gard knight, spared then renew pursuit; Agravaine grievous wound+swoon, Gaheris fall, neither dead. Isoud conceals Tristram from Dinadan’s reception. Helm gift, two squires on Lonazep road. Full gate passed 1297 tests at X50; focused17 passed through X56. Continue XV.1.

Final extension X.57–64: Dinadan recognizes yesterday’s stranger, not personal Tristram name until reveal after Palamides fall. Gareth present four-company, explicitly disavows murderous brothers. Palamides detailed Lamorak murder report from offstage squire: four named brothers, horse killed, >3h footfight, Mordred back deathblow; Gareth absent. Surluse seven-day retrospective vs eight-day proclamation preserved. Hermance corpse ship Humber; Palamides accepts vengeance conditional seven-day return, three companions stay. Host attacked after hospitality likely dead only, uncertain not corpse. Berrant le Apres explicitly KingHundredKnights alias; helm Northgalisqueen→Isoud→Tristram, borrowed Dinadan, nocompletedseizure. Hermance account Ebel retrospective: king alive aboard to dictate, final sacrament/death; awkward dead-commanded words compress last wishes not speakingcorpse. Hermind=quest rival, Hermancebrother/Lamorakcousin; receives murdernews. Palamides self-identifiesRT despiteunshownadmission. BaptismvowaddsbeastGlatisant+7listedbattles, no rite. Helius/Helake admitmurder; Helake mortalbreastpiercing deathconfirmedchapterheadingexactinstantunknown; Heliusbeheadedexplicit. RedCityactualhomage;thirdgoodsconditionaldeclinednotpaid; PalamidesreturnsEbelcastle→LonazepTristramabsent→HumberJoyousGard, fourbreakfast. Continue XV.1.

Final extension X.65–72: Tristram+Palamides unarmoured outing lapses earlier promise; spare unknownBreuse, Epinogris names him afterescape. Fourcompany restored abruptly, no invented joiningepisode. ThreeTristramsquires,threeIsoudgentlewomen,varletsoverlappossible. Galihodin20→later10countshift notdeaths; kingSurlusecousinGalahaltdistinct. Uwaineunqualifiedfourchallenge; whitehorsePal→loanTristram causesGaw/Galihodinmistakenrider. MarhaltIrelandfatherMarhaus contradictsearliergenealogy. GrifletrecallprivateArthur,namewithheld; prelimyoungjoustGarethSelisesmutualbruisesnoinstantheal. Mainfourgreen→threecountvariant retained. EmptyRTseats10claimed9names,Palincluded,no10thinvention. SadokOrkneyEdwardbrother separateCornishSadokpendingcanon. PalGawreport4currentfalls vsnarrated2 retained. Tristramblackhorse,Palwhite,Garethanotherwhite,Dinagrizzled. Fourfallroyal4,notdeaths; temporarycaptivityruleavoidbeforechanceofremount. NorthgaliskinggivesmountTristram,TristramcapturesArthurhorseforhim; Arthuralivefoot. Tristramredchangehorse/harness,succours3unknownhelper. IsoudsmileforTristramPalwronginspiration;Dinaquietmotive. PalwilfullykillsLauncelothorseconfirmedheading/crowd,distinctaccidentGalahalt. Ectorretaliation/Tristramanswers;LausparesPalwarnsIsoudloveGueneverabsent. Launcelot “ownhorse” recoveryafterdeathunresolved notresurrection. Palofficialprizeendurance;companionslearnredTristramnotcaptured. Separatehousesprizediscussion notalloneaudience;TristramnevercalledcowardclaimcontradDinaearliertaunts. Focused17passedthroughX72. Continue XV.1.

Book X final extension X.73–88 complete: ArthurforestvisitPalunrecognizedsuddenfall,LauretaliationthenTristramrecognitionpreventsduel,bothremounted. Isoudprioryviewing. UwaineUrienexplicit→Morgan son,LucanereButler→Lucan. Palfalsewearyexcuse envy; DinadansleepsuntilX75,blackTristramdisguise. Palsilverarmourloanwoundedknight,Isoudeyewitnessonly,Launotknowblackrider,Palexploits; Gareth/DinainterventionLaudisapprovesTristram; DinacallnamesTristramstopsfight. Isoudswoonrecovers; X77TristramrecognizesPalbyserviceclaim,acceptsfalseIrelandkingarmsexcuse; Marhausarms+falseleechesdeathclaimretrospect. Isoudexposesschemeat5suppers; pardonnottruth. X78ArthurLauarriveunhelm7company; ArthurlearnssilverPalthen; finalsamecausereplytagLauambiguous. X79red4,ArthurunknowingfallLaudragged,ectorgiftmountseizedPal,LaugetsanotherArthurcapturedmount. X80TristramGarethDinaswitchsides,Palrefuses,ArthurthrowsPal,2kingsrearmhim,nightthreatsnotduel;3rdprizeshared. WeekJoyousGard6,ArthurCamelotseparate. GueneverrecoveredseasidecastleabsentLonazep;retelling3rdprizeLausoleconflict. PalAstlaborsonheir,SafereSegwaridesbaptizedbrothers; Segwaridescanonoverlapneedsreview. Epinegrisreportskillsbelovedfather+escort,Heliortakeslady/leaveshimfordead; SafereEctorshieldunknowntransfer,10men,Helioryieldsalive; Pal/Safereunknownduelwounds→nameskiss; ladyjoyreunionEpinegrisstillwounded. Mourningmanor60=20knights40otherscapturesbrothers,12judgesPal guiltySafereacquit,12escortsnotforcedsame; knightkilledLonazepunnamednotretrofatalfall. Launcelotrescues12allfallmostwoundsnodeaths,Palnewmount,Tristramparallelrescuearrivesafter. GoldshieldLauconceal→JoyousGardunhelmrecognition;Ectordeparts3–4days,PalDinastay2months+. Palunrequitedloveexplicit,reflectswell,singsTristramhearsunseen;Kehydiusdeathreport. 15dayduelPalneedsstrength,4knights4sergeantsplanned→3arrivegearroles; accidentalarcher3daysprior thighdeep6inhorseactuallydeadreplacementmount. TristramfalsePalsuspicionknightsreject. Missedduelgenuinewound,Palrelief,Tristramhealmonththenquarter summersearch,LaunkinplotLauthreatprevents,countrygifts,returnsIsoud. Focused17passedX88. Continue XV.1.

Book XI final review1–6: new final-book-11-review.mjs imported. Explicit rewind beforeGalahadconception,hermitWhitsundayprophecy notchildpresent. Corbinpounte/towerlady5yrscaldingrescueNOTautomaticallyElaine; Morgan/Northgalisabsentpastperpetrators. Serpent=tombdragonactuallykilled. PellesdistinctPellamPelleasPellinore. GrailbearerunnamednotautomaticallyElaine; dove/censermealphysicalsource,prophecyRTbreakfuture. Pelles/Brisenplan,ringfalseGuenevertoken,Case5miles,Elaine25escort; drugwineidentitydeceptionsexualassaultnottargetconsent;fatherprophecynotjustification. ConceptionthenpregnancybirthGalahad,LauncelotpriorbaptismnameGalahadretrospective. ThreatElaineavertedforgivenesskissnotretroconsent;Brisenbeheadingthreatnotactual. DuplicateddepartureoneafterElaineappeal. Bromelunwantedcourtship→bridgeguardBorsdefeatsaliveoathnextWhitsunday. BorscallednephewthenLauncousinretainkinshipvariation. HalfyearMorganprisonreportedoffstageunmatchedreleaseLaulaterfreeCamelot. GalahadheldElaineBorslearnspaternity. Borsconfessionactual+priest beforevigil,retrospectivechildElainebyBrangorisdaughternotPellesElaine. Borsshoulderhandbreadthflamingspearactualwound,unknownwieldernoinventedperson,knightPedivereStraightMarchesdistinctwife-killerpendingcanon; BorsblocksrestdoorforcesyieldnextWhitsunday. Arrowsboltsnewhurts,lionactualbeheaded; dragon/leopard/smalldragonsvisionNOTArthurphysicaldeath; harperaddersJosephsongsubjectnotJosephpresent; censerdovevision;4children4tapersspearoldmanapparitionnotspeargift. Altar4womenbishopsimilevision,blindnessasattimenoexplicitcure;morningPelles→CamelotBorsreportLau. Gueneverlearnschildrebukes→drugdeceptionexplanation→excuses. ArthurFranceClaudaswarretrospectfeastprepcurrent. Focused17passXI6. Continue XV.1.

Book XI7–14 final complete: Elaine20knights10ladies+gentlewomen100horsesnot100knights; Brisenmaid=enchantress,actualfalsemessenger plan; Lauexplicitagainstmywillpriorencounter. ElainearrivesCamelotTristram/Bleoberis/Gawexplicitgreetersretrospecttimeline; Laushameearlierswordthreat. Adjacentchambersqueen/Elaine; Brisenfalsesummons→deceivedbed,realqueenmessengeremptybed. Sleep-talkheard,coughrecognized,Lauwrongbedrealization→queenrebuke→nonfatalswoon→thornwindowflight;2yearsummaryparallelnotalreadyallpassed. Elaineeyewitnessclaimnextchapterincludeswindow/sword,deniesownrolefalseaccordingearlierplan. GueneversecrecywarningElaineexpelled;Arthur100+escortElaineforest;Borsreport/Briurgessearch→Borsrebukequeen,EctorLionel3lament. Queenswoondeadswoonrevives,treasure3searchersquarteryearnoLau;Melionmessagecourt→5named+18=23newsearchers,splitgroups. MotherwidowPellinorequeen2livingAglavalePercivale4sons2deadsecondunnamedNOTautomaticallyDornar. MotherfaintsrevivesXI11sendscourier→sonsreturnhim→GoodewinmurdersinnocentsquireforGawdelinrevenge. Churchyardplannedburialnotdone→brotherscastle;AglavaleadmitsGawdelinkilljustificationclaim,Goodewinbeheaded,Percivaleallresistersslayuncountedothersfearnotallresidents; courierburiedprioryactual. CardicanmidnightPercivalewithAglavalesquireLIVINGdistinctdeadmothercourier. Persidescoerciveparamourrefusalchainpillar;chaincutminorwoundnotdeath,guardianbridgevesselpreventsdrowning,horsealivecapturedPersides,servantsreleasednotcastleburned. Owncastlehospitality;PersidesreportArthurAglavaleKayMordredabsentPercivalevowsearchnotreturnbeforeLau. Percivale/Ectorunknownduelhalfday>=15woundseach,nocertaindeathsdespitedyingclaims,priestrequestnotfetchedPercivaletooweak. PassingGrailmaidenunidentifiedactuallyhealsbothliving;notautomaticElaine/Corbinbearer. Bodilyhealcompleteequipstilldamagedmanualrepair,mountslive;twoalliessearchLauunfound. Fullgate1297passedXI6;focused17passedXI14. Continue XV.1.

Book XII1–14 final complete new final-book-12-review imported. Wandering2yrsummaryreiteratesXI notautomaticextra2. Bliantpavilionborrowedswordbreak3hostfallnonfatalswoon,dwarfneckalmostnotdead,Lonazeprecognitiontentative. CastleBlankcareboundnourishphysicalrestorationnotmind;1.5yr+later0.5yrintervals; Laubreakchainsactualhandinjuries,BertelotBreusebrotherhandamputatedactualaliveescape. Huntersmount/spearswordtaken,boarkillshorseactualthenLauthighdeepwound,boarbeheaded,hermitattackattemptnonfatal,swordthrownnotrecovered;cartbothboarbodyandLau→woundhealbutnutritiondecline. CorbinyoungmenabuseLaufracturessomearmslegsnodeathcount; knightsprovidelittlehousefood. CastorPellesnephewknightedCandlemasrobelaugift. Elainegardenrecognition→privatePelles→Brisentransportsleep1h4menladies→Grailmentalrecoverybutfortnightimmobilesoreness; secrecy3trueidentitynotallwitnesscondition. ExplicitmaugreheadnonconsentretrospectElaineconfirms. CastleBliantJoyousIslealiasdistinctCastleBlank,ironislandwaterboatnobridge;10knights20ladieshousehold,MalFetaliasCastorsecrecy;blacksilvershieldcrownedqueenimage. 500challengers3daysNONEdead, feast; PercivalealonecrossEctorwaitbank,2hduelnewwounds→name→Laureveals→summonsEctorboatimplicitarrival,3reunionElaineexplains. BorsLionelparallel2yrsearchBrandegorechildHelinBlank15yr (earlierElaineBrangorisaliasissue),kingcallednephewwhenparentagegrandsonconflict;actualRTknighting. Laureturn3 withPellesElainefarewellGalahad15explicitchronologycompressed2yrtensionnoinventyears. 5dayCamelotWinchestersourcelabel,publicaccountbreakssecrecy,ArthurfalseElainecausetheorykintrueGueneverknowledge,Gueneverweepsalive. Tristramabsence2yrparallelreputation,IsoudGueneverlettersearchinfo,refusesfeastgoaloneTuesdayunarmoured4escortsreturn. PalbadlywoundsGalleronunnamedthenidentified,TristramspearbreaksixhelmblowsPalforbearsunarmoured. Vow1remainingbattlebeastconditionunaddressed,borrowsGalleronarmour/spearvoluntary,Galleronbackbruises;2hduelTristramwoundPalshoulderactual,sworddisarm→reciprocalforbearance→pardonconfessionbaptismACTUALsuffraganCarlislewithinmilenoassumecity. Tristram/GallerongodfathersCamelotwelcome,beastquestcontinuesdespiteearliervowcondition;XIIclosingGalahadseatquestdispersalprolepsisretoldXIII. Focused17passedXII14;fullgate1297lastXI6. Continue XV.1.

Book XIII1–8 final new final-book-13-review imported: evePentecostPellesgentlewomanmountedhall→Launcelotwithherforestvalleyunnamednunsabbey,abbesschambernotabbesspresent;BorsLionelbedwake12nunsbringGalahadownwishyespromise→primeACTUALknighting. Galahaddeclinesridewith3,cousinsreturnbeforedinner. GoldenRTseatlabels454afterPassionvsLauncbirthcalculationconflict; silksiegecover,Kayadventurecustom,riversquirefloatingredmarbleswordNOTArthurswordunlessexplicitBalinlinklater. Laudeclines,Gawcommandattemptfailsfuturewoundwarning,Percivalefellowshipattemptfails,printedmore(notno)othersdaredretain. Doorswindowsselfclose,whiteelderunknownnotMerlin/Joseph,redGalahadnoswordshieldempty scabbard. Unarmmantle,siegeinscriptionGalahadhautprincestillGrailsonNOTSurluseGalahalt,ACTUALsafeSeat;Pellesgrandfather/Petchereabsentmessage,elder20squiresleave. Gueneverhearsreportthenphysicallyjoinsriver/Galahadface. Sworddrawnscabbardcustodyactual,shieldstillfuture; BalinbladeBalanrecapPelleswoundedgrandfatherconflictsPellamBookII. NacienladymessageabsentsenderpasttenseGrailfedbeforelaterhallsceneanticipatorynoredundantmeal. LastwholefellowshiptournamentGalahadshieldrefusalacceptspear,exceptionsLauPercivaleNOTdefeatedorvictorswithoutencounter. Queenlineage8/9Christclaimnotverifiedgenealogy. Evensongsupperthunder7foldlighttemporarymute→veiledGrailinvisiblebearernofakenamedmaiden→food→departure speechreturns. Gawyear-day+conditionalreturnvowmostfollowArthurgriefnotdeath. NacienoldreligiousknightmessengerNOTNacienhimself,forbidsladiesquestsource-specific. QueenGalahadparentageguardedreply,Arthurbedhonorovernightnotsexual. MorningArthurappealnotundo vows,armwithouthelmshieldservice,150explicitquestersRT;GueneverprivateLaublessingaftergrief→mountstreetArthurweeps→Vagonoldlordcastlehospitality→individualdispersal. Focused17passXIII8;fullgate1297passedXII14. Continue XV.1.

Book XIII9–20 final complete: WhiteAbbey4daysGalahadshieldless, Bagdemagus/Uwaineunqualified; whitecrossshieldbehindaltarBagattemptnotbest→2milewhiteknightshoulderwoundrightseverealive→squirecaptureshielddeliveryaftertakingkingcareabbeyunqualified,longrecoveryhardlifeNOTdead. Galahadreceivesshield/Uwainecompaniondeclinedsquireaccepted→whiteguardianhistoricalJosephfather/sonSarrasEvelakeTollemeMondramesreportsnotcurrentcast. Josephbloodcrossorigin,Naciengravehistoricalvsactivemessagesnameconflict,predicted15dayknightingvs4rideintervaltimingretain. Whiteknightvanishesnotdeathunnamed. Squire=MeliasLileDenmarksonactualknightnextmorn,companionexception;1weeknoadventureforkleftchosen. Tombfiendapparitiondistinctarmouredcorpseunknown,bearerangelsreportedperceptionnoidentifiedangels,Galahadbodyremovalordernewburialunshown. Meliascrownunauthorizedtakingreclaimedopponent,leftsidepiercingnear-deadbutalive; Galspearfirstshoulderwoundopponentnodeath,secondleftarmamputatedfleealive; ownhorsetwo riderscarryMeliasfragmentinside→sacramentministerimplied→Meliaspullfragment+swoon→oldmonkhealer7weekpromise3dayimprovementnotfullcure. Monkmetaphor2sinsnoteraseactualinjuries. Abblasoureunknownplacecastle,massmissed→desolatemountainchapelvoiceunseen→CastleMaidensSevernvalleymoat2gates. Galdefeats7brothersalivefleebothgates,keyreligiouselder,peoplewelcomewomanivorygoldhornsummonvassals. Priestpast7yrDukeLianour+eldestsonmurder,elderdaughtercoerceddies3nightsafterthenyoungerkeptalive. Homagerestoredyoungerduke/kingdaughtertitleconflict. Nextmorning7deathreportseparateactualXIII16 GawGarethUwaineAvoutresactiveCONFLICTearlierdeathnotautoUriensson; all7actualkilled3questers,assignfirst3oneeach4restunknown. GawabbeysMeliasstillillmonkrebuke,Garethjoins,pactthreeconditional→routepart,hermithostGawrebukeallegory7sins,penancerefused,noabsolution;laterAglavaleGriflet3buttexttwo4daycountretain. GalnewdisguisebeatsLauncelot/Percivalenonfatalswordcoifswerve;female recluseknows→recognitionpursuitloses→Percivaleaudience/Laualonecrossbrokenchapel6candlesunenterable. Lauunsaddleunbridlefreepasturehelm/swordoffshieldbed. Halfwakingsicklitter2whitepalfreysGrailhealsactual,unseenbearer,tablesilver/candlestick6; samecuredknight+squiretakeLauhelm/sword/betterhorseactualcustodyloss,KingPescheourpriorGrailhostaliaspending. Lauwakesuncertaindreamphysicalmissingconfirms;voiceunseensymbolicstonewoodfignotliteralbody;onfootconfessionhermitmassname→14yrsecretqueenloveconfession,motivesmostworldly,vowavoidqueenqualified→penanceactualabsolutionbuthorsegearPROMISEDtomorrowevennotdelivered. Focused17passedXIII20;fullgate1297passedXII14. Continue XV.1.

Book XIV1–10 final complete new final-book-14-review imported. ReturnsPercivalerecluseauntthreadbeforeLaulaterconfession,narratorversusPercivaleauntrecognitiontimed;formerWasteLandsqueenchoosespoverty,motherdeathreportedAFTERearlierrevivalcouriersendnotearlierswoon. AuntnevervisitedmotherclaimconflictspriorAglavalevisit. Merlin3whitebullsprophecyembeddednotanimals,hostilityGal→friendintent;GoothecousinguidanceCarbonekmaimedkingidentitypending. Fortifiedmonasteryironpewbedcovered→crownedwoundedEvelakeold300legend,communioncrownaltar,brotherreportJosephSarrasblinding/promisefuturekisshealingNOTPercivalehealingnow. 20menbierunnameddeadknightattackArthuraffiliation,killPercivalehorseactual;Galrescuesnoexplicitdeaths,pursuesoutofsight. Yeomanhackney+ledblacksteedrefusesloanlordfear,Percivalehonourrefusesforce;newriderthiefreportthenloanhackneyPercivale→thiefkillsitactual2ndhorse,escapesblacksteed. Percivalehelm/swordcastasideunshownrecoverythenreappearactualsourcecustodygap. MidnightwomanpromiseobediencefiendblackhorseNOTrealstolensteed;ride4daydistance<1h→crosssignfiendthrowsplungeapparentfire,noordinaryhorsecorpse. Seaboundmountainactualisolation;serpentcubadultlion3animals,serpentdeadlywoundconfirmedslainXIV7,adultfriendcubcarriedawayadultreturnsnight. Dreamyounglionladynewlaw/oldserpentladyoldlawtheologicalallegorynotgeneralrealworldjudgment. Whitesamiteshippriestlikeunnamedvisitorcomfortdreaminterpretation,vanishshipafterPercashorelionstays. Blacksilkshipwomanclaimdisinheritanceunverifiedspiritualrebellion,GalahadMortaisehorsedrowningreportFALSE/unverifiednotactualGalhorsekill. Hunger3days,wineintoxication,feignedrefusalmanipulationnotgeneralconsentrule;2squiresbedapparentattendants,femalehelperpavilion;near-sexinterruptedcrosssignpaviliondissolves,virginityexplicitpreserved. Blackwoman=masterfiend=olddreamfigureexplained,noautomaticlinkmidnighthorsewoman. Percivalethighselfwoundactualnorecommendation,shirtbindingnotcure,swoonrevivesweak;whitevisitorreturnsOrientcounselvanishes,shipdepartactualwounduncured,lionnotaboardwithoutsource. Focused17passedXIV10. Continue XV.1.

Book XV final review complete through chapter 6: 390/503 chapters and 4,073 scenes. Replacement equipment is supplied in XV.1; the dead religious man is actually buried and his removed hair garment passes to Launcelot. The ancestral kings are vision figures, not current physical visitors. Launcelot recovers his original horse in XV.3, but recovery of the stolen helm and sword is not explicit. The tied replacement mount’s ownership wording remains uncertain. The tournament is explicitly real earthly combat despite allegorical interpretation; defeat and nominal captivity do not supply a dungeon or invented escape. The recluse reports an unseen Grail appearance to the white party. At the final river encounter the black rider strikes the horse down without explicit death or subsequent remount. Focused 17 tests pass; ten audit artifacts regenerate byte-identically. Continue XVI.1.

Book XVI complete: 407/503 chapters, 4,226 scenes; continue XVII.1. Gawain’s Whitsuntide–Michaelmas thread is parallel, not a global chronology reset. Uwaine les Avoutres explicitly claims Uriens parentage, conflicting with earlier name/death roles; preserve for canonical reconciliation. Breast wound precedes actual death after spear removal, then actual named burial. Nacien’s mountain house is approached on foot from tethered mounts. Gawain refuses further counsel; do not invent absolution. Bors actually confesses, accepts scarlet coat and bread/water, keeps the diet at the tower, restores the younger lady’s land and refuses wealth. Pridam survives surrender; both champions’ wounds remain uncured. The actual great bird dies and revives its brood; later birds and flowers are dreams. Bors chooses rescue of a maiden from attempted rape over pursuing Lionel’s torturers; abductor is her cousin, wounded unconscious but not killed, his mount passes to her. Twelve searchers receive her. False religious guide is a fiend apparition; apparent Lionel corpse, burial chapel and coercive hostess/court are deceptive, with no actual Lionel death or thirteen women killed. Abbot corrects the report; later Lionel is found alive, escape unshown. Lionel tramples Bors unconscious, actually kills the intervening priest and Colgrevance; Bors learns priest death only after reviving. Unburied bodies remain through the confrontation. Fiery cloud burns both shields, both brothers swoon and revive; forgiveness follows, not resurrection or explicit absolution for murders. Bors leaves horse ashore when boarding white-samite ship unless later source supplies transport; Percivale recognizes him only after helm removal. Percivale thigh wound and Bors shield replacement remain open. Focused 17 passed; ten artifacts regenerate byte-identically. Full gate passed 1,297 tests at the XV checkpoint.

Book XVII complete: 430/503 chapters, 4,474 scenes; next XVIII.1. Galahad wounds Gawain through helm/coif and catastrophically cuts horse shoulder (no separately narrated horse death); leech predicts survival/month recovery, Ector remains. Sir Ulfin hosts Galahad; unnamed guide later reveals herself as Percivale’s sister. Retain scan-backed fair child and rich gift wording unresolved, not silently shield or a named child. Both horses explicitly left ashore with tack aboard. Four board special Faith ship in explicit order, despite prior came-thither anticipation. Historical Labor/Hurlame dolorous stroke, ancient Nacien/Mordrains sword break/repair, Pelles both-thigh spear wound and Solomon provenance are embedded reports, not present passengers or new wounds. Galahad actually receives David sword with strange girdles made of guide’s hair; Balin sword disposition unstated. Return first ship→Carteloise, three captured mounts (sister’s later riding mount acquisition unshown). Hall massacre actual; Galahad objects to personal vengeance before accepting priest defense. Hernox brothers raped unwilling sister then murdered her, imprisoned father, cousin rescue vs current prison-release compression retained. Earl dies in Galahad arms, actual burial. White hart/four lions manifestations transform into man/evangelist forms and pass intact glass; three men explicitly see, sister present without explicit shared vision, priest asks report. Blood castle ten-or-twelve→ten actual first deaths, sixty second force partial deaths. Sister offers after warning under coercive custom; fatal bleeding, swoon then farewell, communion actual death; healed lady later included in castle residents found dead after storm. Body/letter right hand black-silk barge sea, sixty prior maidens’ tombs include twelve daughters, sister not buried there. Bors leaves rescue result unshown; Gal/Percy separate. Launcelot Mortoise thread resumes, finds sister barge letter, solitary month+ then Gal joins horse left ashore, shared half-year, final father/son separation white gift horse, Lau further month+. Carbonek postern two actual lions, dwarf disarms sword then sword picked up, inner door, Grail manifestation, forbidden entry benevolent motive→fiery incapacity not death, unknown hands carry out, household pulse confirms life, four days interim then total24days wakes25, wholebody explicit. Hair worn nearly year linen layered scarlet, identity recognized only dressed. Elaine daughter death reported by Pelles, cause/date unshown. Ector refused hall via window, name reveal then departs, Lau learns missed meeting afterward. Bagdemagus tomb names Gawain killer, current death learned inscription not invented duel; Goreabbey later Gal visits. Mordrains restored sight then actual death/burial; boilingwell cooled; Simeon body reburied highaltar after purgatorial voice354years. Carbonek Pelles and crowned maimed patient simultaneously present, keep separate roles despite prior identification contradiction. Eliazar son and niece stay initial six, nine foreign questers=3Gaul3Ireland3Denmark; four women carry patient thenleave. Joseph-broken-sword repaired byGal→giftBors, distinctDavid sword. Pelles+Eliazar explicitly depart, niece notdismissed; patient and12questers remain service. First-bishop Joseph longdead apparition, father/son naming pending; angel chair/object groups possible overlap not fixed8. Christ manifestation communion/commands; actual patient healed next, enters white monks NOTdies. Claudine Claudas son overlaps nine, conditional fathergreetings. Three ride3days shiptableGrail appear unreportedtransport; specialship vs firstship hullidentity remains uncertain, sisterbarge separate Sarras. Gal deathwish religiouspromise no physicalselfharm; Sarras oldtablehelper healed, sister royal burial, Estorause actual imprison1year then forgivenessdeath. Gal coercedkingship threat notambition, shrinegoldjewels, yearreign anniversaryJosephappearance, farewellBorsmessage, Gal actualdeath angelsSOULnotbody; handtakesGrailSPEARheaven nottable/chest. Perc hermit1year2monthsactualdeath buriedbesidesisterGal, Bors secularclothesreturnsLogrisalive correctsfalsecourtbelief, clerks chroniclebooksSalisbury notcourtteleport. Bors actualmessage/Launc cousinpledge. Focused17passed; ten artifacts byte-identical; fullgate1297 passed through XVI.

Book XVIII.1–8: final review 438/503 chapters, 4,548 scenes; next XVIII.9. Post-Grail renewed queen love is explicit relapse; service to other women does not prove affairs. Queen banishment her command notArthur; Launc kin counsel Ector/Lionel present but later onlyBors actualdestination knowledge, retain sourcecompression. BrasiasWindsorrefuge actualarrival confirmedXVIII5. Londonprivate24knightdinner explicitroster, Galihud/Galihodin distinct, all23livingafterPatriseactualpoisondeath. PinelreaderknowintentGawrevengeLamorak, otherguestsfalsequeen suspicion, Pinelnotgenuinelyignorantdespiteallwording. ArthurarrivesafterqueenNONFATALswoon, revivalunshownlaterspeaks. Bodyremainsdinnerthroughinquiry; actualWestminsterburialXVIII8. FifteendaycombatWestminsterconditionalfirestakeQUEENnotburned, kingjudgecannotchampion. Borsconditionalbetterknightpromise, secretBrasiasvisitLauncplandelaysMador; courtmixedresponse. Atfieldqueenconstablecustody, Madoroath, Borsdelaynoactualduel, LauncwhitehorsestrangearmsBorsalreadyknowsbutliesIknow not. PublichelmrevealONLYafterwin. MadorunhorsedalivehorseNODEATH, swordhourduelLauncTHIGHwoundnewactual, MadorsecondfallmercyALIVE, permanentreleasequeen/tombnoCONSENTblame. Madorremovedtenttreatment, queenfreedkingkiss, Launchelmdrinkrevealsall. Knightinglostswordqueenretrievalembeddedhistory. LauncactualHEALEDend7 conflictslaterclaimednotwhole8, preserveclaimnotautomaticnewwound. NimueactualweddedPelleasnotPelles, exposesPinel→fleescountryunpunishedunshown; tombrecordsfalsechargeandvindicationconsistentnoCONSENTclaim. MadorlongreconciliationLauncmediates. AssumptionWinchesterproclamationCamelotalias, kingsarrivalsGalahadHautPrinceLIVINGSurluseroleNOTdeadGrailGal. Queenclaimsillnessdeclines, Launcwoundclaimstays→ArthurtravelsAstolatGuildfordsourcealiascastle, queencallsLauncwarnjointabsencepublicsuspicion. Focused17pass, tenartifactsbyteidentical, fullgate1297passedXVII23.


Book XVIII final review is complete: 455/503 chapters and 4,711 scenes. Continue XIX.1. The remaining final-cast chapters are XIX (13), XX (22), XXI (13). This is still a partial editorial audit, not a world artifact or release.

XVIII.9–14: Bernard is the single host described as old baron and hermit. Tirre’s shield is loaned to Launcelot, his own shield left with Elaine, and her scarlet pearl sleeve accepted for disguise, not reciprocal love. Arthur recognizes him from the Astolat garden and withholds the name; Gawain later confirms it from the stored shield and tells Elaine and the court. Lavaine’s name knowledge is limited until Baudwin’s bedside recognition. The tournament’s opening royal sentence has confused agency, and its eleven names are called fifteen; preserve both issues. Bors gives Launcelot a new side wound with a retained spear fragment; Lavaine seizes the Scots king’s horse to remount him. The prior white mount falls but is not explicitly killed. Kinsmen fall and are spared; totals are not distinct deaths. Fragment removal causes nonfatal swoon. Baudwin of Brittany is a different hermit from Brasias and Bernard; his two servants carry the patient in, bleeding is stopped, wine restores awareness, but the deep wound remains.

XVIII.15–20: Elaine finds Lavaine, nurses Launcelot and repeatedly swoons alive. Bors finds the patient through Lavaine’s Winchester watchers; his forehead wound is an identifying mark without a narrated origin. Bors apologizes, Launcelot acknowledges the concealment, and unreturned love is explicit. Strength after a few days does not mean a closed wound: after a further month, a mounted test reopens it, with carers sent to gather herbs. Elaine returns first, then Baudwin; actual revival and bleeding control follow. Bors attends All Hallowmass and shares prize with Gawain; Gareth and Palamides leave early, joint adventure only inferred. All Hallowmass side counts have an ambiguous three-kings antecedent. Launcelot later returns whole and sound. Elaine’s marriage and paramour requests are refused; conditional thousand-pound annuity is offered and rejected, not paid. Lavaine chooses to follow; Bernard and Lavaine confirm no sexual contact or romantic promise. Elaine declines ten days, confesses, dictates via Tirre, gives future barge instructions, then actually dies. Her confessor is distinct from biological father. Thames barge has one real boatman, unlike the supernatural oarless barge. Three inspection knights named but four reported. Royal letter reading precedes Launcelot summons; Lavaine explicitly present as witness. Launcelot’s rejection of constrained love is retained. Westminster burial and mass-penny occur next day, boatman returns without body, queen requests forgiveness.

XVIII.21–25: Christmas diamonds are prizes, not all proven gifts to Lavaine; Pentecost Round Table admission remains expected. Candlemas coalition is explicitly four kings and Surluse duke. Queen promises gold sleeve and orders kin warned. Brasias Windsor refuge is current host, not Baudwin. Huntress and exclusively female hunters/dogs pursue living barren hind; missed shot gives new buttock arrow wound. Shaft removed leaves head, Brasias extracts it; Lavaine does not know shooter. Attendance despite saddle pain does not establish cure. Gold sleeve actually worn at entry and Bors identifies both disguised riders. Gareth borrows green maiden-image shield from wounded Welsh knight; Launcelot does not recognize him until unarming. Royal attack count is inconsistent: eight companions summoned as nine, then eleven named victims in actual action. Nonfatal falls and remounts preserved. Tristram and Lamorak are said dead, yet Lamorak immediately listed active: separate unresolved roster role prevents resurrection. Kin fight on right, not absent. Arthur hackney after unarming; final herald totals 50/35/24 refine prior counts, not additional kills. Huntress wound disclosed to king/queen; Gareth aid praised. Borrowed green shield return and several old weapon dispositions remain unreported. Chapter25 seasonal love reflection is commentary; queen’s good end is future.

Focused 17 tests pass. Ten audit artifacts regenerate byte-identically and git diff --check passes. Last full gate passed 1,297 tests through XVII; XVIII full gate is being run.


Book XIX final review complete: 468/503 chapters and 4,827 scenes. Continue XX.1. Remaining final-cast chapters: XX (22), XXI (13). No final world, art release or published artifact exists.

Maying: ten explicit knights, including Agravaine, go unarmoured in green with queen and support retinue. Planned captor force is 20 men-at-arms +100 archers, but arrival says160; preserve discrepancy. Six defenders fall with grave wounds, four continue, all ten alive; forty attackers killed collectively. Queen’s conditional surrender is coercive, not love or sexual consent. Chamber child takes ring, escapes pursuit and delivers it to Launcelot, then is sent to summon Lavaine. Captor is Bagdemagus’s son Meliagrance/Meliagaunce, not a new person from spelling alone. Thirty archers ordered to kill mount but avoid rider. Queen keeps ten and ladies nearby; later rooms are adjacent.

Rescue: Launcelot swims horse across Thames at Westminster Bridge to Lambeth rather than simply riding the bridge. Horse is arrow-hit but still follows cart alive with mortal wounds; Lavaine later confirms death, not at first volley. Launcelot actually kills first carter and porter; second carter drives under threat. Queen recognizes shield at window. Captor submits to queen; next-day release promised; Launcelot accepts her peace, she explicitly disclaims favour/love for captor. Ten still wounded, receive salves and beds. Night meeting mutually affirmed; ladder and bars route, Launcelot hand cut (no side assigned), actual sex, blood on bed, dawn exit/window reassembled. Lavaine treats/conceals hand with glove. Captor falsely identifies one of ten as lover to hide abduction; Launcelot’s denial is specifically none of the ten, not all adultery. Eight-day sealed glove challenge entrusted to ten.

Trap: captor tour rolling board drops Launcelot >10fathoms into straw cave, alive in pain. Lavaine’s horse hidden to stage sudden departure; no real Launcelot ride on it. Lavaine arranges litters and takes queen/ten/ladies to Westminster; court believes adventure, Arthur allows treachery possibility. Prison keeper feeds captive and demands sex, repeatedly refused. On trial day kiss bargain buys actual release, armour and new chosen white courser from twelve, not revived dead mount. Lavaine substitute armed but no duel before real arrival. Queen at threatened fire not burned; rescuer’s public account corrects fake departure. Meliagrance unhorsed then yields alive, queen signals death; reduced-armour renewed combat accepted, Launcelot head/left side exposed and left arm bound, right-hand sword kills him. Burial permitted with killer/cause record; no church named.

Urre: historical Spain Alphegus killed, seven wounds retained by enchantment of Alphegus’s mother, not Urre’s mother. Urre family search seven years retrospective, mother+sister Felelolie+page+two palfreys. Carlisle near Pentecost actual current court. Arthur addresses sister with your-son wording, preserve pronoun conflict. 110 present+40absent Round Table conflicts with earlier losses, not proof of resurrection. Literal attempted-healing roster manually entered. Constantine listed Carados-son then Cador-son may duplicate; Hebes named and unqualified may duplicate. Dinas/Sadok, Priamus christening and unclear three-brethren clauses require canonical reconciliation. Dead Uwaine/Colgrevance roster roles separate unresolved, not revived. Lamorak/Percivale genealogy retrospective, not entrants. Bellangere Beuse explicitly Alisander son links earlier revenge role. Embedded history confirms Mark glaive kills harping Tristram, Isoud dies on corpse, Andred/consenting supporters killed. Revenge syntax around Bellangere/Tristram/Mark compressed; do not invent posthumous Tristram duel. Launcelot absent for earlier tests, arrives and humbly resists then obeys; private prayer not automatically known verbatim to witnesses. Seven wounds heal 3head+3body+1left-hand, not just hope. Priest/clerk procession, Urre vigorous. Urre/Lavaine thirtyfalls each, actual Round Table admission, Lavaine/Felelolie marriage. Baronies recipients ambiguous plural, no invented named estates. Agravaine ongoing surveillance. Omitted cart-year >40 battles is narrator commentary and must not generate fake episodes or a forced chronology. Arthur’s death transition is future.

Focused17 passed. Ten artifacts byte-identical offline regeneration; git diff --check passed. Full gate passed1,297 through XVIII; XIX full gate now running.


Book XX complete: 490/503 chapters and 5,010 scenes. Continue XXI.1, the final thirteen chapters of this cast audit. Canonical identities, final world/state/map/art, release validation and UI remain unfinished.

XX.1–8: five brothers argue in Arthur’s chamber before Arthur actually enters. Gawain/Gareth/Gaheris refuse scheme, Agravaine/Mordred proceed after the three leave. Arthur has suspicions but demands capture with deed, authorizes hunting absence and fourteen-man trap (two+12 named); later Colgrevance is an unresolved conflicting role after earlier death. Launcelot ignores Bors, enters mantle with own sword and no armour. Narrator declines to specify bed/other activity; do not invent witnessed sex. Mantle-wrapped arm, partial left-hand door opening admits Colgrevance alone, actual death, armour taken with queen/ladies’ help. Remaining breakout kills Agravaine and eleven remaining followers; twelve-fellows formula includes earlier corpse, and later explicit thirteen total confirms14minusMordred. Mordred wounded escapes, no side specified. Queen declines immediate flight; mutual rings exchanged, prior ring identity unresolved. Bors/supporters armed from dreams, not participants in breakout. Named ally count conflicts with stated22; Clegis of Sadok compressed, later grants separate two men. Eighty regional supporters join for dead Lamorak/Tristram. Rescue plan conditional, Joyous Gard refuge proposed. Mordred reports sole survival, Arthur condemns queen; Gawain asks delay and refuses revenge for warned Agravaine/sons. Three sons originally in roster despite Arthur later naming two. Gareth/Gaheris reluctantly escort unarmoured; Gawain stays chamber. Confessor living, queen stripped notburned. Spy actual signal→rescue. Seventeen named victims plus Gareth/Gaheris actual dead, not tournamentfalls. BellianceOrgulous distinct Beuse, KayStranger notseneschal, Segwaridesunqualified identitypending, Gauter/Gillimer/Reynold siblingtrio notextra3. Launcelot explicitly does not recognize unarmed brothers. Queen clothed, rides behindhim, actual JoyousGardrefuge.

XX.9–14: Arthur swoons alive; forty two-day losses vs nearly24rescue report kept distinct approximate claims, no invented corpses. Concealment order fails; Gawain hears rescuefirstapproves thenbrotherdeath disbelievesthenrevengevow. Burial alreadydone byArthur report, no location. SiegeJoyousGard15weeksnosortie, town/castledistinct. Harvestwallparley physicallyseparated; speechesdenyingtreason/fidelity partisan, not erasureaffair. Gawain admitsLamorak killing butLauncdisputessolo fitspriorgroup. Arthur wantspeaceGawblocks. Palomides SirSafere’sbrother appositive, notadditionalSaferephysicalcouncil. Threegates3divisionsLionel/Lau/Bors, saveArthurGaworder. GawLionelbodypiercingnonfatal Ectorcarriesinside. ArthurtrieskillLauwhospares; Borsunhorsekingofferskill→Lauforbidsremountsactualkingtearswithdraw. Firstnightburials/treatmentcollective. NextdayBorsGawpierceeachotherbothsurvivehelp, Borsinsidecastle. LauurgedLavaineUrrePal, fightsbetterbutpermitwithdraw, actualunnumbereddeaths. ActualPopeRochesterbullsdistinctMarkforgeries. KingnowCarlisletravelunshown. Sealssafeconductandqueenno-past-chargeimmunity; bishopshuttles, Lauaccepts8dayreturn. Greenvelvethundredoliveknights,24women,12gentlemen/coursers, whitegoldLauQueen actualprocession andkneelingaudience; fulltrainnotassumedinsidechamber.

XX.15–18: publicfidelityargument claims are speech, knightrescueTarquincount64vsprior62. LaunoffersthousandsbarefootSandwichCarlislehouses every10mile conditionalneveracceptednotbuilt. Threebrothersdead meansAgr/Gah/GarMordalive. Gaw15daydepartureorderunderPope safeconduct protectsnow, futureduelpromised. Publicqueenhandover/kiss, sheSTAYSArthur. JoyousGardrenamedDolorousSAMEcastle. Hundredexilessettledebts shipCardiffBenwick, Bayonne/Beaune disputednoforcedmoderncoordinate. ContinentalFranceclaimlegend. ParliamentactualtitlesLionelFrance,BorsClaudaslands,EctorBenwickGuienne/princeyoungestbrother. Eightkin titles,7furtherincludingLavaineUrreNerovensPlenoriusSelisesMeliasBellangereBeuse, finalPalProvenceSafereLandok,ClegisAgenteSadokSurlatDinasSeneschalAnjouClarrusNormandy. Titles actual grants not bodily relocationalltoestates; unnamedgrantsnotinvented.

XX.19–22: Arthur60k expeditionCardiff, MordredSONexplicitregentEnglandqueenentrusted, notyetkingormarriage. Warlandsdevastationunnumbered. BenwickcouncildeadBagdemagusspeaks contradictoryroleNOTresurrected, Galihud7Welshbrothersasksortie. Maiden+palfreyanddwarfONFOOTenvoys, Lucanescort, kingpeaceinclinationGawrefusal. Dwarfreturnrouteunshown. Benwickladderassault→repelled, GawnewBors/Lionelwoundsalivecarriedinside. Halfyearnew siege distinct15weeks. Duel1horsesfallNODEATH; actualbloodstrokes; holy-man gifttriple3hoursundorne-noon, Arthurknows, Launinitiallyignorantinfersfiendwrongly thenconserves; headblowGawdownalive sparednotfelledknight. Pavilioncare, Arthurillgrief. ThreeweeksGawgo/ridebutoldwoundnotclosed; duel2 Gawhorsefalls, Laugetsdown, same3hourwait, headoldwoundreopenedactualswoonreviveswavesblade, sparedagain. Nearmonthfurthercarewellrecoveredreadyduelwithin3days, Englishnewsintervenesno3rdduel. Newscontentnextbooknotknownbefore. Arthurillnessresolutionunshown. Focused17passed; tenartifactsbyte-identical; diffcheckpassed. Fullgate1297passedthroughXIX; XX fullgate now running.

Book XXI closes the physical cast audit. Keep Arthur’s attributed body distinct from his last witnessed appearance alive; preserve the reported and visionary accounts separately. The final three chapters retain the seven travelling companions, nine knights at the later vigil, and competing accounts of the survivors’ departure. All ten source and audit artifacts regenerate byte-for-byte. Next: reconcile identities and endpoints before producing reader state.

Current continuation checkpoint. The complete manuscript and literal cast review are in the authoring artifacts. The current preview builds 5,129 scenes and 14,101 principal cast snapshots, with nine illustrated topographic maps. Sarras has six markers anchored to the waterfront, ascent, gate, royal palace, Grail palace and burial ground. Its prison still needs an interior layer. The relief is an editorial reconstruction. Continue with the Almesbury convent and its scene-specific locations, then check remaining endpoints, gateways and artwork against CHECKLIST.md. The live Chromium sweep on port 4217 reached scene 200 on the immutable eight-map fixture. Verify the finished package independently.

Chromium successfully checked the 14-map preview (SHA-256 5a98f8c096fbefb001a7e14612a26a6db851fcc5f78f329f67adfd36fcaab2e1), including Sarras prison entry and return and all six item illustrations. The current reproducible preview adds the Carlion fountain and the forest hermitage, bringing coverage to 16 maps and 709 scenes with markers. Both maps await browser verification. The separate eight-map playback sweep reached scene 1,050 of 5,129.

The staged 21-map fixture 2ffc85be24aa141b251e7b5d43b7bc62fa18d48120f1b71b58a9e6e8c068366a passed reading-mode relief, gateway and six item-art checks. See preview-browser-2ffc85be24aa.json. Arthur and Launcelot passed the portrait-byte check on fixture 494fdd7c620544925e22e338913b74c4a88082144dcaaa4482d1299de15fb19e. See preview-portraits-494fdd7c6205.json. The current preview also embeds Guenever. Its portrait check runs against fixture 7c5f206fba0523c63c254533b519107ac3cc3a2b750453c8138046751b8ebca0. Map, art, continuity, catalogue and playback release gates remain open.

The current preview matches the staged package verified in preview-art-d8b423bf610c.json. Its eight item illustrations and six portraits passed Chromium byte checks. Continue artwork with the churchyard sword, which is a separate item from Excalibur and the sword in the floating stone. The full local release gates remain open.

Westminster trial visual check. Scene morte-book-19-chapter-9-source on fixture bd7209cd1102620ca27e14899ade422886e76df0c1e223b2ab225097f0dcc024. The capture shows Arthur at the royal seat and a separate group at the stake. See westminster-trial-bd7209cd1102.png.

The staged 21-map preview completed Chromium playback across all 5,129 scenes in order. See preview-playback-57f13b3d641d.json for the exact fixture checksum and complete event sequence. The final edition still requires playback verification on its own packaged bytes.

Kathala verified the Ship to Cornwall cabin marker on fixture 7fd1337ec4ee at Book VIII, chapter 24, source cut 6. See preview-cornwall-ship.json and cornwall-ship-qa/morte-map-cornwall-ship.png. The subsequent Castle Maidens preliminary-joust mapping increases coverage to 1,015 scenes with markers and 988 with map pins across 25 illustrated layers. The added tournament placement awaits browser verification.

Castle Maidens approach and spectator placements passed Kathala visual checks. The subsequent field, Arthurian assembly, camp and council mappings bring the preview to 998 scenes with map pins. The herald encounter remains unmapped because the passage does not place it on the castle approach.

Current preview dfe21d1f3b5f has 27 illustrated layers, 1,058 scenes with location records, and 1,031 scenes with map pins. The Carlisle apartments gateway passed a round trip in Kathala. The doorway capture shows the queen and the group outside at separate markers. Astolat's garden and lodging passed the recognition-scene check, and the latest courtyard gate label fits at default zoom. See preview-carlisle-chambers.json, preview-carlisle-threshold.json, preview-astolat.json, and preview-astolat-chamber.json for the exact fixture tested in each case.

Kathala verified the embedded illustrations for Elaine's sleeve, Launcelot's shield, and Tirre's white shield individually. Full portrait coverage, remaining location mapping, and playback of the final Library package remain open.

The damsel's sword uses a court-era illustration in the rebuilt Library preview. The same item continues through Merlin's custody and Galahad's later recovery. Chromium sword-art and Lanceor Mountain verification was launched against this preview. Full playback of an older immutable preview has passed 2,600 of 5,129 scenes on session 34542.

The 8acf400b982c Library package has 32 illustrated map layers and 25 portraits. The London church and Joyous Gard to Lonazep road decoded in Kathala (preview-london-and-lonazep-road.json). A clean rebuild reproduced the PWK, cover and sorted catalogue byte for byte. The full repository gate is running on session 42127.

Kathala verified seven Gareth and La Cote Male Taile transitions, the Colombe name reveal and all 25 portraits on fixture 6a81a575763d (preview-name-transitions.json). The 1,316-test gate passed that build. The subsequent Baudwin relief package b1fb7dd851cc has 33 illustrated layers and 1,158 pinned scenes. No Baudwin endpoint remains in the coverage report, and Kathala decoded the relief in Book XVIII, chapter 12 (preview-baudwin.json). The catalogue and diff checks passed.

Fixture fe5083aca7ca has 35 illustrated layers, 1,180 pinned scenes and 4,419 pinned character snapshots. Kathala decoded the Castle of Meliagaunce at the reception scene (preview-meliagrance-reception.json). The all-layer browser check is running on session 17243. The next high-coverage unmapped group is the London private dinner and chamber in Book XVIII.

Fixture cf7e2b382e46 includes 38 illustrated layers, 1,249 pinned scenes and 4,894 pinned character snapshots. Coverage reports 1,353 unmapped endpoint keys, 828 character records without portraits, 179 location markers without separate art and zero currently modeled items without illustrations. The coverage count includes unnamed character roles. The full repository gate passed all 1,316 tests. Kathala decoded the white hart relief at the prisoners lodging scene (preview-white-hart-lodging.json). Playback of the older fixture reached 3,450 of 5,129 scenes on session 34542.

Fixture 98d53f7f2e49 has 41 illustrated layers, 1,317 scenes with pins and 5,067 character snapshots with pins. Kathala decoded the apple-tree map in Book VI, chapter 1 (preview-apple-tree-plain.json). The next unmapped groups by scene count include the three protectors road, Hermance coast and Lamorak well.

Fixture 5aef34ae2a21 contains 49 illustrated layers, 1,415 pinned scenes and 5,331 pinned character snapshots. Kathala decoded the hill hermitage in Book XIII, chapter 19 (preview-confession-hermitage.json). The next unmapped groups by coverage include Melias at the abbey and Palamides at the reflection well.

Fixture 18b265c3dec5 contains 59 illustrated layers and 29 portraits. Kathala confirmed the Pellam and La Beale Regard ruins are hidden before the relevant scene and visible afterward (preview-castle-disclosure.json). Next unmapped groups include the priory pavilions, Percivale and Ector forest duel, Pluere field, and Tor and Abelleus road.

Fixture 07c2dd839eaf embeds 61 illustrated layers. The forest encounter decoded in Kathala at Book XI, chapter 13 (preview-forest-encounter.json).

Fixture d9b9e6b3d3f1 embeds 66 illustrated layers. Kathala decoded Arthur's feast hall in Book V, chapter 1 at the Roman embassy arrival. See preview-roman-embassy-hall.json. Catalogue and diff checks passed for this build. Remaining work includes location and distinct artwork coverage, every-marker visual checks and final-fixture playback.

Fixture 7e8b1a8890f9 includes 67 illustrated layers. Book XII now distinguishes the weapons tree, pavilion clearing, and bed. The final cast audit and catalogue check passed after splitting the tree endpoint. Kathala decoded the revised meadow at Book XII, chapter 1, source cut 2 (preview-bliant-meadow.json). Next map: the forest well where Palamides encounters Epinegris.

Fixture e024fd109a30 embeds 68 illustrated layers. Kathala decoded the forest well at Book X, chapter 82, source cut 2 (preview-epinegris-well.json). Next map: the three pavilions on the bridge and the road where the brothers overtake Launcelot, Book VI, chapter 12.

Fixture 8d5ef0701354 embeds 69 illustrated layers. Kathala decoded the three pavilions at Book VI, chapter 12 (preview-three-pavilions.json). Source review links four scenes to the bridge and ten to the road. Next map: the fountain where Lamorak rests in Book X, chapters 18 and 19.

Fixture 39cbe4119d36 embeds 70 illustrated layers. Kathala decoded the fountain at Book X, chapter 18, source cut 11 (preview-lamorak-fountain.json). Next map: Marhaus's shield tree, turret and nearby field in Book IV.

Fixture 634b4825eb84 embeds 71 illustrated layers. Kathala decoded the shield tree and turret at Book IV, chapter 16, source cut 11 (preview-marhaus-turret.json). Next relief: the Isle of Servage tournament field.

Fixture 27e085222ecd embeds 72 illustrated layers. Kathala decoded the Servage tournament field at Book VIII, chapter 39, source cut 2 (preview-servage-tournament.json). Next relief: the stone cross in the Forest of Adventures clearing in Book IV.

Fixture c2699b0906eb embeds 73 illustrated layers. Kathala decoded the Forest of Adventures cross at Book IV, chapter 19, source cut 5 (preview-arroy-clearing-cross.json). Next relief: the moving vessel in Book XVII, with neutral deck and berth labels.

Fixture c64617bcab17 embeds 74 illustrated layers. Kathala decoded the Book XVII barge at chapter 13, source cut 3 (preview-book-seventeen-barge.json). Next relief: Persant's indigo pavilion and meadow outside the city in Book VII.

Fixture 953617d74d93 embeds 75 illustrated layers. Kathala decoded the Pavilion of Inde and the meadow at Book VII, chapter 11, source cut 2 (preview-persant-meadow.json). Next relief: the unnamed road where Tristram and Palamides meet in Book XII.

Fixture 7329925611ba embeds 76 illustrated layers. Kathala decoded the Book XII road at chapter 12, source cut 2 (preview-book-twelve-road.json). Next relief: the Westminster Candlemas tournament field and judges' scaffolds.

Fixture b8c107de8ee4 embeds 77 illustrated layers and regenerated byte for byte. Kathala decoded the Westminster Candlemas field at Book XVIII, chapter 22, source cut 6 (preview-westminster-candlemas.json). Catalogue and diff checks passed.

Fixture 32678d35ba93 embeds 78 illustrated layers. Kathala decoded the Pentecost court at Book VI, chapter 18 (preview-book-six-pentecost.json). The preceding 77-layer fixture passed all 1,316 repository tests. Next relief: the Northgalis tournament field in Book VI.

Fixture 35c22bc2370e embeds 79 illustrated layers. Kathala decoded Northgalis at Book VI, chapter 6, source cut 12 (preview-northgalis-tournament.json). Next relief: Belleus's pavilion and horse tether.

Fixture 269ea38f262f embeds 80 illustrated layers. Kathala decoded Belleus's red pavilion at Book VI, chapter 4, source cut 9 (preview-belleus-pavilion.json). Next relief: the castle chapel in Book XVII.

Fixture faeb970d1c99 embeds 81 illustrated layers. Kathala decoded the Book XVII castle chapel map at chapter 9, source cut 11 (preview-book-seventeen-chapel.json). Next relief: the walled abbey where Bors hears the bell and meets the abbot in Book XVI.

Fixture ee4f0e14e95a embeds 82 illustrated layers. Kathala decoded the walled abbey at Book XVI, chapter 12, source cut 8 (preview-bors-walled-abbey.json). Next relief: the Book XI manor chamber, with neutral labels for the bed and shuttered window.

Fixture 7fcaf1aa4bc9 embeds 83 illustrated layers. Kathala decoded the manor chamber at Book XI, chapter 2, source cut 10 (preview-book-eleven-manor.json). Coverage report counts 1,238 unmapped endpoints and 824 character records without portraits, including unnamed roles. Next relief: the leafy road by the hermitage in Book X.

Fixture 05ad42d2d7ce embeds 84 illustrated layers. Kathala decoded the hermitage and leafy road at Book X, chapter 83, source cut 4 (preview-book-ten-leafy-road.json). Next relief: Magouns in Book X, identified by the narrator as the later Arundel.

Fixture 55351709b7b4 embeds 85 illustrated layers. Kathala decoded Magouns at Book X, chapter 33, source cut 5 (preview-magouns.json). Next relief: the castle where Alisander meets Malgrin.

Fixture 3410e16b4f33 embeds 86 illustrated layers. Kathala decoded the Book X castle map at chapter 36, source cut 6 (preview-book-ten-neighbour-castle.json). Next relief: the Book III valley where Pellinore meets the two fighting knights.

Fixture 0468b14bf991 embeds 87 illustrated layers. Kathala decoded Pellinore's valley at Book III, chapter 12, source cut 9 (preview-pellinore-rescue-valley.json). Next relief: the black-silk ship by the rock in Book XIV.

Fixture e5e40acab223 embeds 88 illustrated map layers and 57 distinct portraits. The preceding 49-portrait fixture f9a0ea0cd46d passed the browser check against the embedded image bytes (preview-portraits-49.json). Full playback and portrait verification are running against the immutable 57-portrait fixture on session 17958. Map and art coverage remain open.

Fixture e5e40acab223 completed all 5,129 playback scenes and verified 57 portraits in Kathala. Current fixture fdd697e3c244 contains 86 portraits. Full final-fixture verification remains open.

Kathala verified all 95 embedded portraits in fixture fac4047c747d (preview-portraits-95.json). The local package now contains 104 portraits.

Fixture 9909795e32c7 contains 113 portraits and 88 illustrated maps. All 1,316 repository tests passed. The coverage report found 1,860 scenes with map pins and 740 character records without portraits, including unnamed roles.

Fixture 0b62989b0d01 contains 103 illustrated map layers and 122 portraits. Kathala decoded the gravel pavilion at Book XIV, chapter 9, source cut 2 (preview-book-fourteen-gravel-pavilion.json). Full coverage and final-package playback remain open.

Fixture 49622a363b4d contains 105 illustrated maps and 122 portraits. Kathala decoded Phelot's elm in Book VI and the mountain route in Book VII (preview-elm-rowse.json). The preview server was restarted after a connection-refused failure. Next relief: the south-marches duke's castle court in Book IV.

Current fixture d2d92707730e contains 108 illustrated maps and 122 portraits. The South Marches interior and its gateway passed Kathala checks (preview-south-marches-interior.json). Terrabil browser verification is running on session 42766. Full map coverage and final artifact release gates remain open.

Fixture 46aed2e3b006 contains 110 illustrated maps and 122 portraits. Kathala decoded the May meadows in Book XIX, chapter 1 (preview-westminster-maying.json). Next relief: the valley hermitage in Book XIII where Bagdemagus tries the white shield.

Fixture 9a263f7f340e contains 112 illustrated maps and 122 portraits. Kathala decoded the Book IV nuns' abbey at chapter 12, source cut 8 (preview-arthur-nuns-abbey.json). Next relief: Arthur's valley encampment in Champayne in Book V.

Fixture bab2af948214 contains 116 illustrated maps and 122 portraits. Dalan's road passed Kathala decoding (preview-dalan-pursuit-road.json). Red City now maps the seven approach scenes to the open ground depicted on the existing relief; the focused Book X chapter 62 source 7 check passed (preview-red-city-approach.json). Current coverage: 2,102 scenes with map pins, 7,476 mapped snapshots. Catalogue and diff checks pass. Remaining map coverage, cast/item/world enrichment, art and final-fixture playback remain open. Next review: Joyous Gard two-killers road, or another unmapped endpoint from preview-coverage.json.

Fixture fa8d40cde525 contains 117 relief maps, 352 markers and 122 portraits. Added the source-grounded valley well and mapped seven well scenes. Corrected the rescue-valley illustration to include the two source pavilions and mapped their two scenes; retained the distinct duel-ground marker. Joyous Gard's outlying road now maps its seven pursuit scenes (preview-joyous-gard-outlying-road.json). Kathala decoded both Pellinore maps, and screenshots in qa-pellinore-maps were opened and checked: the well marker sits on the masonry rim; pavilion and duel markers sit on their respective features (preview-pellinore-maps.json). Added verify-preview-build.mjs; byte-identical rebuild passed and PREVIEW_BUILD.json now records current counts/hash. Source reconstruction, catalogue and diff checks pass. The 1,316-test gate passed on the preceding 117-map fixture before the pavilion artwork correction. Current mapped-scene count: 2118. Full final-package gates remain open.

Fixture 001b3aa173b0 contains 119 relief maps, 358 markers, 124 distinct portraits and 41 relationships. Added the Book VI gated lodging with separate outside-road, lodging and upper-garret markers; retained its native 1602 x 981 image dimensions through an optional dimensions parameter in addRelief. The focused night-attack check passed, and its screenshot was opened and marker placement checked (preview-kay-lodging.json, fixture 635f282d2ddf). Added Kay's source-grounded gratitude/companionship relationship at Book VI chapter 11 source 17. Added Winchester's tournament relief with distinct wood and scaffold markers and a shared field marker for the successive melee encounters; its screenshot was opened and all three markers checked (preview-winchester-tournament.json). Added and inspected Igraine and Brisen portraits. All 123 portraits including Igraine passed original-byte browser checks in fixture 1a2e4d2d3e18 (preview-portraits-123.json); Brisen passed a targeted original-byte check in the current fixture (preview-brisen-portrait.json). The QA script now accepts optional --portrait=character-id filters without changing the default all-portrait check. Byte-identical rebuild, catalogue and diff checks pass on the current fixture. All 1,316 repository tests passed on fixture 9794fe6caa23 before the Brisen-only addition. Current map coverage: 2149 scenes, 7652 snapshots; 1171 endpoint keys remain unmapped. Cast, source/continuity, world enrichment, complete art/map coverage, final artifact gates and complete final-fixture playback remain open. Next source review can start with kynke-kenadonne-wedding-court or lady-of-rock-battle-plain from preview-coverage.json.

Fixture 117fcb546e17b contains 122 illustrated maps, 372 markers, 124 portraits and 45 relationships. Lady of the Rock and both Kynke Kenadonne layers passed browser and screenshot review. All eight gateways passed on fixture db83bcb3a149, which also passed all 1,316 repository tests. The three Book VII marriages passed before/at ceremony checks. The current fixture passed the before/at reveal check for Guenever and Launcelot's mutual affection at Book VI chapter 1 source 2, with empty physical cast and zero snapshots at that narration. Current fixture rebuild and catalogue checks passed. Remaining work is tracked in CHECKLIST.md and preview-coverage.json.

Fixture 991990a22895 adds the Book XV wayside chapel relief across seven source scenes. Kathala decoded it at chapter 1 source 2. Byte-identical rebuild and catalogue checks passed. All 1,316 repository tests passed on the preceding fixture 117fcb546e17b.

Fixture c259af8740d0 contains 126 illustrated maps and 46 relationships. Since the Book XV wayside chapel checkpoint, Tintagil gained its siege approach and duel field markers, Book VI gained the four-fellows riding ground, and Book XV gained the recluse chapel. Added the Liones royal household relief and Meliodas and Elizabeth's marriage. Kathala decoded the Liones relief and verified the marriage before and at its introduction in preview-liones-royal-household.json. The current rebuild and catalogue checks passed. Next unmapped group: London All Hallows tournament field.

Fixture e9e875b19aa4 now contains 144 illustrated maps, 410 markers and 124 portraits. Individual reading-mode map checks for the additions after Liones are stored alongside the generator as preview JSON reports. The Tintagil garden report also records nine gateway round trips on its earlier fixture. The Belliance pursuit road passed at Book VIII chapter 41 source 7 on the current fixture. Byte-identical rebuild, catalogue and diff checks passed. See preview-coverage.json for the remaining location and art gaps. Final playback and the full release checklist remain open.

Fixture 2c2bba48df7f4 contains 169 illustrated relief maps, 454 markers and 124 portraits. Benwick now has a siege camp submap with the royal pavilion and its approach. Kathala decoded it at Book XX, chapter 19, source cut 9 and verified the parent gateway round trip on fixture 9729594bf37c (preview-benwick-siege-camp.json). The Joyous Isle crossing relief places the previously unplaced shore and landing and links across the channel to the existing castle relief. The rebuild is byte-identical and catalogue and diff checks pass. Coverage now has 2,496 scenes with map pins. The full release checklist remains open. Continue with another unmapped group from preview-coverage.json, such as the Adtherp castle approach.

Fixture ef44d2d8de87 contains 170 relief maps, 459 markers and 124 portraits. Kathala decoded the Joyous Isle crossing and verified all 13 gateways on the preceding 169-map fixture, which also passed all 1,316 repository tests (preview-joyous-isle.json). The current fixture adds Adtherp's castle gate, approach, field, walls and general refuge and passed its focused reading-mode check at Book VIII, chapter 30, source cut 8 (preview-adtherp-castle.json). The current byte-identical rebuild, catalogue and diff checks passed. The window and Book IX castle and wilderness endpoints remain unmapped.

Fixture da54f3aaa9af adds Adtherp's gate room, nearby woodland and the remaining reviewed Adtherp approach and Book IX encounter endpoints. The room and woodland decoded and all fifteen gateways passed on the preceding fixture ea15eed5f45a (preview-adtherp-chamber-wood.json). The reading QA now accepts cast snapshot locations for scenes that span map layers. The current fixture adds Tristram's illustrated harp and records its mention, use by Tristram, and alternating use with the lady. The harp art and the before/at disclosure of their teacher-pupil relationship passed in Kathala (preview-tristram-harp.json). Byte-identical rebuild, catalogue and diff checks pass. Current totals are 172 relief maps, 467 markers, 2,507 map-pinned scenes, 1,066 unmapped endpoints, 28 illustrated items and 47 relationships. Full coverage and final playback remain open. The Book VIII rescue at the forest well is distinct from the mourning well and currently shares a passage cut with arrival at the castle.

Fixture bf445cd3a507 contains 5,130 scenes and 175 illustrated maps. Book VIII chapter 30 now has consecutive source-preserving rescue and castle arrival scenes, each with both characters at the correct marker. The pinned Everyman source bytes reconstruct exactly; the chapter cut, working presence ledger and final cast audit all regenerate. The forest well and castle arrival decoded on fixture 53b6e0bf08c9 (preview-adtherp-forest-well.json); the separate wooded well from chapter 29 decoded on fixture 84c4b6c282cd (preview-isoud-woodland-well.json). The current fixture adds King Anguish's tournament relief, its postern, viewing ground and outlying track, and the royal castle gateway. The relief and all 17 gateways passed in Kathala (preview-anguish-tournament.json). Byte-identical rebuild, catalogue and diff checks and all 1,316 repository tests pass. Coverage is 2,519 map-pinned scenes and 1,061 unmapped endpoint keys. The Corbin garden well is absent from the existing overview and could take a dedicated submap. Full release coverage and final playback remain open.

Fixture 05e2a132128e contains 177 illustrated maps, 482 markers, 125 portraits and 48 relationships. Corbin now maps the town, castle road, garden well, path to the tower and tower chamber in the same map hierarchy. Arthur's chamber at Carlisle now covers the brothers' discussion and the accusation. The preceding fixture bb5dc747f5c1 passed all 20 gateway tests, including navigation from the Corbin overview through the garden to the tower chamber and back (preview-corbin-carlisle.json). The current fixture passed original-byte portrait verification for Castor and his kinship with Pelles is visible from the first source disclosure (preview-castor.json). Byte-identical rebuild, catalogue and diff checks pass. There are 2,534 scenes with map pins and 1,055 unmapped endpoint keys. Continue with Corbin's little house and Castor's scarlet gift, or the next high-impact source location. Full release and final playback remain open.

Fixture 0040d115aa17 contains 179 illustrated maps, 486 markers, 125 portraits, 29 illustrated items and 48 relationships. Corbin's little house and its gateway decoded on a87919654e78, and Kathala verified the scarlet robe art at the gift (preview-corbin-shelter-robe.json). The packaged inventory assigns the robe to Launcelot at the gift and garden scenes. The current package adds the stone tomb relief and the inscription lore timed to Launcelot reading the gold letters. Kathala verified the map, all 22 gateway round trips and both the new Corbin and existing Arthur tomb lore timing checks (preview-corbin-tomb.json). Exact source reconstruction, byte-identical rebuild, catalogue, diff and all 1,316 repository tests passed. Coverage is 2,539 map-pinned scenes and 1,053 unmapped endpoint keys. Full release and final playback remain open. Continue with another high-coverage location, such as Arthur's Humber forest camp.

Fixture f8988f198812 contains 182 illustrated maps, 501 markers, 126 portraits, 29 illustrated items and 48 relationships. The Humber camp map places the two pavilions, bank, barge and surrounding terrain. The Book XII woodland hermitage map places the tree, dwelling and road. Both decoded in Kathala and all 1,316 repository tests passed on fixture 537cdb8cd685 (preview-humber-boar-hermitage.json). The current fixture adds Windsor forest with Brasias's dwelling, spring and path, and his portrait. Kathala decoded the relief and verified the original portrait bytes (preview-brasias-windsor.json). The treatment scenes currently use the general dwelling marker and can move into a dedicated interior. Rebuild, catalogue and diff checks pass. Coverage is 2,575 map-pinned scenes and 1,037 unmapped endpoint keys.

Fixture 53a3b7d04f2e contains 186 illustrated maps, 511 markers, 127 portraits, 29 illustrated items and 50 relationships. Brasias's treatment room now has its own cutaway and gateway; the two Windsor scenes and the disclosure of the host-guest relationship passed on 0a257c7eac70 (preview-brasias-room.json). The marsh and meadow relief and tower interior distinguish the mounted approach, meadow, gate and the tree where Palamides speaks with Tristram. Both decoded, all 24 gateways passed, and the 1,316-test gate passed on 69d360f2c090 (preview-marsh-meadow-tower.json). The current package adds the Cameliard relief, Leodegrance's portrait, and the disclosure of Guenever's kinship while he is offstage. Kathala verified all three (preview-cameliard.json). The current build is byte-identical and catalogue and diff checks passed. Coverage is 2,588 map-pinned scenes and 1,029 unmapped endpoint keys; full final-package playback remains open.

Fixture 4f8bec98671e contains 188 illustrated maps and 524 markers. The Camelot overview now places the royal welcomes and public reports, Mark's judicial ground and the Grail departure streets. The Book X riverside relief follows the text's description of the meadow and the tomb there, while the Book II burial still uses its own mountain setting. The Book XI cutaway distinguishes the adjoining bedchambers, passage and thorn garden. Reading-mode checks for the judicial field and meadow passed on the preceding fixtures (preview-camelot-court-field.json and preview-camelot-peron.json). All 26 gateways and the adjoining chambers relief passed on the current fixture (preview-camelot-adjoining-chambers.json), along with exact source reconstruction, byte-identical rebuild, catalogue, diff and the 1,316-test gate. Coverage is 2,625 map-pinned scenes and 1,009 unmapped endpoints. Continue with Anguish's judicial hearings and the judges at the lists, or another high-coverage cluster. Final release verification remains open.

Fixture a6bf0a6df3fb contains 190 illustrated maps, 533 markers, 129 portraits and 52 relationships. Anguish's trial now places the hearing, lodging, judges and audience on the Camelot relief. Damas's castle relief distinguishes the great hall, private chamber and chapel, with a linked prison cutaway. Kathala decoded those maps and verified all 27 gateways and the championship reveal on fixture c973c476f2a0 (preview-damas-anguish-trial.json), which passed all 1,316 repository tests. The current fixture verifies Damas and Ontzlake's portrait bytes and reveals the prisoners' account of their dispute in Lore at the source scene (preview-damas-ontzlake-portraits.json). The relationship starts at that same scene in the package. The graph gates character records on first appearance, so the report is surfaced through Lore without manufacturing presence. Rebuild, catalogue and diff checks pass. Coverage stands at 2,643 map-pinned scenes and 1,001 unmapped endpoints. Full release and final playback remain open.

Fixture 1b2de74ebed9 contains 193 illustrated maps, 538 markers, 130 portraits, 29 illustrated items and 52 relationships. The Westminster campaign maps now connect the existing landing to the black barge, and the royal precinct to the river-facing window and the letter-reading chamber. Both maps and all 29 gateways passed in Kathala on 4843d8ea4b2e, with original item art checked at the boatman's return (preview-westminster-barge-chamber.json). The current fixture adds the unnamed Cornish feast hall and Eliot the harper's portrait, both verified in Kathala (preview-sessoin-feast.json). Byte-identical rebuild, catalogue, diff and all 1,316 repository tests passed. Coverage is 2,655 map-pinned scenes and 996 unmapped endpoint keys. Full release and final playback remain open.

Fixture 51a843eac932 contains 197 illustrated maps, 546 markers and 2,669 map-pinned scenes. The Book XVII opening now distinguishes the unnamed castle tournament, the field edge, the unnamed castle chamber where Gawaine is treated, and the hermitage near Carboneck. The three reliefs decoded in Kathala and all 1,316 repository tests passed on fixture 317a02a05f33 (preview-book-17-opening-maps.json). The current package also adds Collibe's valley castle, approach, crossing and shore. Kathala opened the relief at the meeting with the ship (preview-collibe-coast.json). The rebuild is byte-identical and catalogue and diff checks pass. There are 988 unmapped endpoint keys. Gawaine and Ector's ruined chapel and Gawaine's post-Maidens hermitage are distinct pending reliefs. Final release and playback remain open.

Fixture 5da4419a6d95 contains 200 illustrated maps, 553 markers, 2,692 map-pinned scenes and 981 unmapped endpoint keys. Added distinct reliefs for the Book XIII hermitage, the Book XVI ruined chapel, and Uwaine's abbey and burial ground. The existing Nacien relief now places the valley approach, the joust ground and the foot of the ascent. Kathala verified the new reliefs across preview-gawaine-quest-chapels.json and preview-nacien-valley-abbey.json. The current package pins the five dream scenes to the chapel, with no dream-scene cast snapshots, and reveals Nacien's identification of the three bulls at the matching text (preview-gawaine-chapel-dream.json). Current rebuild, catalogue, diff and all 1,316 repository tests pass. Full final-package playback and the remaining checklist requirements stay open.

Fixture 7b2e144abd23 contains 202 illustrated maps, 558 markers and 2,715 map-pinned scenes. The road to Lonazep now places the travelling company and both successive challenges; the tournament relief covers the royal side, three awards, pauses at the field edge and the track to the pavilions. The new reliefs cover Palamides's wayside well and Guenever's unnamed seaside lodging. All four touched maps decoded in Kathala (preview-lonazep-roads-well.json). Rebuild, catalogue, diff and all 1,316 repository tests passed. There are 966 unmapped endpoint keys. Lonazep's distinct lodgings and council scenes still need source review and map placement. Full release and final playback remain open.

Fixture ea820164475f contains 204 illustrated maps, 566 markers, 2,727 map-pinned scenes and 953 unmapped endpoint keys. Added separate cutaways for Arthur's lodging and Tristram's company, including the royal window and the two named knights' rooms. The floor plans and exact positions of unnamed lodgings are interpretive. The Lonazep overview now places the opposing council at the castle and Arthur's gathering, private audience, and recall route on distinct markers. Kathala opened both lodging maps and the castle council scene (preview-lonazep-lodgings.json). Exact reconstruction, byte-identical rebuild, catalogue, diff and all 1,316 repository tests passed. Full release and final playback remain open.

Fixture 35f2d5bdb2c7 contains 205 illustrated maps and 569 markers. Added a relief for the well where Palamides borrows the wounded knight's armour, distinct from the pavilions and the later wayside well. Placed five more reviewed endpoints on the Lonazep and Joyous Gard reliefs, including the way toward the castle and the royal ride into the woods. Kathala opened the new well and the forest approach (preview-lonazep-field-well.json). Byte-identical rebuild, catalogue, diff and all 1,316 repository tests passed. Coverage is 2,731 map-pinned scenes and 947 unmapped endpoints. Final release and playback remain open.

Fixture 59fd1b49323e contains 208 illustrated maps and 574 markers. The white abbey in Gore now places the church, high altar burial and cave in a linked pair of reliefs. Both reliefs and all 30 gateway round trips passed on fixture 6391dfbd0270 (preview-gore-abbey.json). The current fixture adds the unnamed Book IX manor where Tristram lodges after the Hemison encounter, verified in Kathala (preview-hemison-manor.json). Current rebuild, catalogue, diff and all 1,316 tests passed. Coverage is 2,741 map-pinned scenes and 944 unmapped endpoints. Full release and final-package playback remain open.

Fixture 2cf65620b6aa contains 210 illustrated maps and 580 markers. Joyous Gard now distinguishes the road past the castle from the interpreted return approach, and links to the meadow well for the appointed duel and the chamber where the messenger finds Tristram. Both new maps and all 32 gateway round trips passed in Kathala (preview-joyous-gard-appointment.json). Exact source reconstruction, byte-identical rebuild, catalogue, diff and all 1,316 repository tests passed. Coverage is 2,752 map-pinned scenes and 940 unmapped endpoints. Final release and playback remain open.

Fixture 52ed04b6d820 contains 212 illustrated maps and 582 markers. Added painted reliefs for Launcelot and Gawaine on the road toward Carados and for the Book X fountain where Mark overhears Lamorak. Kathala opened the Carados road on fixture bd9572cce303 (preview-carados-rescue-road.json). The current fixture rebuilt byte for byte. Coverage is 2,762 map-pinned scenes and 939 unmapped endpoints. Final release and playback remain open.
Kathala opened the Mark and Lamorak fountain in Book X, chapter 8 on fixture 52ed04b6d820 (preview-mark-lamorak-fountain.json). Catalogue and diff checks passed.
All 1,316 repository tests passed on the same fixture.

Fixture a84b390e2d34 adds a marker on the open side of the illustrated Forest of Adventures clearing in Book IV. Pelleas and the waiting knights occupy the open grass while Gawaine and his companions observe from the cross. The coverage report now counts unplaced markers as unmapped and lists the distinct total directly. The fixture has 212 illustrated maps, 583 markers, 2,765 map-pinned scenes and 940 distinct unmapped endpoints among reviewed snapshots. Byte-identical rebuild, catalogue and diff checks passed.
Kathala opened the Forest of Adventures relief on fixture a84b390e2d34, and all 1,316 repository tests passed.

Fixture cd4a285f6408 adds a distinct illustrated topographic relief for the second pair of pavilions in Tor's Book III quest. Pins mark the glade, white tent and tent with the red shield. The layout and view of the priory are editorial interpretations. The current preview rebuilds byte for byte and matches the catalogue. It has 213 illustrated maps, 586 markers, 2,770 scenes with map pins and 937 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the priory relief on fixture cd4a285f6408 (preview-tor-priory-pavilions.json). The packaged glade and both tent markers each have scene-specific character snapshots on the same map layer.
All 1,316 repository tests passed on the current fixture.

Fixture 5677af4daa99 adds the illustrated public London court for Bors's defence and the return to court in Book XVIII. The existing London lodging cutaway models the royal couple's private counsel in the chamber. The exact London rooms are editorial interpretations. Package checks place both private exchanges in the chamber, Bors's defence in the London court and the trial gathering on the Westminster meadow. Byte-identical rebuild, catalogue and diff checks passed. The preview has 214 illustrated maps, 587 markers, 2,780 map-pinned scenes and 934 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the public London court in reading mode on fixture 5677af4daa99 (preview-guenever-london-court.json).
All 1,316 repository tests passed on the current fixture.

Fixture 64fd16a921f9 links the Westminster lists to an illustrated inset for Mador's tent and the foot of Arthur's steps. The layout is editorial. At Book XVIII chapter 7 cut 8, snapshots keep Mador at the tent, Arthur, Guenever and Launcelot at the steps, and Bors on the meadow. Byte-identical rebuild, catalogue and diff checks passed. The preview has 215 maps, 589 markers and 932 distinct unmapped endpoints among reviewed snapshots.
Kathala decoded the inset at chapter 7 cut 8 and verified the gateway from the Westminster relief and back (preview-westminster-trial-sidelines-gateway.json). All 1,316 repository tests passed.

Fixture 62d056fae6cb maps Tristram's Book X captivity and release to the illustrated unnamed castle prison. The architecture and terrain are editorial. Book X chapter 51 cut 3 keeps Mark at Tintagil and Tristram at the prison while the offer is carried between them. Byte-identical rebuild, catalogue and diff checks passed. The preview now has 216 illustrated maps, 590 markers, 2,782 scenes with map pins, and 931 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the prison relief at Book X chapter 50 cut 7 (preview-tristram-prison-castle.json). All 1,316 tests passed on the current fixture.

Fixture 5d0b81cf31dd links the Tintagil castle pin to an illustrated cutaway. It places Tristram's sick chamber in Book VIII and the upper bay-window chamber and Mark's chess position below in Book IX. The exact arrangement is editorial. The package keeps Kehydius above and Mark below at Book IX chapter 16 cut 8. Byte-identical rebuild, catalogue and diff checks passed. Coverage is 217 maps, 593 markers, 2,785 map-pinned scenes and 928 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the chamber relief and verified the gateway from Tintagil and back (preview-tintagil-chambers.json). All 1,316 repository tests passed on this fixture.

Fixture 6345116752a3 places four reviewed endpoints on existing Camelot and Westminster illustrations: the private Grail farewell, the Candlemas field counsel, the feast in Arthur's lodging, and the wounded party at the maying ambush site. The building marked as the lodging is editorial. Packaged representative scenes resolve to each of the four intended markers. Byte-identical rebuild, catalogue and diff passed. Coverage is 217 illustrated maps, 594 markers, 2,796 map-pinned scenes and 924 distinct unmapped endpoints among reviewed snapshots.
Kathala decoded all three affected reliefs in reading mode (preview-camelot-westminster-continuity.json). The current fixture passed all 1,316 repository tests.

Fixture 3de5fa0712ab maps six Camelot endpoints across seven scenes. The court pin covers Helin's knighting, Bors's report from Corbin, the news of Galahad, Arthur's tournament plan and the questers' assembly. Galahad's meeting with the queen at the end of the tournament uses the meadow pin. Packaged scene markers were checked for all seven cuts. Byte-identical rebuild, catalogue and diff passed. Coverage is 217 illustrated maps, 594 markers, 2,803 map-pinned scenes and 918 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the Camelot relief at the tournament conclusion, Book XIII chapter 7 cut 1 (preview-camelot-quest-assembly.json). All 1,316 repository tests passed on this fixture.

Fixture 6f816b7bc9c0 places six scenes across three endpoints. Balin's departure and Tristram's meeting with Gawaine and Gaheris use the gate road on the illustrated Camelot overview. The exact meeting spot is editorial. Elaine's reception by Guenever uses the royal compound. All six packaged scene markers resolve to the intended pins. Byte-identical rebuild, catalogue and diff checks passed. Coverage is 217 maps, 595 markers, 2,809 map-pinned scenes and 915 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the Camelot overview at Book X chapter 6 cut 1 (preview-camelot-approach.json). All 1,316 repository tests passed on this fixture.

Fixture 0340c53a0bcc maps nine Winchester endpoints. Town and burgess-lodging markers extend the tournament relief. The burgess's exact house and use of the same illustrated field for both tournaments are editorial. Book XII's return to Camelot, explicitly called Winchester by the text, uses the town marker. The Book XVIII tournament proclamation remains unmapped because naming the destination does not put Arthur there when he issues it. Byte-identical rebuild, catalogue and diff passed. Coverage is 217 illustrated maps, 597 markers, 2,823 map-pinned scenes and 906 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the Winchester relief on the Book XII arrival scene (preview-winchester-arrival.json). All 1,316 repository tests passed on this fixture.

Fixture 12378519ef68 adds a road marker to the existing Winchester relief for three local endpoints. The pin represents the road network near Winchester at Gawaine's search and an interpreted meeting point for Elaine and Lavaine. In the All Hallowmass scene only the departing Gareth and Palamides use this pin among the checked snapshots. The longer intercity journeys remain unmapped. Byte-identical rebuild, catalogue and diff passed. Coverage is 217 illustrated maps, 598 markers, 2,825 map-pinned scenes and 903 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the Winchester relief during Elaine's meeting with Lavaine (preview-winchester-road.json). All 1,316 repository tests passed on this fixture.

Fixture e449a11e5e34 assigns four reviewed endpoints to the illustrated London court. Arthur's Winchester tournament proclamation is placed at London by continuity with the surrounding court and departure scenes. The assembled visiting rulers retain the Winchester field pin. The London return and the report before All Hallowmass use the same London court illustration. Representative event and character snapshot markers were verified. Byte-identical rebuild, catalogue and diff passed. Coverage is 217 illustrated maps, 598 markers, 2,830 map-pinned scenes and 899 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the London court at the proclamation (preview-london-winchester-proclamation.json). All 1,316 repository tests passed on this fixture.

Fixture 3a42fe99fda1 adds a painted relief for the Book XVIII journey between Astolat and Winchester. It gives the outbound road and London-bound return separate pins. The geography and exact route are editorial interpretations. Packaged snapshots keep Arthur on the return journey and Gawaine at Bernard's house in the same cut. Byte-identical rebuild, catalogue and diff passed. Coverage is 218 illustrated maps, 600 markers, 2,831 map-pinned scenes and 897 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the road relief at the return cut (preview-astolat-winchester-road.json). All 1,316 repository tests passed on this fixture.

Fixture 566f0d338d4a adds an illustrated chapel relief for Elaine's burial. The chapel and its exact location are editorial because the chapter names neither. Verified that the burial scene places Launcelot in the chapel and the boatman on the returning barge. Byte-identical rebuild, catalogue and diff checks passed. Coverage is 219 illustrated maps, 601 markers and 896 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the chapel at the Book XVIII burial (preview-westminster-burial-chapel.json). All 1,316 repository tests passed on this fixture.

Fixture 72f2e9f03ea5 maps ten scenes across five Westminster endpoints. The existing river chamber depicts Guenever's two private audiences. The royal precinct locates the May outing preparations and Launcelot's departure; the broad Candlemas field locates the champions and Arthur's meeting with the other rulers. These broad pins and the reused private room are editorial placements. All ten packaged event markers were checked. Byte-identical rebuild, catalogue and diff passed. Coverage is 219 illustrated maps, 601 markers, 2,841 map-pinned scenes and 891 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the river chamber at Book XVIII chapter 20 cut 11 (preview-westminster-private-audience.json). All 1,316 repository tests passed on this fixture.

Fixture a5b8ad7c931f adds a Westminster inset for the Book XIX crossing to Lambeth. The pin sits in the river because Launcelot swims his horse across. The exact banks and route are editorial. Byte-identical rebuild, catalogue and diff passed. Coverage is 220 illustrated maps, 603 markers, 2,842 map-pinned scenes and 890 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the crossing and verified the Westminster gateway round trip (preview-westminster-lambeth-crossing.json). All 1,316 repository tests passed.

Fixture 5897aa620fd7 maps two reviewed Meliagaunce castle endpoints. The captive arrival uses the gate; the general castle setting uses the inner-court pin as an editorial location within the compound. The package places both Guenever and Meliagaunce at the gate on arrival. Byte-identical rebuild, catalogue and diff checks passed. Coverage is 220 illustrated maps, 603 markers, 2,844 map-pinned scenes and 888 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the castle relief in reading mode (preview-meliagrance-captive-arrival.json). All 1,316 repository tests passed.

Fixture 35dab8de2c52 adds the illustrated woodland road toward Meliagaunce's castle. Six packaged cuts use distinct markers for the hedged lane, the open track walked by Launcelot, and the wood-cart road. The route layout is editorial. Byte-identical rebuild, catalogue and diff passed. Coverage is 221 illustrated maps, 606 markers, 2,850 map-pinned scenes and 885 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the woodland relief at Book XIX chapter 3 cut 5 (preview-meliagrance-woodland-road.json). All 1,316 repository tests passed.

Fixture d2312a20bf25 maps three castle endpoints. The tour uses an editorial covered passage on the castle relief and the fall uses the existing cave cutaway for Launcelot. The private agreement uses the queen's reception chamber rather than putting them at the window before their appointment. The escape uses the road outside the gate. Verified the tour and agreement event pins and Launcelot's cave snapshot. Byte-identical rebuild, catalogue and diff passed. Coverage is 221 illustrated maps, 607 markers and 882 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the castle at the tour and the cave at the fall on adjacent Book XIX cuts (preview-meliagrance-tour-and-fall.json). All 1,316 repository tests passed.

Fixture eb674bb02985 adds a pin for the queen's messenger on the far track in the existing May meadows relief. The exact bend is editorial. The package keeps Meliagaunce at the captive party's position while the messenger rides clear at Book XIX chapter 3 cut 3. Byte-identical rebuild, catalogue and diff passed. Coverage is 221 illustrated maps, 608 markers and 881 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the May meadows relief during the escape (preview-maying-messenger.json). All 1,316 repository tests passed on this fixture.

Fixture 85879d0fa144 maps Launcelot's approach and the edge of the trial field on the Westminster relief. The precise track and field edge are editorial. Packaged Book XIX chapter 9 snapshots put Launcelot on the approach while Guenever remains at the stake, then locate Meliagaunce at the field edge during the removal. Byte-identical rebuild, catalogue and diff passed. Coverage is 221 illustrated maps, 610 markers and 879 distinct unmapped endpoints among reviewed snapshots.
Kathala opened Westminster at the trial approach (preview-westminster-trial-approach.json). All 1,316 repository tests passed.

Fixture d9630d5fb58b places Launcelot's armour retrieval beside the castle inner court, with a separate pin for the next cut at the stables. The location of the equipment is editorial. Packaged markers for both cuts were verified. Byte-identical rebuild, catalogue and diff passed. Coverage is 221 illustrated maps, 611 markers, 2,853 map-pinned scenes and 878 distinct unmapped endpoints among reviewed snapshots.
Kathala opened the castle at the armour retrieval and the following stable scene (preview-meliagrance-armour-scene.json and preview-meliagrance-armour-release.json). The retrieval check passed on retry after the first import timed out. All 1,316 repository tests passed.

Fixture d06c556ed844 puts Book XIX chapter 13's tournament arrangements and Lavaine and Felelolie's wedding on the existing illustrated Carlisle court. The court pin represents the precinct because the text leaves the exact rooms unnamed. The tournament itself retains its separate field pin. Verified both packaged scene markers. Byte-identical rebuild, catalogue and diff passed. Coverage is 221 illustrated maps, 611 markers, 2,855 map-pinned scenes and 876 distinct unmapped endpoints among reviewed snapshots. Four Book XIX endpoints still need editorial decisions: Agravaine's surveillance, service and later adventures, preparation for the maying seizure, and Urre's extended travels.
Kathala opened Carlisle at the wedding (preview-carlisle-lavaine-wedding.json). All 1,316 repository tests passed.

Added the Urre search-road relief and its Book XIX endpoint in the generator. The unnamed road and ford illustrate the seven-year journey without specifying an itinerary. This source change is pending packaging and final verification. Per the user's direction, defer repository tests and browser checks until authoring is complete.

Book XX authoring batch adds four reviewed Carlisle endpoints to the generator: Bors's warning at Launcelot's lodging, the dissenting brothers at the chamber gathering, Arthur's orders at court, and the mourners at Launcelot's departure on the approach road. The lodging and exact departure point are editorial. The staged preview predates these changes and the Urre relief. Packaging and tests remain deferred.

Book XX authoring batch adds the woodland endpoint on the Carlisle overview, separate from the execution field during the warning. The illustrated wood is an approximate placement. Gawaine's withdrawal and receipt of news use the broad apartments marker; his exact chamber is unspecified. These edits await packaging and final verification with the earlier deferred authoring batches.

Book XX authoring now places Arthur and Gawaine's post-rescue audience on the existing Arthur chamber cutaway. The room is an editorial placement. The initial moment of Mordred's flight uses the outside of the queen's chamber door, the last point established by the continuous scene. His later report to Arthur is a separate endpoint, with no named meeting place on the hunt. Packaging, repository tests and Kathala checks remain deferred.

Book XX siege authoring maps six Joyous Gard endpoints on the existing relief. Launcelot's sortie order uses his middle gate; Arthur's immediate withdrawal stays on the open field. The night repose and care use separate positions for the two sides, with the defenders inside the fortress and the royal party at the siege lines. The treatment locations are editorial. Arthur's initial muster remains unplaced because it precedes arrival at the castle. Packaging and all final tests remain deferred.

Book XX Benwick authoring maps arrival and Bors and Lionel's care to a broad town marker; adds the inner gate and siege slope; assigns the councils and parliament to the royal precinct; and places the envoy's departure and Arthur's camp withdrawal on their respective illustrated approaches. Exact buildings, the correspondence of the tower gate to the illustrated chief gate, and the camp exit are editorial. The campaign across Launcelot's lands and the envoy's unspecified road remain open. Packaging and tests remain deferred.

Book XX authoring adds an illustrated Cardiff harbour. The yard represents the preparations for Launcelot's departure and the landing represents Arthur's later embarkation. The yard, wharf and terrain are editorial. Mordred's regency remains separate from the embarkation because the passage gives no physical position for the queen. The staged preview predates this batch; packaging and tests are deferred.

Book XXI authoring adds a Tower of London topographic relief. Guenever stays inside the walls during the siege and the messages. Mordred's position is outside the walls, while the bishop's warning uses an editorial camp marker. Architecture, layout and the bishop's exact meeting site are editorial. Packaging and final tests remain deferred.

Book XXI Dover authoring assigns the shore defence to the landing, Mordred's retreat to the inland road, and the burial followers to an interpreted lower slope separate from the boat. The departure council uses the port and the alms scene uses the castle chapel precinct. Those exact sites are editorial and the burial ground is distinct from Gawaine's chapel tomb. Packaging and tests remain deferred.

Book XXI authoring adds an illustrated Canterbury and Barham Down relief with five reviewed endpoints for the coronation, retreat, bishopric restoration, battle and later care. The town and battle are named, while the layout, camp, gate positions and compressed distance are editorial. The source change awaits packaging and final tests.

Book XXI Salisbury authoring maps four endpoints on the existing relief. Arthur's night scenes use the camp marker for his physical setting, without depicting the dream as a real location. The envoys meet Mordred in his camp, separate from the subsequent meeting on open ground. The two assembled hosts have distinct positions before the camps. Those positions and the placement of Arthur's bedchamber within his camp are editorial. Packaging and final tests remain deferred.

Book XXI authoring maps Guenever's arrival to the existing Almesbury gate marker and both funeral journeys to the hermitage end of the illustrated Glastonbury path. It uses the path as an anchor for the journey scenes without mapping a precise itinerary. The convent and Joyous Gard retain their respective burial-related markers. Packaging and final tests remain deferred.

Book XXI authoring places Launcelot's receipt of Gawaine's letter and the English news at the royal precinct on the Benwick relief. The hall is an editorial anchor for the council with his kinsmen. The subsequent fleet preparation remains a separate endpoint because the text names no embarkation point for that crossing. This change is pending packaging and final verification.

Book I authoring adds the far bank of the little river and the northern pavilion ground to the Bedegraine relief, with the remaining siege party on the castle slope relief. It also places the All Hallows prize-giving in a garden beside the feast hall. The precise bank, pavilion ground, siege position and garden are editorial. The separate New Year tournament is not assigned to the All Hallows field by name alone. These changes await packaging and final tests.

Book I authoring adds an illustrated winter relief for the London New Year jousts. Separate pins cover the field, the road where Kay notices his missing sword and later receives the churchyard sword, and Ector's lodging. The exact geography is editorial. The source's churchyard scenes continue to use the separate church relief. Packaging and tests remain pending.

Book I authoring maps four London court endpoints (ten reviewed cuts) to the existing royal hall relief. The hall represents the unnamed buildings used for Arthur's councils, the embassy's report, and the news of Rience. Camelot remains the future destination when Arthur calls the council-general. Uther's mixed court and sickbed sequence still needs separate review. Packaging and final tests remain pending.

Book I authoring separates Uther's public return to London from the subsequent sickbed cuts in the source cast review. The return uses the London royal hall relief and the illness and last audience use a distinct illustrated chamber. The building layout is editorial. Refresh the generated cast audit when packaging this batch. Repository tests and reading-mode checks remain deferred.

Book I authoring adds a distinct illustrated lake relief. Markers represent the shore trees, the barge, and the water beside it. The surface and underwater witnesses share the same horizontal coordinate. Terrain and landing are editorial, and the artwork does not depict the sword or its exchange. Packaging and final tests remain deferred.

Books I and II authoring adds Terrabil markers for the postern sortie and Lot's delayed approach. Uther's pavilion uses the siege ground below the castle. The relief supplies approximate positions, and the postern itself is not shown as an identified door. The two books' episodes retain separate scene states. Packaging and final tests remain deferred.

Book II authoring adds editorial pins for the two hostelries at Camelot and the forest edge where Balin meets Balan. The island crossing boat uses the surrounding water marker, separate from the narrow bridge. The castle in which Balin receives the challenge remains separate from that crossing. Packaging and tests remain deferred.

Book II authoring adds a topographic illustration for the roadside cross and the unnamed castle where Balin receives the challenge before boarding the boat. The two pins are on the same interpreted landscape but distinct from the island crossing and field. The distance and layout are editorial. Packaging and final tests remain deferred.

Book II authoring adds an illustrated road and woodland relief for the Rience episode, with four pins for the meeting, rest, approach and narrow passage. The text supplies the road, wood and narrow place. The elevations and precise layout are editorial. Packaging and final tests remain deferred.

Carlion authoring adds eight reviewed endpoints across the existing relief. The royal quarters, parley, contest at the opposing quarters, rear movement, siege slope, outskirts and approach road are assigned to broad illustrated positions. The streets and exact battlefield positions are editorial; the text does not offer a plan of the fighting. The forest episodes remain separate. Packaging and final tests remain pending.

Book I authoring marks Arthur's hart chase on the existing forest fountain relief, using an editorial woodland track pin distinct from the fountain. The later pursuit of Merlin remains a separate road endpoint, with no source evidence placing it at this spring. Packaging and final checks remain deferred.

Book I authoring gives Merlin's roadside encounter a separate pin on the lower approach of the Carlion forest relief. The later cut moves from the roadside conversation to the fountain, so the drawing uses an approach marker rather than placing the pursuers at the spring. The exact track is editorial. Packaging and final tests remain deferred.

Book I authoring illustrates the unnamed hermitage where Arthur's wounds are examined after meeting Pellinore. The cutaway places the recovery scene at the bed and floor inside the building. The exact architecture and terrain are editorial. Packaging and final verification remain deferred.

Book II authoring places the arrival of Balin, the guide and their companion at Pellam's exterior approach. Only the next cut assigns Balin and the guide to the entrance while their companion stays outside. This uses the existing illustrated castle. Packaging and final tests remain deferred.

Book II authoring adds the gate and ditch relief for Balin's encounter with the castle custom. Separate pins locate Balin inside and the maiden outside before his movement to the ditch. The unnamed building and its plan are editorial. The similarly themed Book XVII episode retains its own endpoints. Packaging and final tests remain deferred.

Book XVII authoring adds an illustrated intact castle relief with pins for the approach, open field, chapel, and castle enclosure. The layout is editorial. Later storm and ruin cuts retain separate endpoints so this illustration gives no advance view of the damage. Packaging and final tests remain deferred.

Book XVII authoring adds an aftermath version of the castle relief, using the same overall layout. The storm site, ruins, vigil chapel and intact churchyard have separate pins. The chapel location is editorial and the small group of illustrated stones represents the churchyard without attempting a literal tomb count. Pre-storm endpoints continue to use the intact illustration. Packaging and tests remain deferred.

Book XVII authoring adds an illustrated haven and links the existing barge inset through its shore marker. The shore pin is for the three knights who watch the departure; the deceased sister retains the barge endpoint. The haven is unnamed and its shore layout is editorial. Packaging, gateway playback and final tests remain deferred.

Book XVII authoring marks the start of Bors's pursuit on the road away from the storm-damaged castle while Galahad and Percivale remain at the approach. The track is an editorial anchor for a departure without a named destination. Packaging and final tests remain deferred.

Book XVII authoring places the sick king's audience within the palace precinct and Bors's departure offshore on the Sarras relief. The palace marker represents the unnamed room, and the offshore pin anchors only the beginning of the voyage to Logris. The hermitage remains a separate setting outside the city. Packaging and final tests remain deferred.

Book XVII authoring adds an illustrated hermitage inset accessible from the slopes outside Sarras. Percivale and Bors's time there uses the dwelling marker. The layout and location within the slopes are editorial. The burial endpoint still uses the existing precinct marker in the city. Packaging, gateway playback and tests remain deferred.

Book XVII authoring assigns the final voyage to the existing Ship of Faith deck. Reusing the deck is an editorial reading of the reference to a ship already described and the return of the appointed bed. The reviewed voyage endpoint stays distinct, and the unnamed boarding shore is not assigned to Sarras or to the earlier funeral haven. Packaging and final tests remain pending.

Book XVII authoring adds a topographic relief for the unnamed shore where the three companions find the waiting ship after riding three days. The estuary and sandy landing are editorial. The travel scene moves from this shore to the separate vessel relief, then to Sarras. Packaging and final tests remain deferred.

Staged authoring fixture ed87e99ee40f (225687546 bytes, 237 illustrated maps, 678 markers) and refreshed the generated cast audit for Uther's split London settings. Packaging exposed duplicate Book XVII approach and chapel endpoints. The intact castle relief now owns the approach and links to the existing chapel cutaway, which owns the chapel endpoint. PREVIEW_BUILD.json still records the older verified fixture. Final reproducibility, repository tests and Kathala checks remain deferred.

Authoring replaces the previously unplaced Book III pre-wedding court marker with a topographic hall cutaway. The prior packaged coverage report associated the endpoint with 27 scenes. The town remains unnamed and the interpreted hall is separate from the wedding venue. The new relief is pending packaging and final tests.

Book IX authoring replaces the unplaced La Cote court marker with an illustrated petition hall for the arrival and return. The court architecture is editorial, and the town remains unnamed. The previously unplaced pre-wedding and La Cote courts now both have dedicated reliefs in the generator. Packaging and final tests remain pending.

Book XIII authoring adds a topographic relief with four markers for the branch lodge, Melias's departure, the encounter and the second attacker's flight. The forest layout is editorial. The earlier cross and the later treatment abbey remain separate sites. Packaging and final tests remain pending.

Book XIII authoring adds a distinct relief for the warning cross and its two roads. The artwork uses an editorial landscape and leaves the inscription to the source text. The fork is separate from both the earlier week of travel and the later forest lodge. Packaging and final verification remain deferred.

Surluse authoring checkpoint. The Book X relief now maps the seventh-day lists, individual combat ground and raised viewing scaffold separately. The shared positions are an interpretation of the existing illustrated field. Lodgings, feasts and the hermitage route still need separate coverage. The package and release tests remain deferred.

Added the illustrated Surluse precinct relief as the parent of the tournament grounds. Four new markers cover the court and feasts, the assigned lodging and supper, the nearby hermitage route, and the gateway to the lists. The relative layout is editorial. Preview rebuild and final tests remain pending.

Local staging checkpoint. The staged Library PWK and coverage report correspond to SHA-256 d92bb7816515af4fef39b6fd54c8fe5271ecc553a7cf3a5c20c34bc484a43159. The package contains 5,130 scenes, 242 illustrated map layers and 689 markers. The coverage report lists 754 unresolved endpoint mappings and 723 character records without portraits. These counts are authoring evidence. Release tests and browser playback remain deferred.

Map authoring after staging adds the general Book IX castle position alongside the hall table, and separates Percivale's rocky shore from the white ship on the Book XIV relief. The first visit and return share the ship marker because the text identifies the same vessel. Next preview build pending.

Book VI authoring adds an illustrated Chapel Perilous relief with five positions for the gate, churchyard, doorway, nave and outside road. Placement distinguishes the figures in the yard from Hellawes outside it. The map geometry is editorial. Preview rebuild and final tests remain pending.

Book VI item authoring adds separate non-collective records for the Chapel Perilous sword and silk fragment, with source-bound custody and use through Meliot's treatment. The sword's owner is named in the treatment scene note. Final custody is unspecified in the text. Two distinct item illustrations, preview staging and final verification remain pending.
Staged the Chapel Perilous relief and both individually illustrated items in the local Library preview, together with the Book IX castle and Book XIV shore/ship placements. Release tests and playback remain deferred.

Added a distinct illustrated relief for Meliot's castle in Book VI. It maps the household scenes and the sickroom separately. The cutaway layout is editorial. The forest meeting and Gilbert's manor remain separate map subjects. Staging and final tests are pending.
Staged the Book VI forest highway meeting-and-return relief and the Meliot castle cutaway. The roadside widening and castle floor plan are editorial. Final tests and playback remain deferred.
Staged the Book VI old manor relief with separate forest trail, bridge and hall markers. The layout is editorial. The text gives no journey from the hall to the Chapel Perilous for Gilbert, and the maps add no such transfer. Final tests and playback remain deferred.
Staged distinct generated portraits for Hellawes, Meliot's sister and Gilbert's wife. Costume and appearance details are editorial. Final tests and playback remain deferred.
Staged Book VI name transitions for Gilbert's wife, Meliot's sister and Hellawes. Hellawes is named in the narrator's later report without adding her to its physical cast. Final tests and playback remain deferred.
Staged Meliot's sibling and fellow-knight relationships and Arthur's knowledge of the rescue at Meliot's Pentecost testimony. Meliot remains offstage during his sister's earlier disclosure. Final tests and playback remain deferred.
Staged the reader knowledge of the narrator's Hellawes disclosure. The report states a death within a fortnight, so the scene neither changes her immediate physical state nor grants the information to Launcelot.
Staged the Book VI oak marker on the existing four-fellows riding relief and tied the Book IX Pentecost return to the existing La Cote court hall. Exact positions are editorial. Final tests and playback remain deferred.
Retained the existing three-pavilions bridge relief, whose three white shields match the text. Added the three sibling links at the Book VI passage identifying Gaunter, Gilmere and Raynold as brothers, without adding Gaunter to that scene. Final tests and playback remain deferred.
Staged the distinct Book IX crossing for the encounter with Nerovens. The neutral map label preserves the name disclosure, and the bridge form and terrain are editorial. Final tests and playback remain deferred.
Staged Nerovens's name reveal, recognition of Launcelot as the knight who dubbed him, warning about the Pendragon prisoner, and later appointment under La Cote. The warning remains hearsay at the bridge. Final tests and playback remain deferred.
Staged the Book IX Castle Pendragon relief. Seven locations distinguish approach, interior, encounter, prison, release, lordship and the outbound road. Exact layout and scale are editorial. Final tests and playback remain deferred.
Staged the Pendragon identity disclosures and the relationship at La Cote's thanks on the road. Brian and his wife hear the messenger first, La Cote and Maledisant learn in the following cut, and Launcelot learns the source later on the road. Final tests and playback remain deferred.
Staged separate generated portraits for Brian de les Isles and Nerovens de Lile. Features, costume, and heraldic decoration are editorial. Final tests and playback remain deferred.
Staged the first fortified bridge on the Surluse border, with separate outside checkpoint and inside riding-ground markers. Exact layout is editorial. The later Plenorius crossing remains a separate map subject.
Staged a second-crossing and Plenorius tower relief with six positions for seven endpoints. Observation, combat, treatment and release have distinct positions. Room and terrain layout is editorial. The other three brothers' bridge remains a separate mapping task.
Staged the distinct bridge of Pillounes, Pellogris and Pellandris, with a marker on the riding ground. The bridge design and terrain are editorial. Final tests and playback remain deferred.
Staged all fifteen sibling links among the six Surluse brothers, timed to the successive disclosures at the first, second and third bridges. The relationship witness is narrative evidence and does not add characters to the physical cast. Final tests and playback remain deferred.
Staged the illustrated white-hand black shield with court handling, quest acceptance and border recognition. The painted device is part of the single shield. Maledisant now receives her first reader-facing name when the narrator names her in Book IX chapter 3. Tests and playback remain deferred.
Staged Breunor's illustrated torn cloth-of-gold coat and its three source scenes. The burgundy ground and woven pattern are editorial. The origin is disclosed in the second scene rather than in the item description. Final tests and playback remain deferred.
Staged the household and refuge markers on the Book IX court relief. The side-wing refuge location is schematic. Guenever learns the result of the lion encounter after leaving, tells Arthur after he returns, and Arthur then knights Breunor. The hunt is a separate map subject.
Staged the Book IX hart hunting ground as an independent illustrated topographic layer. Arthur and the hunters map onto it while Guenever and Breunor stay at court. The terrain and routes are editorial.
Staged the schematic first roads of the Book IX shield quest, with distinct terrain markers for the scenes of Dagonet, Bleoberis, Palamides and Mordred before Castle Orgulous. Order follows the source and distances are editorial.
Staged the Castle Orgulous cutaway with ten distinct positions across the outer ground, enclosure, chamber and postern. The courier inquiry uses a general castle marker because its precise position is unspecified. Exact layout is editorial.
Staged the Castle Orgulous survivors' report with separate recipient scenes for the courier and Maledisant. The count of twelve remains attributed to the survivors. Recorded Mordred's support for his travelling companion after the report.
Staged distinct portraits of the lady at Castle Orgulous and the travelling courier. The portraits are editorial interpretations of unnamed source characters.
Staged two distinct Surluse departure positions. Guenever and Launcelot part from Lamorak on the road away from the court, while Palomides and the maiden depart from the separate castle beside Surluse. Exact positions are editorial. The proposal audience still needs a supported setting.
Staged the illustrated royal audience before the Book X tournament proclamation. The passage calls the place Arthur's court without naming a town. Terrain and room form are editorial. Final tests and playback remain deferred.
Staged Arthur's Surluse permission, Galahalt's charge of Guenever, and her instructions to Launcelot as distinct scene-timed records. Their arrival remains a later event. Final tests and playback remain deferred.
Staged the illustrated challenge glove and its same-scene transfer to the maiden. At the later acceptance, Palomides becomes her champion. The glove's material and appearance are editorial; its later custody is unspecified.
Staged the later kinship update for Palomides and the maiden, plus Archade's sibling disclosure and challenge. The kinship degree remains unspecified, and Goneries does not appear in Archade's scene.
Staged the wood-edge marker for Dinadan's removal from the Surluse lists. Timed Launcelot's disguise for the reader at its preparation and for Dinadan at his public reproach. The two garments are not shown to be the same object.
Staged two illustrated Surluse garment records, each visible at its documented use. No shared identity or later custody is asserted. The appearance of each is editorial.
Staged four additional locations on the Tuscan foragers relief for the herd, waiting position, expanded encounter and secured lodging. Positions and river geometry are interpretive. Final tests and playback remain deferred.
Staged Priamus's illustrated vial with the transfer from his page and use in the meadow. The glass form and color are editorial. The treatment also records his changed relationship with Gawaine.
Staged Priamus's name disclosure, baptism request and transmission from Gawaine to Arthur, alliance on the field, and formal Round Table admission at baptism. Tests and playback remain deferred.
Staged three further positions on the existing unnamed Tuscan city relief for the assault, surrender, and settlement. The source supplies no parley coordinates or settlement room. Tests and playback remain deferred.
Staged the illustrated Tuscan city keys as one set, transferred from the eldest son to Arthur in the surrender scene. The illustration interprets the number, material and form of the keys.
Staged the promise of protection as knowledge addressed to the duchess, and separate relationship states for the promise and the later captivity of the duke. The book does not stage a witnessed arrival at Dover.
Staged distinct generated portraits for the unnamed Tuscan duchess and Clarisin. Clothing and physical appearance are editorial.
Staged the illustrated Book V Paris convoy relief with independent approach, wood interior and field positions. The local terrain is editorial. Earlier dispatch and onward movement have no new marker in this layer.
Staged the Book V Paris relief with a city-wide marker for the actual delivery. The earlier order already maps to the Champayne camp. The text names no exact custody building or intermediate route; city form is editorial.
Staged the Sessoine relief with seven distinct positions for the separated companies, enclosed host, encounter, rout and aftermath. Scale and exact terrain positions are editorial.
Staged Book V Excalibur use at Sessoine and an illustrated Galatine item at its two named campaign appearances. Galatine blade and hilt details are editorial. The scabbard is not assigned to Arthur in these scenes.
Staged the Sessoine field position for the finding of the Roman leaders and the charge to the survivors. Recorded Lucius's death at the blow and the Potestate's later receipt of the news in Rome.
Staged the Book V Rome relief with six positions covering muster, Senate, delegation, preparations, coronation and imperial court. City and venues are editorial, not historical identifications. Final tests and playback remain deferred.
Staged the Book V imperial coronation at its performance by the unnamed pope, and the Lorraine grant as a later update to Arthur and Priamus's relationship.
Staged the Book V Urbino relief with five positions separating the outriders, town approach, bridge and town, Arthur's lookout, and the castle. Terrain and exact positions are editorial. Final tests and playback remain deferred.
Staged the illustrated Urbino banner at the walls in both scenes. Arthur sees it from the separate hill marker. Red cloth, form and the wall position are editorial.
Staged the Burgoyne headquarters as an editorial encampment, mapping the survivor's audience and Lucius's dispatch of Leomie. Recorded the survivor's advice at its delivery to Lucius.
Staged the defenders inside the unnamed Tuscan city separately from the force outside the walls; exact placement is editorial. Added Cador and Launcelot's joint escort command and Cador's later rear-guard appointment.
Staged the Book V Saint Michael Mount relief. Kay and Bedivere wait at the foot. The grave and upper hearth lie along the climb, and the sea mark is on the lower shore. Terrain is editorial.
Staged Barflete as a coastal relief with distinct landing, campaign camp and royal tent. Arthur hears the report in camp and makes his preparations in the tent. The coastal plan is editorial.
Staged the Book V fleet illustration. Separate positions cover the crossing aboard the fleet and the dream and its interpretation in the royal cabin. Ship design and fleet layout are editorial.
Staged three distinct Arthur knowledge moments for the philosopher interpretation, the appeal at Barflete and the widow's testimony at the grave. Source attribution is explicit in all three.
Staged an editorial tidal port relief of Sandwich, mapping Guenever and Arthur's homecoming. The earlier embarkation scene stays mapped aboard the fleet, with Sandwich named as its point of departure.
Staged York parliament as a topographic cutaway and the two appointments at the assembly. The building is editorial. Guenever's separate departure chamber remains unnamed and has no York assignment.
Staged a distinct Book V topographic cutaway for Guenever's chamber before Arthur's departure. Book V gives no city for the chamber. Layout and furnishings are editorial.
Staged the Roman riverside camp, distinguishing approach, imperial pavilion and outer tents. The relief is an editorial camp plan. The pursuit and rescue woods remain separate map subjects.
Staged the Book V pursuit and rescue relief with six separate narrative positions. Terrain and inter-position distances are editorial. Arthur still receives the appeal in the separate Champayne camp layer.
Staged the Vale of Vicecount relief and the roadside position of Arthur's message to Rome. The landscape interprets the valley among the vines without choosing a modern geographic identification.
Staged an editorial Milan relief with one city-wide marker for the collective dispatch. Arthur remains an absent recipient. Locations of associated lands and ports are not projected onto this city map.
Staged a distinct editorial relief for the unnamed castle near Cologne. The marker represents the castle and garrison setting outside the city, without assigning a historical landmark.
Refreshed map coverage using the staged PWK. The report now includes single-position scenes without character snapshots and identifies split scenes where the individual group endpoints cannot be verified from the file alone.
Staged two positions identified via collective-scene coverage: the household at Hermance's coastal castle and the children's chamber at Liones. Both pins are schematic. The Hermance marker does not assign Palomides's entire itinerary to the castle.
Recent local staging adds the Book IV Arroy, Morgan pursuit, Accolon manor and Pelleas forest reliefs, the Book IX road and abbey relief, and the Book X castle of Dinas. Tintagil now has separate siege, tribute spectator, court and garden positions. Final test and playback work remains deferred.
