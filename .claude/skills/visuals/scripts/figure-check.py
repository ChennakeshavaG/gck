#!/usr/bin/env python3
"""Check the visuals of one or more posts against the rules in ../SKILL.md.

Usage: python3 -I figure-check.py POST.md [POST.md ...]

For each post it prints:
  - how much prose there is, how many figures and demos, and which sections open
    without a visual;
  - for each figure: its viewBox, how many labels it carries, how long they are, how
    big the labels come out on a phone and on a laptop, and anything that breaks a rule.

A line marked "!" breaks a rule of the skill. A line marked "?" is worth a look but may be
right. The script reads the Markdown only; it does not render anything, so the figure still
has to be looked at in a browser (see "Check before showing" in the skill).
"""
import re
import sys
from pathlib import Path

# The site's fonts are cut down to the characters listed in fonts.css. A character outside
# them is drawn in some other font on the reader's device, which looks out of place and
# may be missing. Figure text uses the mono font; every family here shares the same ranges.
FONTS_CSS = Path(__file__).resolve().parents[4] / "src" / "styles" / "fonts.css"

# How wide the drawing is on screen. The figure box has 14 px padding and a 1 px border
# inside the text column, so on a 375 px phone the drawing is 305 px wide, at 320 px it is
# 250 px, and on a laptop the column makes it 609 px unless the site caps it.
DRAWN_PHONE = 305
DRAWN_SMALL_PHONE = 250
DRAWN_LAPTOP = 609
CAP = 360          # proposed cap on the drawn width (see the skill, "Site settings")
LABEL_UNITS = 11   # .fig-text and .fig-note are 11 user units in global.css

NEW_VIEWBOX_WIDTH = 300   # new figures are drawn 300 units wide
MAX_LABEL_CHARS = 16      # a label on a mark: one to three words
MAX_NOTE_CHARS = 32       # a note: one short line
MAX_TEXTS = 14            # more than this and the figure is busy: split it or move words out
MAX_STRONG_LABELS = 4     # full-contrast labels; the rest are muted notes


def prose_and_sections(text):
    """Return (prose word count, list of section headings that have no visual)."""
    body = text.split("\n## Figures", 1)[0]
    body = re.sub(r"^---\n.*?\n---\n", "", body, flags=re.S)       # front matter
    sections, current, has_visual = [], "(opening)", False
    words = 0
    in_code = False
    for line in body.splitlines():
        if line.startswith("```"):
            if not in_code and (line.startswith("```figure") or line.startswith("```js canvas")):
                has_visual = True
            in_code = not in_code
            continue
        if in_code:
            continue
        if line.startswith("## ") or line.startswith("### "):
            sections.append((current, has_visual))
            current, has_visual = line.lstrip("# ").strip(), False
            continue
        words += len(re.findall(r"[A-Za-z0-9']+", line))
    sections.append((current, has_visual))
    skip = {"What to remember", "Test yourself", "(opening)"}
    missing = [name for name, ok in sections if not ok and name not in skip]
    return words, missing


def figures(text):
    """Yield (name, code) for every html figure block under ## Figures."""
    for m in re.finditer(r"^```html figure=(\S+)\n(.*?)^```", text, flags=re.S | re.M):
        yield m.group(1), m.group(2)


def font_ranges():
    """Return the code point ranges the site's fonts cover, from fonts.css."""
    if not FONTS_CSS.exists():
        return []
    ranges = []
    for spec in re.findall(r"unicode-range:([^;]+);", FONTS_CSS.read_text(encoding="utf-8")):
        for part in spec.split(","):
            m = re.match(r"\s*U\+([0-9A-Fa-f]+)(?:-([0-9A-Fa-f]+))?", part)
            if m:
                lo = int(m.group(1), 16)
                ranges.append((lo, int(m.group(2) or m.group(1), 16)))
    return ranges


RANGES = font_ranges()


def missing_glyphs(text):
    """Characters in text that the site's fonts do not have."""
    if not RANGES:
        return set()
    return {ch for ch in text if not any(lo <= ord(ch) <= hi for lo, hi in RANGES)}


def label_px(vb_width, drawn):
    return LABEL_UNITS * drawn / vb_width


