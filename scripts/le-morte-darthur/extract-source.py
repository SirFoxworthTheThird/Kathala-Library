"""Deterministic extraction from the pinned Everyman page transclusions.

Python 3 + beautifulsoup4==4.15.0. No network access.
HTML/typography is normalized; no narrative is rewritten or modernized here.
"""
import gzip
import hashlib
import json
from collections import Counter
from pathlib import Path
import re
from bs4 import BeautifulSoup, NavigableString, Tag

BASE = Path(__file__).resolve().parent
SOURCE = BASE / 'source'
COUNTS = [27, 19, 15, 28, 12, 18, 35, 41, 43, 88, 14, 14, 20, 10, 6, 17, 23, 25, 13, 22, 13]

def digest(data):
    return hashlib.sha256(data).hexdigest()

def norm(text):
    return re.sub(r'\s+', ' ', text.replace('\u200b', '').replace('\ufeff', '')).strip()

def roman(text):
    values = dict(I=1, V=5, X=10, L=50, C=100, D=500, M=1000)
    return sum(-values[c] if i + 1 < len(text) and values[c] < values[text[i+1]] else values[c]
               for i, c in enumerate(text))

def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')

def extract_volume(volume):
    data = json.loads(gzip.decompress((SOURCE / f'volume-{volume}-render.json.gz').read_bytes()))
    soup = BeautifulSoup(data['parse']['text']['*'], 'html.parser')
    root = soup.select_one('.prp-pages-output')
    assert root
    assert not root.select('.error, .mw-ext-cite-error, .mw-ext-cite-warning, a.new')
    pages = [{'index': int(x['data-page-index']), 'printed': x['data-page-number'],
              'quality': int(x['data-page-quality'])} for x in root.select('.pagenum')]
    expected = set(range(9, 432)) - {30} if volume == 1 else set(range(5, 416))
    assert {p['index'] for p in pages} == expected, 'Missing page other than volume I blank leaf 30'
    assert len(pages) == len(expected) and all(p['quality'] in (3, 4) for p in pages)
    # Later Wikisource textual annotations are not part of the printed edition.
    # Preserve their source bytes and an exclusion record, not their prose in the PWK.
    notes, excluded, note_targets = [], [], {}
    for ref in soup.select('.reference-text'):
        text = norm(ref.get_text())
        parent = ref.parent
        target = parent.get('id')
        if 'Wikisource contributor note' in text:
            excluded.append({'kind': 'later-contributor-note', 'target': target, 'text': text})
            note_targets[target] = None
        elif target:
            notes.append({'target': target, 'text': text})
            note_targets[target] = text
        else:
            # A cross-page footnote continuation was orphaned by Wikisource's
            # reference renderer. Its position is verified against the scan/OCR.
            assert volume == 1 and text.startswith('Stephens’ Gododin, pp. 352–3;')
            excluded.append({'kind': 'relocated-note-continuation', 'target': 'cite_note-p23-4-35', 'text': text})
    continuations = [x for x in excluded if x['kind'] == 'relocated-note-continuation']
    for item in continuations:
        original = next(x for x in notes if x['target'] == item['target'])
        assert original['text'].endswith('found in Thomas')
        original['text'] += ' ' + item['text']
        note_targets[original['target']] = original['text']
    # Numbers displayed by MediaWiki differ from internal citation IDs after a
    # continued footnote. Resolve actual hrefs, never assume id == visible number.
    for ref in soup.select('sup.reference'):
        link = ref.find('a')
        target = link['href'].split('#')[-1]
        assert target in note_targets, f'Unresolved footnote {target}'
        if note_targets[target] is None:
            ref.decompose()
        else:
            label = norm(ref.get_text())
            next(x for x in notes if x['target'] == target)['label'] = label
            ref.replace_with(label)
    for node in list(soup.select('style, script, link, .ws-noexport, .mw-cite-backlink, ol.references')):
        if node.parent:
            node.decompose()
    blocks, buffer, buffer_pages = [], [], set()
    current_page = None

    def flush(kind='text'):
        text = ''.join(buffer)
        # Physical line wrapping is collapsed in prose; verse/glossary <br>
        # boundaries are explicitly retained as LF within a block.
        if '\x00' in text:
            text = '\n'.join(norm(line) for line in text.split('\x00'))
            text = text.strip()
        else:
            text = norm(text)
        if text:
            blocks.append({'kind': kind, 'text': text, 'volume': volume,
                           'pages': sorted(buffer_pages)})
        buffer.clear()
        buffer_pages.clear()

    def walk(node, verse=False):
        nonlocal current_page
        if isinstance(node, NavigableString):
            # BeautifulSoup comments must not become visible prose.
            if type(node) is NavigableString:
                buffer.append(str(node))
                if current_page is not None and str(node).strip():
                    buffer_pages.add(current_page)
            return
        if not isinstance(node, Tag):
            return
        classes = node.get('class', [])
        if 'pagenum' in classes:
            current_page = int(node['data-page-index'])
            return
        if node.name == 'br':
            buffer.append('\x00' if verse else ' ')
            return
        heading = node.get('role') == 'heading' or node.name in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6')
        if heading:
            flush()
            for child in node.descendants:
                if isinstance(child, NavigableString) and type(child) is NavigableString:
                    buffer.append(str(child))
                elif isinstance(child, Tag) and child.name == 'br':
                    buffer.append(' ')
            if current_page is not None:
                buffer_pages.add(current_page)
            text = norm(''.join(buffer))
            kind = 'book' if re.fullmatch(r'Book [IVXLCDM]+', text) else 'chapter' if re.fullmatch(r'Chapter [IVXLCDM]+', text) else 'caption' if 'wst-subsubheading' in classes else 'heading'
            flush(kind)
            return
        boundary = node.name in ('p', 'div', 'li', 'tr', 'blockquote')
        if boundary:
            flush()
        for child in node.children:
            walk(child, verse or 'poem' in classes)
        if boundary:
            flush()

    walk(root)
    flush()
    # An independent whole-DOM text check catches text outside <p>, including
    # naked epigraphs, colophons and verse. Section selection happens afterward.
    compact = lambda s: re.sub(r'\s+', '', s.replace('\u200b', '').replace('\ufeff', ''))
    assert compact(root.get_text()) == compact(''.join(b['text'] for b in blocks)), 'DOM text lost during block extraction'
    assert all('label' in n for n in notes)
    return blocks, pages, notes, excluded

