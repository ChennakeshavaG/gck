"""One-off: moves the scheduling essay, the About page and the n-body draft from
the old site, and replaces the 18 old Mermaid diagrams with figures and tables.
Kept as a record of how it was done; it is not part of the site.

  node design/convert-lessons.mjs      (first: the Canvas Lab lessons)
  python3 design/migrate-diagrams.py   (then this)

NOTE: after this ran, the figures were looked at in a browser and adjusted by
hand in the Markdown files (box widths, label positions, a few labels). Do not
run this again: it would undo those fixes. The Markdown files are the truth.

Each old diagram was read and redrawn in the form that explains its idea
best: fourteen became figures (SVG, palette colours only, 360 units wide so
they read on a phone) and four became tables.
"""
import re
from pathlib import Path

OLD = Path.home() / 'me/src'
NEW = Path(__file__).resolve().parent.parent / 'src/content'


# ── Small helpers for drawing: every figure uses the same few shapes ──

def svg(name, height, label, *parts):
    marker = (f'  <defs>\n    <marker id="{name}-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">\n'
              f'      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>\n    </marker>\n  </defs>\n')
    body = '\n'.join('  ' + p for p in parts)
    return f'<svg viewBox="0 0 360 {height}" role="img" aria-label="{label}">\n{marker}{body}\n</svg>'

def box(x, y, w, h, focus=False):
    return f'<rect class="fig-box{" fig-focus" if focus else ""}" x="{x}" y="{y}" width="{w}" height="{h}" rx="4"/>'

def text(x, y, words, anchor='middle'):
    return f'<text class="fig-text" x="{x}" y="{y}" text-anchor="{anchor}">{words}</text>'

def note(x, y, words, anchor='middle'):
    return f'<text class="fig-note" x="{x}" y="{y}" text-anchor="{anchor}">{words}</text>'

DASH = ' stroke-dasharray="4 3"'

def line(d, dashed=False):
    return f'<path class="fig-line" d="{d}"{DASH if dashed else ""}/>'

def arrow(name, d, dashed=False):
    return f'<path class="fig-line" d="{d}" marker-end="url(#{name}-arrow)"{DASH if dashed else ""}/>'


# ── The scheduling essay's figures ──

def processes():
    n = 'processes'
    parts = [box(110, 8, 140, 40), text(180, 25, 'Browser process'), note(180, 39, 'one per Chrome instance'),
             line('M180 48 V70'), line('M45 70 H315'), note(188, 63, 'IPC via Mojo', 'start')]
    cells = [('Renderer', 'example.com', ''), ('Renderer', 'ads.com', '(OOPIF)'), ('Renderer', 'youtube.com', '(OOPIF)'), ('GPU / Viz', 'one shared', '')]
    for cx, (a, b, c) in zip((45, 135, 225, 315), cells):
        parts += [arrow(n, f'M{cx} 70 V88'), box(cx - 42, 90, 84, 56), text(cx, 108, a), note(cx, 123, b)]
        if c:
            parts.append(note(cx, 137, c))
    return svg(n, 154, 'One browser process talks to three renderer processes and one shared GPU process over Mojo', *parts)

def event_loop():
    n = 'event-loop'
    return svg(n, 292, 'The event loop: pick a task, run it, drain microtasks, render if it is time, then start again',
        box(80, 8, 260, 32), text(210, 28, '1. Pick the oldest runnable task'), arrow(n, 'M210 40 V56'),
        box(80, 58, 260, 32), text(210, 78, '2. Run it to completion'), arrow(n, 'M210 90 V106'),
        box(80, 108, 260, 46), text(210, 127, '3. Microtask checkpoint'), note(210, 142, 'drain the queue until it is empty'), arrow(n, 'M210 154 V170'),
        box(80, 172, 260, 32, True), text(210, 192, '4. Is it time to render?'), arrow(n, 'M210 204 V236'), note(218, 224, 'yes', 'start'),
        box(80, 238, 260, 46), text(210, 257, 'Update the rendering'), note(210, 272, 'rAF callbacks, style, layout, paint'),
        line('M80 188 H40'), note(60, 182, 'no'),
        arrow(n, 'M80 261 H40 V24 H78'))

