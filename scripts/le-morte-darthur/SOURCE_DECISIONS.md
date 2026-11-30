# Source decisions — Le Morte d’Arthur

## Selected edition and witnesses

Thomas Malory, *Le Morte d’Arthur*, Everyman’s Library nos. 45–46,
J. M. Dent / E. P. Dutton, edition first published 1906; introduction by
John Rhys, series editor Ernest Rhys. This is Malory in modernized spelling,
not Charles Morris’s shortened adaptation and not a new translation by us.
Older grammar, vocabulary, contradictions and narrative judgements remain.

The actual scanned witnesses used by Wikisource are reprints: volume I’s
colophon ends in **1935** and volume II’s in **1934**. Do not describe the
physical scans as first impressions. Internet Archive metadata labels the
records 1906, but the printed colophons take precedence. Their OCR includes
the same colophons. No claim of a line-by-line collation against a physical
1906 first impression is made.

- Edition/rights: https://en.wikisource.org/wiki/Le_Morte_d%27Arthur
- Volume I: https://en.wikisource.org/wiki/Le_Morte_d%27Arthur/Volume_1
- Volume II: https://en.wikisource.org/wiki/Le_Morte_d%27Arthur/Volume_II
- John Rhys: https://en.wikisource.org/wiki/Author:John_Rhys (1840–1915).
- Ernest Rhys: https://en.wikisource.org/wiki/Author:Ernest_Percival_Rhys (1859–1946).
- Scan I: https://archive.org/details/lemortedarthur01malo
- Scan II: https://archive.org/details/lemortedarthur02malo

The edition’s Wikisource page identifies the historical work as public domain
in the USA and in countries with life-plus-70 terms. The original printed
Malory/Rhys prose is the retained source, not newly contributed critical
annotations. Wikisource is credited for the transcription. Its later
contributor notes and their reference marks are excluded and inventoried;
do not silently reuse contemporary annotations under the historical text’s
public-domain claim. No historical decorative artwork is being repackaged.

## Acquisition and boundaries

Exact downloaded responses, including the independent scan OCR, are preserved
under `source/` as deterministic gzip files. `source/manifest.json` pins each
uncompressed byte count, URL and SHA-256; `source-text.mjs` pins that manifest
and the extracted manuscript. `acquire-source.py` uses existing cached files
and never silently replaces them with current website contents.

The volume landing pages contain incomplete/red chapter links. Following only
those links would lose large parts of volume I. Instead the read-only
MediaWiki parse API renders the complete page ranges from the scanned indexes:

- `Le Morte d'Arthur - Volume 1.djvu`, leaves 9–431: Rhys’s preface through
  the end of narrative chapter X.19. Leaf 30 is blank and has no text marker.
- `Le Morte d'Arthur - Volume 2.djvu`, leaves 5–415: duplicated preliminaries,
  narrative X.20 through XXI.13 and the glossary. Later publisher advertisements
  outside this range are excluded.

All 833 nonblank page markers have Wikisource quality 3 (proofread) or 4
(validated). That is source metadata, not a claim that we visually proofread
833 scanned pages. Expansion-size checks reject API truncation. A whole-DOM
character comparison rejects text lost by the block extractor, including text
outside paragraph tags. Independent scan OCR is used only as an omission
screen, never to silently overwrite the transcription.

Retain:

1. John Rhys’s complete printed preface, including its bibliography and verse.
2. Its 40 printed footnotes, with resolved reference labels, immediately after
   the preface in a separate source container.
3. Caxton’s original preface.
4. All 21 books / **503 numbered narrative chapters in these witnesses**,
   including their captions, book-ending formulas and concluding colophon.
5. The complete glossary, with explicit line breaks preserved.

Book X is one continuous sequence of 88 chapters: I ends at X.19 and II starts
at X.20. Do not restart numbering or substitute another edition’s table.
Chapter counts by book are asserted explicitly in the extractor and audit.