def main():
    manifest = json.loads((SOURCE / 'manifest.json').read_text(encoding='utf-8'))
    for record in manifest['files']:
        raw = gzip.decompress((SOURCE / record['file']).read_bytes())
        assert len(raw) == record['bytes'] and digest(raw) == record['sha256'], record['file']
    sections, exclusions, page_inventory = [], [], {}
    for volume in (1, 2):
        blocks, pages, notes, omitted = extract_volume(volume)
        page_inventory[str(volume)] = pages
        exclusions.extend({'volume': volume, **x} for x in omitted)
        first_book = next(i for i, b in enumerate(blocks) if b['kind'] == 'book')
        last = len(blocks)
        if volume == 1:
            preface = next(i for i, b in enumerate(blocks) if b['text'] == 'CAXTON’S ORIGINAL PREFACE')
            # KING ARTHUR is a repeated running/title display, not narrative.
            before_book = blocks[:first_book]
            title = [b for b in before_book[preface:] if b['text'] == 'KING ARTHUR']
            intro = before_book[:preface]
            caxton = [b for b in before_book[preface:] if b not in title]
            sections.extend([{'id': 'rhys-introduction', 'kind': 'front-matter', 'title': 'John Rhys — Preface', 'volume': 1, 'blocks': intro},
                             {'id': 'rhys-notes', 'kind': 'notes', 'title': 'Notes to John Rhys’s Preface', 'volume': 1,
                              'blocks': [{'kind': 'note', 'text': n['label'] + ' ' + n['text'], 'volume': 1, 'pages': []} for n in notes]},
                             {'id': 'caxton-preface', 'kind': 'front-matter', 'title': 'Caxton’s Original Preface', 'volume': 1, 'blocks': caxton}])
            exclusions.extend({'volume': volume, 'kind': 'repeated-narrative-title', 'block': b} for b in title)
        else:
            exclusions.append({'volume': volume, 'kind': 'duplicate-volume-preliminaries', 'blocks': blocks[:first_book]})
            assert not notes, 'Printed notes in volume II require an explicit retention decision'
            last = next(i for i, b in enumerate(blocks) if b['text'] == 'GLOSSARY')
        book, current, pending_book = None, None, None
        for block in blocks[first_book:last]:
            if block['text'] in ('KING ARTHUR', 'END OF VOL. I.'):
                exclusions.append({'volume': volume, 'kind': 'volume-title-or-colophon', 'block': block})
                continue
            if block['kind'] == 'book':
                book = roman(block['text'].split()[-1])
                pending_book = block
                continue
            if block['kind'] == 'chapter':
                chapter = roman(block['text'].split()[-1])
                current = {'id': f'book-{book}-chapter-{chapter}', 'kind': 'narrative', 'book': book,
                           'chapter': chapter, 'volume': volume, 'title': f'Book {book}, Chapter {chapter}', 'blocks': []}
                sections.append(current)
                if pending_book is not None:
                    current['blocks'].append(pending_book)
                    pending_book = None
            assert current is not None, block
            current['blocks'].append(block)
            if block['kind'] == 'caption':
                current['sourceCaption'] = block['text']
        if volume == 2:
            sections.append({'id': 'glossary', 'kind': 'glossary', 'title': 'Glossary', 'volume': 2, 'blocks': blocks[last:]})
    narrative = [s for s in sections if s['kind'] == 'narrative']
    for book, count in enumerate(COUNTS, 1):
        assert [s['chapter'] for s in narrative if s['book'] == book] == list(range(1, count + 1)), f'Book {book}'
    assert len(narrative) == sum(COUNTS) == 503
    assert len({s['id'] for s in sections}) == len(sections)
    assert all(s['blocks'] for s in sections)
    # Correct transcription defects only with a retained, opened scan witness.
    # The downloaded transcription is never rewritten; the editorial delta is
    # explicit and guarded against missing/repeated matches.
    corrections = json.loads((BASE / 'SOURCE_CORRECTIONS.json').read_text(encoding='utf-8'))
    for correction in corrections:
        scan = (BASE / correction['scan']).read_bytes()
        assert digest(scan) == correction['scanSha256'], correction['scan']
        section = next(s for s in sections if s['id'] == correction['section'])
        assert sum(b['text'].count(correction['from']) for b in section['blocks']) == 1, correction
        for block in section['blocks']:
            if correction['from'] in block['text']:
                block['text'] = block['text'].replace(correction['from'], correction['to'])
    # XX.16's caption is a plain paragraph in this transcription rather than
    # a semantic heading. Classify its printed caption without changing text.
    for s in narrative:
        if 'sourceCaption' not in s:
            assert s['id'] == 'book-20-chapter-16'
            caption = s['blocks'][1]
            assert caption['text'] == 'OF THE COMMUNICATION BETWEEN SIR GAWAINE AND SIR LAUNCELOT, WITH MUCH OTHER LANGUAGE'
            caption['kind'] = 'caption'
            s['sourceCaption'] = caption['text']
    for i, s in enumerate(sections):
        s['text'] = '\n\n'.join(b['text'] for b in s['blocks']) + ('\n' if i == len(sections)-1 else '\n\n')
        s['sha256'] = digest(s['text'].encode('utf-8'))
    retained = ''.join(s['text'] for s in sections)
    (BASE / 'retained-source.txt').write_text(retained, encoding='utf-8', newline='\n')
    write_json(BASE / 'source-sections.json', sections)
    write_json(BASE / 'EXTRACTION_AUDIT.json', {
        'status': 'SOURCE EXTRACTION; scan-comparison and narrative scene review are separate gates',
        'sections': len(sections), 'narrativeChapters': len(narrative), 'bookChapterCounts': COUNTS,
        'retainedSha256': digest(retained.encode('utf-8')), 'pages': page_inventory,
        'qualityCounts': dict(Counter(str(p['quality']) for ps in page_inventory.values() for p in ps)),
        'exclusionsAndRelocations': exclusions,
        'scanVerifiedCorrections': corrections,
        'normalization': 'Decode HTML entities; collapse layout whitespace in prose; preserve explicit verse/glossary br as LF; remove page numbers, styles, backlinks and later contributor-note markers; retain printed notes with resolved labels. Join the documented orphan continuation. Headings remain source words; book/chapter numbers also carried as metadata.'})
    print(f'Extracted {len(sections)} sections / {len(narrative)} narrative chapters. Not a released edition.')

if __name__ == '__main__':
    main()