def input_path():
    n = 'input-path'
    return svg(n, 416, 'An input event travels from the browser process to the compositor thread, which either handles it or posts it to the main thread',
        note(30, 14, 'BROWSER PROCESS', 'start'),
        box(30, 20, 300, 30), text(180, 39, 'Mouse, touch or key event from the OS'), arrow(n, 'M180 50 V64'),
        box(30, 66, 300, 30), text(180, 85, 'Hit-test: which renderer owns the pixel?'), arrow(n, 'M180 96 V128'),
        note(188, 112, 'IPC via Mojo', 'start'),
        note(30, 124, 'COMPOSITOR THREAD', 'start'),
        box(30, 130, 300, 30, True), text(180, 149, 'Handle it here, or post it to main?'),
        line('M30 145 H14 V305'), arrow(n, 'M14 197 H28'), arrow(n, 'M14 251 H28'), arrow(n, 'M14 305 H28'),
        box(30, 175, 300, 44), text(180, 193, 'Scroll or wheel, passive listener'), note(180, 208, 'handled here: smooth, no wait for JS'),
        box(30, 229, 300, 44), text(180, 247, 'Click, key, touchstart, touchend'), note(180, 262, 'posted to the main thread'),
        box(30, 283, 300, 44), text(180, 301, 'Area with a non-passive listener'), note(180, 316, 'posted to main, waits for preventDefault'),
        line('M330 251 H346 V385'), line('M330 305 H346'), arrow(n, 'M346 385 H332'),
        note(30, 352, 'MAIN THREAD', 'start'),
        box(30, 358, 300, 50), text(180, 378, 'Your event handler runs'), note(180, 394, 'then microtasks, and maybe a paint'))

# One timeline drawn to scale: 32 units per millisecond, starting at x = 40.
X = lambda t: 40 + t * 32

def timeline(n, label, bar, click, handler, delay, yields):
    parts = [note(40, 14, 'COMPOSITOR THREAD', 'start'), line(f'M40 30 H{X(9)}'),
             f'<circle class="fig-box fig-focus" cx="{X(click)}" cy="30" r="4"/>', note(X(click) + 8, 24, f'click arrives at {click} ms', 'start'),
             arrow(n, f'M{X(click)} 36 V70'), note(40, 66, 'MAIN THREAD', 'start')]
    parts += bar
    parts += [box(X(handler), 72, 32, 30, True), note(X(handler) + 16, 118, 'handler'),
              line(f'M{X(click)} 126 V132 H{X(handler)} V126'), note((X(click) + X(handler)) / 2, 146, f'input delay: {delay} ms'),
              note(40, 166, yields, 'start')]
    ticks = sorted({0, click, handler, 8})
    parts += [note(X(t), 184, f'{t} ms' if t == 8 else str(t)) for t in ticks]
    return svg(n, 190, label, *parts)

def click_during_task():
    return timeline('click-during-task', 'A click arrives 4 milliseconds into an 8 millisecond task and waits until the task ends',
                    [box(40, 72, 256, 30), text(168, 91, 'long task, 0 to 8 ms')], 4, 8, 4, 'the click waits until the task ends')

def antipattern_timeline():
    return timeline('yield-on-input-only', 'Yielding only when input is pending: the click still waits for the whole 8 millisecond task',
                    [box(40, 72, 256, 30), text(168, 91, 'process(item): 8 ms, uninterrupted')], 4, 8, 4, 'at 8 ms: input is pending, so it yields')

