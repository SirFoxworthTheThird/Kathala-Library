"""Cache the selected Everyman witnesses; never silently refresh pinned bytes.

Requires requests. Run with --output <source-directory>.
The MediaWiki parse API only renders text; it does not edit Wikisource.
"""
import argparse
import gzip
import hashlib
import json
from pathlib import Path
import requests

UA = 'KathalaReadingEdition/1.0 (https://github.com/SirFoxworthTheThird/Kathala-Library)'
API = 'https://en.wikisource.org/w/api.php'

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    records = []

    def acquire(name, url, params=None):
        path = args.output / name
        prepared = requests.Request('GET', url, params=params).prepare().url
        if path.exists():
            data = gzip.decompress(path.read_bytes())
        else:
            response = requests.get(url, params=params, headers={'User-Agent': UA}, timeout=180)
            response.raise_for_status()
            data = response.content
            path.write_bytes(gzip.compress(data, mtime=0))
        records.append({'file': name, 'url': prepared, 'bytes': len(data),
                        'sha256': hashlib.sha256(data).hexdigest()})
        print(f'{name}: {len(data):,} bytes', flush=True)
        return data

    for volume, start, end in [(1, 9, 431), (2, 5, 415)]:
        payload = {'action': 'parse', 'format': 'json', 'contentmodel': 'wikitext',
                   'text': f'<pages index="Le Morte d\'Arthur - Volume {volume}.djvu" from="{start}" to="{end}" />',
                   'prop': 'text|limitreportdata'}
        data = acquire(f'volume-{volume}-render.json.gz', API, payload)
        result = json.loads(data)
        assert 'parse' in result and 'error' not in result, result
        for limit in result['parse'].get('limitreportdata', []):
            if limit['name'] in ['limitreport-postexpandincludesize', 'limitreport-unstrip-size']:
                assert int(limit['0']) < int(limit['1']), limit
        ident = f'lemortedarthur0{volume}malo'
        metadata = acquire(f'ia-volume-{volume}-metadata.json.gz', 'https://archive.org/metadata/' + ident)
        md = json.loads(metadata)
        assert md['metadata']['date'] == '1906'
        names = [f['name'] for f in md['files'] if f['name'].endswith('_djvu.txt')]
        assert len(names) == 1
        acquire(f'ia-volume-{volume}-ocr.txt.gz', f'https://archive.org/download/{ident}/{names[0]}')

    for name, page in [('wikisource-edition.html.gz', "Le_Morte_d'Arthur"),
                       ('wikisource-volume-1.html.gz', "Le_Morte_d'Arthur/Volume_1"),
                       ('wikisource-volume-2.html.gz', "Le_Morte_d'Arthur/Volume_II")]:
        acquire(name, 'https://en.wikisource.org/wiki/' + page)
    manifest = {'edition': 'Everyman’s Library 45–46, first published 1906',
                'acquiredOn': '2026-11-03', 'userAgent': UA,
                'note': 'Rendered Wikisource reprint witnesses and independent scan OCR retained for comparison. Archive records are labelled 1906; actual scanned colophons are 1935 and 1934. See SOURCE_DECISIONS.md.',
                'files': records}
    (args.output / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')

if __name__ == '__main__':
    main()
