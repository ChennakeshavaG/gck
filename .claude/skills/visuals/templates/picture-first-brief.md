# Brief: rewrite one lecture post picture first

Fill in the four values below, then hand the whole brief to one agent per post.

- POST: `{POST PATH}`
- OLD VERSION: `git show {COMMIT}:{POST PATH relative to the repository}` (the text version)
- WORKING FOLDER: `{WEEK WORKING FOLDER}`
- KNOWLEDGE POINTS FILE: `{WORKING FOLDER}/checks/{NN}-knowledge-points.md`

## What the owner wants

The owner reads these study notes on a phone and learns best from pictures that the words
make clearer. They found the text versions too long to read ("15 minutes of reading so
much text") and chose "picture first": each idea seen first and read second, the same
depth of ideas, with figures doing the work of the sentences they replace. Week 2 post 09 (`src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like.md`)
is the approved example of the result; read it, and look at it in the browser, before you
start.

## Read first

1. `/Users/keshava-13944/gck/.claude/skills/visuals/SKILL.md`, all of it. It is the method.
2. `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/src/content/CLAUDE.md`.
3. `~/.claude/skills/plain-writing/how-to-explain.md`, then `signs-of-ai-writing.md` beside it.
4. The post itself (it is still the text version when you start), its week's other posts
   (to keep terms and links consistent), and `sources/library/ai-ml-course/terms.md`.

## Step 1: what the text version teaches

Before changing anything, list the knowledge points of the text version with
`.claude/skills/visuals/templates/knowledge-points.md`: one row per fact, concept,
definition, procedure, condition, negation, number, reason, worked example and analogy,
including points made in asides, examples, "What to remember" and "Test yourself". Give
each row a question that tests it, written out in full (for a "Test yourself" row, copy the question itself, not a note such as "the old question"). Under "Extra questions", write each misconception or
new-case question as `- Q: <the question>` on one line, with its answer and reason on the
next line as `  A: ...`: a blind test is given the Q lines only. Write the table to KNOWLEDGE POINTS FILE (leave the
carrier column empty for now). If writing there is refused, keep the table in your
scratchpad and put it in your report.

## Step 2: rewrite the post picture first

Rewrite the post in place, following the skill:

- every idea with a shape gets a figure, drawn 300 units wide, planned as boxes and with
  coordinates computed by a short script in your scratchpad;
- the words that remain explain the pictures, and carry what a picture cannot (definitions,
  negations, conditions, rules, exact numbers, reasons);
- every knowledge point stays: in a figure where it has a shape, in words where it does
  not. An example, number or aside may go only if the post reads well without it; list
  each one you drop, with the reason;
- questions before the figures that answer them; "Test yourself" as the skill says, with
  the answers in an aside labelled `**Answers.**` (the site shows it closed);
- every demo keeps `hide-code`; keep the post's existing demos unless the skill says
  otherwise, and keep the front matter (four fields, the `[Draft]` title, the date);
- cut the sentences a figure makes unnecessary, and leave the rest at a natural length.
  There is no word target: never pack two points into one sentence to save words. Put worked examples and numbers on
  figures where they fit.

## Faults found in post 09, to avoid from the start

- A number in the prose that the figure's own data contradicts (a "1 in 64" chance that
  assumed half the cells were 1, beside a table where 1.5 percent were). Check every
  number against the figure and the text around it.
- A figure that changes two things at once (reading interval and time window), so it
  suggests the wrong cause. Change one thing between panels.
- An accidental size or position that means something (a bar exactly as wide as the
  bracket above it). Keep unrelated marks out of line.
- A key (triangle means voice) given only in the aria-label. Say it on the figure or in
  the caption.
- A rule read off one drawing ("80 empty" where random rows could share boxes). Say "on
  average" or "or more" where it is not exact.
- Hundreds of dots squeezed into a few pixels, which read as a smudge on a phone. Draw few
  marks, or a range line with end ticks.
- One quantity defined two ways in different figures (gene levels as shares in one place,
  as ratios to healthy tissue in another). One definition everywhere.

## Step 3: check, repair, stop

The dev server runs at http://localhost:4322. Use the in-app browser tools
(`mcp__Claude_Browser__*`, loaded with ToolSearch). **Open your own tab with `tabs_create`
and pass its `tabId` to every call**, because other agents are checking other posts at the
same time; never resize or navigate a tab you did not create. Reload the page after saving.

1. `python3 -I .claude/skills/visuals/scripts/figure-check.py POST`
2. `python3 -I ~/.claude/skills/plain-writing/scripts/check.py POST`
3. At 375 by 812 and at 320 by 700, in light and in dark, run the browser check with the
   one-line loader under "Check before showing" in the skill. Demos that report "has not
   started" are fine when the pane is hidden.
4. Fix every "!" line; up to three rounds, then simplify the figure.
5. Screenshot every figure at 375 and look at it zoomed in, in both themes. Fix what looks
   wrong even when no script reports it.

Do not run `npm test`, commit or deploy: the main session does those. Close your tab when
done. Keep your scratch files in a folder of your own inside your scratchpad, named after
the post (for example `scratchpad/w2-03/`): other agents share the scratchpad. No people's names anywhere; no em dashes or en dashes anywhere.

## Report

Your final message:

- where the knowledge-points table is (or the table itself);
- each figure: what it shows, in a line;
- every knowledge point you dropped, with the reason;
- the final output of `figure-check.py`, and of the browser check at 375 and 320 in both
  themes;
- prose words before and after (the `prose:` line of `figure-check.py`);
- anything you were unsure of, and anything that needs the owner.
