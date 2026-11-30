"""Find long gaps between the transcription and independently retained scan OCR.

OCR is noisy and is not used to replace prose. Seven-word exact anchors identify
large possible omissions for human review; this is not visual proofreading.
"""
import bisect
from collections import defaultdict
import gzip
import json
from pathlib import Path
import re

BASE = Path(__file__).resolve().parent

def words(s):
    return re.findall(r'[^\W_]+', s.casefold())

def compare(volume, sections):
    ocr = gzip.decompress((BASE / 'source' / f'ia-volume-{volume}-ocr.txt.gz').read_bytes()).decode('utf-8')
    ocr = re.sub(r'-\s*\n\s*', '', ocr)
    left = words(ocr)
    right = words('\n'.join(s['text'] for s in sections if s['volume'] == volume and s['kind'] == 'narrative'))
    width = 7
    positions = defaultdict(list)
    for j in range(len(right) - width + 1):
        positions[tuple(right[j:j+width])].append(j)
    candidates = []
    for i in range(0, len(left) - width + 1, width):
        found = positions.get(tuple(left[i:i+width]), [])
        if len(found) == 1:
            candidates.append((i, found[0]))
    # Longest increasing subsequence discards out-of-order matching phrases.
    tails, tail_indices, previous = [], [], []
    for index, (_, j) in enumerate(candidates):
        pos = bisect.bisect_left(tails, j)
        previous.append(tail_indices[pos-1] if pos else -1)
        if pos == len(tails):
            tails.append(j)
            tail_indices.append(index)
        else:
            tails[pos] = j
            tail_indices[pos] = index
    path, k = [], tail_indices[-1]
    while k >= 0:
        path.append(candidates[k])
        k = previous[k]
    path.reverse()
    gaps = []
    for (a,b), (c,d) in zip(path, path[1:]):
        left_gap, right_gap = c-a-width, d-b-width
        if left_gap > 80 or right_gap > 80:
            gaps.append({'ocrOffset':a+width, 'transcriptionOffset':b+width,
                         'ocrWords':left_gap, 'transcriptionWords':right_gap,
                         'ocr':' '.join(left[a+width:c]), 'transcription':' '.join(right[b+width:d])})
    return {'volume':volume, 'ocrWords':len(left), 'transcriptionWords':len(right),
            'orderedExactAnchors':len(path), 'firstAnchor':path[0], 'lastAnchor':path[-1],
            'transcriptionWordsBeforeFirstAnchor':path[0][1],
            'transcriptionWordsAfterLastAnchor':len(right)-path[-1][1]-width, 'longGaps':gaps}

def main():
    sections = json.loads((BASE / 'source-sections.json').read_text(encoding='utf-8'))
    comparisons = [compare(v, sections) for v in (1,2)]
    result = {'status':'AUTOMATED OMISSION SCREEN; long gaps require source review; not visual proofreading',
              'method':'Seven-word exact anchors with monotonic order; gaps over 80 words recorded in full. OCR line-end hyphenation joined; case and punctuation ignored.',
              'volumes':comparisons}
    (BASE / 'SCAN_COMPARISON.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
    for c in comparisons:
        print({k:v for k,v in c.items() if k != 'longGaps'}, 'long gaps:',len(c['longGaps']))

if __name__ == '__main__':
    main()
