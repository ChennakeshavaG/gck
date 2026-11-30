#!/usr/bin/env python3
"""Turn a meeting transcript (.vtt from Teams) into anonymous speaker turns, split into parts.

Usage:
  python3 -I transcript.py TRANSCRIPT.vtt OUTDIR [--minutes 20]

Writes OUTDIR/merged.txt (one line per speaker turn: "[hh:mm:ss] Instructor: ...") and
OUTDIR/part-1.txt, part-2.txt, ... each about --minutes long, cut at the longest pause near
each boundary, so one agent can clean each part. Prints the cut points and the speaker count.

The speaker who said the most words is labelled "Instructor"; everyone else is "Student 1",
"Student 2", ... in order of first speaking, so no speaker label carries a name. Names said
aloud inside the speech (the instructor introducing herself, a student addressed by name)
are still in the text: the agents that clean each part must remove them. The raw .vtt holds
full names and must stay out of git (see .gitignore).
"""
import re, sys, os

def sec(t):
    h, m, s = t.split(':')
    return int(h) * 3600 + int(m) * 60 + float(s)

def stamp(x):
    x = int(x)
    return f"{x // 3600:02d}:{x % 3600 // 60:02d}:{x % 60:02d}"

def main(src, outdir, minutes=20):
    text = open(src, encoding='utf-8').read().replace('\r', '')
    cues = []
    for block in text.split('\n\n'):
        m = re.search(r'(\d+:\d\d:\d\d\.\d+) --> (\d+:\d\d:\d\d\.\d+)', block)
        if not m:
            continue
        body = block[m.end():].split('\n', 1)[1] if '\n' in block[m.end():] else ''
        sm = re.search(r'<v ([^>]*)>', body)
        speaker = sm.group(1).strip(' .') if sm else '?'
        words = re.sub(r'<[^>]+>', '', body).replace('\n', ' ').strip()
        if words:
            cues.append((sec(m.group(1)), sec(m.group(2)), speaker, words))
    cues.sort(key=lambda c: c[0])

    # Who talked most is the instructor.
    count = {}
    for _, _, sp, w in cues:
        count[sp] = count.get(sp, 0) + len(w.split())
    instructor = max(count, key=count.get)
    label = {instructor: 'Instructor'}
    for _, _, sp, _ in cues:
        if sp not in label:
            label[sp] = f'Student {len(label)}'

    # Merge consecutive cues by the same speaker into one turn (gap under 8 s, turn under 60 s).
    turns = []
    for start, end, sp, w in cues:
        who = label[sp]
        last = turns[-1] if turns else None
        if last and last['who'] == who and start - last['end'] < 8 and start - last['start'] < 60:
            last['text'] += ' ' + w
            last['end'] = end
        else:
            turns.append({'start': start, 'end': end, 'who': who, 'text': w})

    os.makedirs(outdir, exist_ok=True)
    line = lambda t: f"[{stamp(t['start'])}] {t['who']}: {t['text']}"
    open(os.path.join(outdir, 'merged.txt'), 'w').write('\n'.join(map(line, turns)) + '\n')

    # Cut into parts of about `minutes`, each at the longest pause within 3 minutes of the target.
    first, last_t = turns[0]['start'], turns[-1]['end']
    cuts, target = [], first + minutes * 60
    while target < last_t - minutes * 30:
        best, best_gap = None, -1
        for i in range(1, len(turns)):
            if abs(turns[i]['start'] - target) <= 180:
                gap = turns[i]['start'] - turns[i - 1]['end']
                if gap > best_gap:
                    best, best_gap = i, gap
        if best is None:
            best = min(range(1, len(turns)), key=lambda i: abs(turns[i]['start'] - target))
        cuts.append(best)
        target = turns[best]['start'] + minutes * 60
    bounds = [0] + cuts + [len(turns)]
    for n in range(len(bounds) - 1):
        part = turns[bounds[n]:bounds[n + 1]]
        open(os.path.join(outdir, f'part-{n + 1}.txt'), 'w').write('\n'.join(map(line, part)) + '\n')
        print(f'part-{n + 1}: {stamp(part[0]["start"])} to {stamp(part[-1]["end"])}, {len(part)} turns')
    print(f'{len(turns)} turns, {len(label) - 1} students, instructor = the speaker with the most words')

if __name__ == '__main__':
    args = sys.argv[1:]
    if len(args) < 2:
        sys.exit(__doc__)
    mins = 20
    if '--minutes' in args:
        i = args.index('--minutes'); mins = int(args[i + 1]); del args[i:i + 2]
    main(args[0], args[1], mins)