def chunked_timeline():
    chunks = []
    for i in range(5):
        chunks += [box(X(i), 72, 32, 30), text(X(i) + 16, 91, str(i + 1))]
    return timeline('yield-on-budget', 'With one millisecond chunks and a five millisecond budget, the click waits only one millisecond',
                    chunks, 4, 5, 1, 'at 5 ms: budget used or input pending: yield')

def peek():
    n = 'peek'
    return svg(n, 150, 'The main thread peeks at the compositor input queue with isInputPending and gets true back; nothing is removed from the queue',
        note(30, 14, 'COMPOSITOR THREAD', 'start'), box(30, 20, 300, 32), text(180, 40, 'input queue: click (4 ms), scroll (5 ms)'),
        note(30, 106, 'MAIN THREAD', 'start'), box(30, 112, 300, 32), text(180, 132, 'a task is running'),
        arrow(n, 'M110 112 V54', True), note(118, 86, 'isInputPending()', 'start'),
        arrow(n, 'M260 52 V110', True), note(268, 86, 'true', 'start'))

def inp():
    return svg('inp', 108, 'Interaction to Next Paint covers three parts in a row: input delay, processing, and presentation delay',
        line('M20 26 V20 H340 V26'), note(180, 14, 'INP: from the click to the next paint'),
        box(20, 34, 84, 34), text(62, 55, 'Input delay'), box(104, 34, 80, 34), text(144, 55, 'Processing'), box(184, 34, 156, 34), text(262, 55, 'Presentation delay'),
        note(62, 84, 'waiting'), note(144, 84, 'handlers'), note(262, 84, 'render and paint'),
        note(20, 102, 'click', 'start'), note(340, 102, 'paint', 'end'))

def yield_split():
    return svg('yield-split', 92, 'A yield ends task A; other tasks can run in the gap before task B, the continuation, starts',
        note(130, 16, 'await scheduler.yield()'), line('M130 20 V28'),
        box(20, 28, 110, 32), text(75, 48, 'Task A: part 1'),
        '<rect class="fig-line" x="134" y="28" width="92" height="32" rx="4" stroke-dasharray="4 3"/>', note(180, 48, 'other tasks'),
        box(230, 28, 110, 32, True), text(285, 48, 'Task B: part 2'),
        note(75, 78, 'ends at the yield'), note(285, 78, 'the continuation'))

def priorities():
    rungs = ['5  user-blocking, continuation', '4  user-blocking, fresh', '3  user-visible, continuation',
             '2  user-visible, fresh', '1  background, continuation', '0  background, fresh']
    parts = []
    for i, words in enumerate(rungs):
        y = 8 + i * 30
        parts += [box(20, y, 214, 26, i == 2), text(30, y + 17, words, 'start')]
    parts += [line('M234 81 H244'), note(248, 85, 'A2 lands here', 'start'), line('M234 111 H244'), note(248, 115, 'B is waiting', 'start')]
    return svg('priorities', 190, 'Six priority levels, highest first. A continuation sits one level above a fresh task of the same priority, so A2 runs before B', *parts)

def strategies():
    parts = [note(20, 16, 'Yield only when input is pending', 'start')]
    for x in (20, 95, 170):
        parts += [box(x, 22, 72, 24), text(x + 36, 38, '8 ms+')]
    parts += [note(20, 62, 'click waits a full chunk; idle page never yields', 'start'),
              note(20, 86, 'Fixed chunks of 500 nodes', 'start')]
    for x in (20, 158):
        parts += [box(x, 92, 135, 24), text(x + 67, 108, 'about 15 ms')]
    parts += [note(20, 132, 'click waits up to 15 ms; no adapting to load', 'start'),
              note(20, 156, '5 ms budget, or input pending: whichever first', 'start')]
    for i in range(7):
        parts += [box(20 + i * 48, 162, 45, 24, True), text(42 + i * 48, 178, '5 ms')]
    parts.append(note(20, 202, 'click waits at most 5 ms, busy or idle', 'start'))
    return svg('strategies', 210, 'Three ways to break up work, drawn to the same time scale: chunks of 8 milliseconds or more, fixed 15 millisecond chunks, and 5 millisecond chunks', *parts)

