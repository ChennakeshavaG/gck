# Brief: week 2 post 09 redrawn with the visuals skill

## What the owner said about the first sample

> Very interesting images, but they need some refinement by the looks of it. ...
> Text on images makes sense, but too big.

> I think understanding about image being too big on mobile vs laptop is a concern. ...
> And we also have to think about image perfection: whether there are any issues with
> image quality and how it's presented.

> Can you include feedback and redraw again.

They read on a phone first. The aim is the same depth of ideas as the old text version,
seen first and read second, with figures that look finished: nothing overlapping, nothing
cut off, text a comfortable size, one clear point per figure.

## Files

- The post, to redraw in place (git keeps the old version):
  `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like.md`
- The skill to follow, in full: `/Users/keshava-13944/gck/.claude/skills/visuals/SKILL.md`.
  Read all of it before starting. Its research folder holds the reasons, if a rule needs one.
- What the post must teach: the knowledge-points table,
  `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/working_folder/checks/09-knowledge-points.md`.
  Every row marked "gap" must be carried by the new version. Read its "Notes for the
  redraw" too: they list faults found in the current figures.
- The site rules: `/Users/keshava-13944/gck/CLAUDE.md` and
  `/Users/keshava-13944/gck/src/content/CLAUDE.md` (the figure and demo blocks).
- Plain writing: `~/.claude/skills/plain-writing/SKILL.md` and its guide, for every sentence.

## What to do

1. **Keep what works.** Keep the post's sections, its order and its two demos unless the
   skill or the knowledge points say otherwise. Keep the front matter (four fields, the
   `[Draft]` title, the date).
2. **Redraw every figure** to the skill:
   - `viewBox="0 0 300 H"`, with labels at the site's 11 units (`.fig-text`, `.fig-note`);
   - plan each figure as boxes first, and compute coordinates with a short script in your
     scratchpad (values to lengths, n to n cells, even gaps), then paste the numbers;
   - label limits: 16 characters for a label, 32 for a note, about 14 word labels a
     figure, at most 4 in full contrast (`.fig-text`);
   - the highlight differs from its context by fill, shape or a label as well as colour;
   - marks follow the "Visual language" table (dots are rows, computed points are crosses
     or rings, distances have end ticks, arrows only for "flows to" or "causes");
   - `data-value`, `data-count` and `data-to` wherever a figure has bars, counted items or
     arrows;
   - only characters the site's fonts have.
3. **Questions before answers.** Where the post asks the reader to predict or answer,
   put the question before the figure or panel that answers it.
4. **Test yourself** follows the skill's section. Keep the answers below the questions as
   they are now (hiding them is waiting for the owner).
5. **Fix the gaps** the knowledge-points table lists, in figures where the idea has a
   shape and in sentences where it does not (definitions, negations, conditions, rules,
   exact numbers, reasons).

## Check, repair, stop

The dev server runs at http://localhost:4322 (the post is at
`/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/`).
Use the in-app browser tools (`mcp__Claude_Browser__*`, tab `seed`; load them with
ToolSearch). After saving the post, reload the page before measuring.

1. `python3 -I /Users/keshava-13944/gck/.claude/skills/visuals/scripts/figure-check.py POST.md`
2. `python3 -I ~/.claude/skills/plain-writing/scripts/check.py POST.md`
3. In the browser, at 375 by 812 and again at 320 by 700 (`resize_window`), run
   `/Users/keshava-13944/gck/.claude/skills/visuals/scripts/figure-geometry.js`: paste the
   file's text into the JavaScript tool with `await ` in front of it. Run it once with
   `document.documentElement.setAttribute('data-theme', 'dark')` set as well, then remove
   the attribute. Demos report "has not started" because the pane is hidden; ignore that.
4. Fix every "!" line. Repeat up to three rounds; if a figure still fails, simplify it.
5. Take a screenshot of each figure at 375 wide and look at it zoomed in. Fix anything that
   looks wrong even if no script reported it.

Do not run `npm test`, do not commit, and do not deploy: the main session does those.
Reset the viewport with `resize_window` preset "desktop" when done.

## Report

Your final message is your report:

- each figure: what changed and why, in a line;
- each knowledge-point gap: where the new version carries it;
- the final output of `figure-check.py` and of `figure-geometry.js` at 375 and 320, in both
  themes;
- the prose word count before and after;
- anything you were unsure of, and anything that needs the owner's decision.

## Decisions on the knowledge points (main session)

The table has 191 rows: 79 carried, 66 words only, 15 gaps, 31 dropped. The old version
was written at the lecturer's pace that the owner follows, so its ideas stay.

1. **Fix the error in `chance` first.** The "1 in 64" sum assumes each cell is 1 half the
   time, but the caption calls the table the binarised one, where about 1.5 percent of
   cells are 1. Make the example honest: state the 50/50 assumption and keep it apart from
   the binarised gene table (for example, genes marked "above or below that gene's middle
   value", which is 1 half the time by construction), and check every number.
2. **Carry all 15 gaps** (listed under "Outcome" in the table).
3. **Bring back every dropped row that carries an idea, a reason, a condition, a worked
   example or an analogy.** These at least: K24, K46, K50 (the Java map analogy: the owner
   is a Java engineer and likes analogies), K77, K79 to K82, K87, K89 to K93 (the
   two-patient worked example is a natural drawn worked example: two rows, three weights,
   two different weight sets that both fit, and then a new patient on whom they disagree),
   K100, K110 to K114 (the reason distances become alike: a sum of many random terms varies
   little compared with its size; put the numbers on a figure where you can), K132, K135,
   K145, K153, K157.
4. **A number or an aside may stay dropped** if the post reads well without it (for example
   K57, K66, K76, K137). List every row you leave dropped, with the reason, in your report.
5. **Fix every item under "Notes for the redraw".**
6. **Length:** put worked examples and numbers on figures rather than in paragraphs. Aim to
   stay near 2,500 words of prose; if carrying the ideas needs more, go over and say so.