Exclude/relocate only what is inventoried in `EXTRACTION_AUDIT.json`:

- HTML styles, page-number/navigation machinery, link targets and backlinks;
- volume II’s repeated title/publisher/front-matter advertisements before Book X;
- repeated `KING ARTHUR` title displays and `END OF VOL. I.`;
- 27 later Wikisource contributor annotations and their citation marks;
- the detached continuation of Rhys note 35 is **relocated, not dropped**.
  It begins “Stephens’ Gododin” and completes “found in Thomas” from the
  preceding scan page. The full joined note matches the independent OCR’s
  cross-page sequence. Printed notes 1–40 all remain.

## Normalization

Decode HTML entities and retain visible characters. Collapse layout whitespace
and physical line wraps in prose to a single space; use LF/LF between extracted
blocks. Preserve explicit `<br>` line divisions in verse and glossary entries.
Remove zero-width layout characters, page-number markers, styling and backlinks.
Do not change spelling, punctuation, apparent errors or words to modern English.
Scan-verified transcription errors may be corrected only through the explicit
`SOURCE_CORRECTIONS.json` ledger, with a retained image and its SHA-256. At II.2
the transcript’s “he damosel” omits the printed capital T. Leaf 78 / printed
page 48 was opened and reads “The damosel”; that one-letter restoration is
recorded and reproducible. At VII.7 the transcript inserts heed after mine
head:; opened leaf 219 / printed page 189 has no such word. The ledger removes
only this scan-verified extra word, not every sic-marked span. At VIII.24, opened leaf 302 / printed page 272 verifies that the transcript’s
Sir I Tristram contains an extra I; remove only that I, keeping the following
I pray. All raw downloads remain unchanged.
Footnote labels are the resolved printed transcription labels, not guessed
from MediaWiki’s internal IDs. Original italics/small caps become plain text;
source capitalization is retained. Book/chapter headings are retained in text
as well as structural metadata; chapter captions remain in the drafts.

Every scene draft must partition the canonical retained string by exact offsets.
Concatenating chapter/scene drafts in reading order must reproduce that string
byte-for-byte. This proves preservation under the stated normalization and
explicit scan-verified corrections; it
does not certify every transcription character against the scanned page.

## Reading-order and chronology cautions

The historical preface discusses late events and superseded scholarship. It is
preserved as commentary, without physical-presence snapshots. Its disclosures
do not authorize early aliases, portraits, relationships or inventory metadata.
Keep optional modern reading notes distinct from the historical introduction.

There is no established date for every episode. Do not turn chapter order into
an asserted historical calendar. Narrated recollection, prophecy, mistaken
reports and a person’s direct presence must remain distinct. Repeated names,
generations, several sword episodes and changing heraldic/disguised appearances
need particular source-by-source care. The source’s explicit uncertainty about
London’s church in I.5 must remain uncertainty, rather than a St Paul’s marker.

Book VII’s tournament names Turquine and Carados alive after their earlier
narrated deaths. Preserve this contradiction for the chronology audit, without
inventing resurrection or extra people. Chapter order is reading order, not
proof that every tale occurs later than the preceding tale.

## Later opened scan checks

At X.53 (II leaf 62 / printed 58), restore and for transcript ad. At XVII.18
(II leaf 266 / printed 262), restore they for transcript thy. At XVII.2
(II leaf 242 / printed 238), restore the printed marvellous place for transcript
marvellous pace. Each is pinned in SOURCE_CORRECTIONS.json; raw downloads remain
unchanged. The same opened pages and leaves 365 / printed 361 and 399 / printed
395 confirm fair child and rich, afroe and your lord respectively. These
printed oddities stay unchanged; SOURCE_RETAINED_READINGS.json distinguishes
verified source readings from transcription corrections. This remains targeted
visual review, not a claim of line-by-line collation of all 833 leaves.
