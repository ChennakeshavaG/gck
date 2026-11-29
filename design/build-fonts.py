"""Cuts the heading and code fonts down to what the site uses.

Recursive is one font with five dials. The full file is 305 KB because it can
be set anywhere on all five. The site only ever uses two settings:

  headings  proportional, fully casual   MONO 0, CASL 1
  code      fixed width, straight        MONO 1, CASL 0

This script fixes those dials in place and writes one small file per setting,
keeping only the weight dial (300 to 800). The result looks the same.

Run it again only if the settings above change:

  python3 -m venv /tmp/fontenv && /tmp/fontenv/bin/pip install fonttools brotli
  /tmp/fontenv/bin/python design/build-fonts.py

Source: the full files in node_modules/@fontsource-variable/recursive.
Licence: SIL Open Font License, which allows modified copies.
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

root = Path(__file__).resolve().parent.parent
source = root / 'node_modules/@fontsource-variable/recursive/files'
out = root / 'src/fonts'

CUTS = {
    'head': {'MONO': 0, 'CASL': 1},
    'mono': {'MONO': 1, 'CASL': 0},
}

for subset in ('latin', 'latin-ext'):
    for name, dials in CUTS.items():
        font = TTFont(source / f'recursive-{subset}-full-normal.woff2')
        # Upright only (slnt 0), default letter shapes (CRSV 0.5), weights 300 to 800.
        limits = {**dials, 'slnt': 0, 'CRSV': 0.5, 'wght': (300, 800)}
        cut = instancer.instantiateVariableFont(font, limits)
        cut.flavor = 'woff2'
        target = out / f'recursive-{name}-{subset}.woff2'
        cut.save(target)
        print(f'{target.name}: {target.stat().st_size / 1024:.0f} KB')