def frame():
    rows = [(8, 28, '1. Input events', None), (42, 28, '2. requestAnimationFrame callbacks', None), (76, 28, '3. Style and layout', None),
            (110, 28, '4. Paint and composite', None), (144, 46, '5. Idle window: requestIdleCallback', 'time left = next vsync minus now, max 50 ms'),
            (196, 28, '6. Timers (setTimeout), if time remains', None), (230, 28, '7. Microtasks, after every task', None)]
    parts = []
    for y, h, words, extra in rows:
        parts += [box(30, y, 300, h, extra is not None), text(42, y + 18, words, 'start')]
        if extra:
            parts.append(note(42, y + 34, extra, 'start'))
    parts.append(note(30, 276, 'top to bottom: the order within one frame', 'start'))
    return svg('frame', 284, 'The order of work in one frame; requestIdleCallback runs fifth, in the idle window after paint', *parts)


# ── Canvas Lab lesson 00's figures ──

def animation_loop():
    n = 'animation-loop'
    steps = ['1. Clear the whole canvas', '2. Update your data', '3. Redraw everything', '4. requestAnimationFrame']
    parts = []
    for i, words in enumerate(steps):
        y = 8 + i * 54
        parts += [box(80, y, 240, 32), text(200, y + 20, words)]
        if i < 3:
            parts.append(arrow(n, f'M200 {y + 32} V{y + 52}'))
    parts += [arrow(n, 'M80 186 H40 V24 H78'), note(80, 220, 'about 60 times a second', 'start')]
    return svg(n, 228, 'The animation loop: clear, update, redraw, ask for the next frame, and repeat about 60 times a second', *parts)

def canvas_pipeline():
    n = 'canvas-pipeline'
    steps = [('HTML page', 'browser parses'), ('canvas element', 'JS gets the context'), ('ctx draw calls', 'browser renders'), ('Pixels on screen', None)]
    parts = []
    for i, (words, after) in enumerate(steps):
        y = 8 + i * 62
        parts += [box(90, y, 180, 32, after is None), text(180, y + 20, words)]
        if after:
            parts += [arrow(n, f'M180 {y + 32} V{y + 60}'), note(188, y + 50, after, 'start')]
    return svg(n, 234, 'From the HTML page to the canvas element, to drawing calls on its context, to pixels on screen', *parts)


THREADS = '''| Thread | What it does |
| --- | --- |
| Main | Parses HTML and CSS, runs JavaScript, owns the DOM, style, layout, paint records and event dispatch |
| Compositor | Triages input events, scrolls, runs transform and opacity animations, hit-tests layers |
| Raster (several) | Turn paint records into bitmap tiles |
| IO | Receives Mojo IPC and routes it to the main or compositor thread |
| Worker (one per Web or Service Worker) | Its own event loop and its own JavaScript heap |'''

ORDERING = '''| Step | With `scheduler.yield()` | With `setTimeout(0)` |
| --- | --- | --- |
| 1 | Runs the first half of A: logs `A1`. The rest of A is queued as a continuation, one level above B | Runs the first half of A: logs `A1`. The rest of A is queued as a timer, a separate queue from the scheduler |
| 2 | The continuation outranks B: logs `A2` | B was queued first: logs `B` |
| 3 | Logs `B` | Logs `A2` |
| Result | A1, A2, B | A1, B, A2 |'''

CHOOSE = '''| If you need | Use |
| --- | --- |
| Text, forms, buttons | DOM and CSS |
| Shapes that stay sharp at any zoom | SVG |
| Shapes that respond to a click or hover | SVG |
| A game or a real-time visualisation | Canvas |
| More than 1,000 objects, or control of single pixels | Canvas (WebGL for 3D) |
| None of these | Start with SVG. Switch to Canvas if it becomes too slow |'''