def check_figure(name, code):
    out = []
    vb = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', code)
    if not vb:
        return [f"  ! {name}: no viewBox"]
    w, h = float(vb.group(1)), float(vb.group(2))
    texts = re.findall(r'<text[^>]*class="([^"]*)"[^>]*>(.*?)</text>', code, flags=re.S)
    strong = [re.sub(r"<[^>]+>", "", t) for c, t in texts if "fig-text" in c]
    notes = [re.sub(r"<[^>]+>", "", t) for c, t in texts if "fig-note" in c]
    other = [re.sub(r"<[^>]+>", "", t) for c, t in texts if "fig-text" not in c and "fig-note" not in c]
    words = sum(len(t.split()) for _, t in texts)
    # Numbers and single letters in a drawn table (0, 1, 6.1, G3) are cells, not labels to read.
    cell = re.compile(r"^\s*([\d.,%+\-/ ]+|[A-Za-z]\d*|\.\.\.)\s*$")
    word_labels = [t for _, t in texts if not cell.match(re.sub(r"<[^>]+>", "", t))]
    strong = [s for s in strong if not cell.match(s)]
    notes = [s for s in notes if not cell.match(s)]
    phone = label_px(w, DRAWN_PHONE)
    small = label_px(w, DRAWN_SMALL_PHONE)
    laptop_now = label_px(w, DRAWN_LAPTOP)
    laptop_cap = label_px(w, min(CAP, DRAWN_LAPTOP))
    out.append(f"  {name}: viewBox {w:g}x{h:g}, {len(word_labels)} word labels ({len(strong)} strong, "
               f"{len(notes)} muted) and {len(texts) - len(word_labels)} table cells, {words} words; labels render {phone:.1f}px at 375, "
               f"{small:.1f}px at 320, {laptop_now:.1f}px on a laptop ({laptop_cap:.1f}px with the cap)")
    if w != NEW_VIEWBOX_WIDTH:
        out.append(f"    ? viewBox is {w:g} units wide; new figures use {NEW_VIEWBOX_WIDTH} so labels come out about 11px on a phone")
    if len(word_labels) > MAX_TEXTS:
        out.append(f"    ! {len(word_labels)} word labels: split into panels, or move words to the caption or a table")
    if len(strong) > MAX_STRONG_LABELS:
        out.append(f"    ? {len(strong)} full-contrast labels: keep fig-text for what carries the point, fig-note for the rest")
    for t in strong:
        if len(t.strip()) > MAX_LABEL_CHARS:
            out.append(f'    ? label "{t.strip()}" is {len(t.strip())} characters (aim for {MAX_LABEL_CHARS} or fewer)')
    for t in notes:
        if len(t.strip()) > MAX_NOTE_CHARS:
            out.append(f'    ? note "{t.strip()}" is {len(t.strip())} characters (aim for {MAX_NOTE_CHARS} or fewer; longer belongs in the caption)')
    shown = "".join(re.sub(r"<[^>]+>", "", t) for _, t in texts)
    shown = re.sub(r"&[a-z]+;|&#x?[0-9a-fA-F]+;", "", shown)   # entities are checked as typed characters only
    for ch in sorted(missing_glyphs(shown)):
        out.append(f'    ! "{ch}" (U+{ord(ch):04X}) is not in the site\'s fonts; write it in words or draw it')
    if other:
        out.append(f"    ? {len(other)} text elements use their own class; check they are sized by the site's classes")
    if re.search(r"font-size|font-family|#[0-9a-fA-F]{3,6}\b|rgb\(|hsl\(", code):
        out.append("    ! a size, font or colour is written directly; use the site's classes and tokens")
    if re.search(r"\n\s*\n", code):
        out.append("    ! a blank line inside the figure: the build stops on it")
    if 'role="img"' not in code or "aria-label" not in code:
        out.append('    ! missing role="img" or aria-label (the aria-label states what the figure shows)')
    for cls in set(re.findall(r'class="([^"]+)"', code)):
        for c in cls.split():
            if not (c.startswith("fig-") or c.startswith(name)):
                out.append(f'    ! class "{c}" does not start with the figure name "{name}" or "fig-"')
    for i in set(re.findall(r'id="([^"]+)"', code)):
        if not i.startswith(name):
            out.append(f'    ! id "{i}" does not start with the figure name "{name}"')
    return out


def main(paths):
    for path in paths:
        text = open(path, encoding="utf-8").read()
        words, missing = prose_and_sections(text)
        figs = list(figures(text))
        demos = re.findall(r"^```js canvas(.*)$", text, flags=re.M)
        print(f"== {path}")
        print(f"  prose: {words} words; {len(figs)} figures; {len(demos)} demos; "
              f"about {words // max(1, len(figs) + len(demos))} words per visual")
        for name in missing:
            print(f'  ? section "{name}" has no visual')
        for d in demos:
            if "hide-code" not in d:
                print(f"  ? demo{d} shows its code on the page (hide-code hides it)")
        for name, code in figs:
            for line in check_figure(name, code):
                print(line)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1:])
