"""Cuts the heading and code fonts down to what the site uses.

Recursive is one font with five dials. The full file is 305 KB because it can
be set anywhere on all five. The site only ever uses two settings:

  headings  proportional, fully casual   MONO 0, CASL 1
  code      fixed width, straight        MONO 1, CASL 0   (upright, and italic)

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

# The code font comes upright and as a true italic (slant fixed at -15), in
# separate files: the italic is only fetched by pages that use it.
CUTS = {
    'head': {'MONO': 0, 'CASL': 1, 'slnt': 0},
    'mono': {'MONO': 1, 'CASL': 0, 'slnt': 0},
    'mono-italic': {'MONO': 1, 'CASL': 0, 'slnt': -15},
}

for subset in ('latin', 'latin-ext'):
    for name, dials in CUTS.items():
        font = TTFont(source / f'recursive-{subset}-full-normal.woff2')
        # Default letter shapes (CRSV 0.5: cursive forms appear by themselves when
        # slanted), weights 300 to 800.
        limits = {**dials, 'CRSV': 0.5, 'wght': (300, 800)}
        cut = instancer.instantiateVariableFont(font, limits)
        cut.flavor = 'woff2'
        target = out / f'recursive-{name}-{subset}.woff2'
        cut.save(target)
        print(f'{target.name}: {target.stat().st_size / 1024:.0f} KB')