def ref(name, caption):
    return f'```figure\n{name}\n{caption}\n```'

# What replaces each old diagram, in the order they appear. A string is used
# as it is (a table); a pair is a figure: (its code, its caption).
ESSAY = [
    (processes(), 'One browser process, a renderer per site, and one shared GPU process.'),
    THREADS,
    (event_loop(), 'One turn of the event loop.'),
    (input_path(), 'The path of an input event, and the three things the compositor thread can do with it.'),
    (click_during_task(), 'A click that arrives during a long task waits for the task to end.'),
    (peek(), 'isInputPending is a peek across threads. Nothing is taken out of the queue.'),
    (inp(), 'The three parts that make up Interaction to Next Paint.'),
    (yield_split(), 'A yield ends the current task. The rest of the function runs later, as a new task.'),
    (priorities(), "A continuation lands one level above a fresh task of the same priority."),
    ORDERING,
    None,  # the setTimeout walk-through: now a column of the table above
    (antipattern_timeline(), 'Yielding only when input is pending does not shorten the wait: the task still runs to its end.'),
    (chunked_timeline(), 'Small chunks with a time budget: the same click now waits 1 ms.'),
    (strategies(), 'The three strategies, drawn to the same time scale.'),
    (frame(), 'Where requestIdleCallback sits in a frame.'),
]
LESSON = [
    (animation_loop(), 'The animation loop.'),
    (canvas_pipeline(), 'How a drawing reaches the screen.'),
    CHOOSE,
]


def redraw(body, replacements):
    """Swaps each Mermaid block, in order, for its replacement, and returns the
    new body with a Figures section at the end."""
    sources, it = [], iter(replacements)
    def swap(match):
        item = next(it)
        if item is None:
            return ''
        if isinstance(item, str):
            return item
        code, caption = item
        name = re.search(r'marker id="([\w-]+)-arrow"', code).group(1)
        sources.append(f'```html figure={name}\n{code}\n```')
        return ref(name, caption)
    body, n = re.subn(r'^```mermaid\n.*?^```[ \t]*$', swap, body, flags=re.S | re.M)
    assert n == len(replacements), (n, len(replacements))
    return re.sub(r'\n{3,}', '\n\n', body).rstrip() + '\n\n## Figures\n\n' + '\n\n'.join(sources) + '\n'


def front(text):
    m = re.match(r'---\n(.*?)\n---\n', text, re.S)
    get = lambda key: (re.search(rf'^{key}:\s*(.*)$', m.group(1), re.M) or [None, None])[1]
    return get, text[m.end():]


# ── The scheduling essay ──
get, body = front((OLD / 'content/blog/browser-scheduling.mdx').read_text())
# The second walk-through's lead-in and result are folded into the table.
body = body.replace("Output: **A1, A2, B**, not A1, B, A2.", "With `scheduler.yield()` the output is **A1, A2, B**, not A1, B, A2.")
body = body.replace("Compare with `await new Promise(r => setTimeout(r, 0))` instead of `scheduler.yield()`:\n", "")
body = body.replace("Output: **A1, B, A2**. The continuation lost its place.", "With `await new Promise(r => setTimeout(r, 0))` in place of the yield, the output is **A1, B, A2**: the continuation lost its place.")
essay = f'---\ntitle: {get("title")}\ndate: {get("createdAt")}\ndescription: {get("description")}\n---\n\n' + redraw(body.strip(), ESSAY)
(NEW / 'library/browser-scheduling.md').write_text(essay)

# ── Canvas Lab lesson 00 ──
lesson = NEW / 'library/canvas-lab/00-foundation.md'
lesson.write_text(redraw(lesson.read_text(), LESSON))

print('essay: 12 figures, 2 tables (3 diagrams); lesson 00: 2 figures, 1 table')
