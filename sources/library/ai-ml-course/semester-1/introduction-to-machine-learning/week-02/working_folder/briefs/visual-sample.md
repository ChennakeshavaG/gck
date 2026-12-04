# Brief: week 2 post 09 rewritten picture first (the visual sample)

## What the owner said

After reading weeks 1 and 2 on the site (2026-12-04):

> Each note takes 15 min of reading, so much text. I want to spend more than 15 min. But too
> much text. I wish there are more images / diagrams / help me learn visually.

> I am looking for some sort of visual diagrams / interactions / some more creative ways to
> learn subjects. I know some aspects are dry theory, but I don't want to feel like reading a
> novel. I appreciate visually, text that makes images better.

The owner chose "picture first" (every idea shown as a picture first, text cut to the
sentences that explain each picture; same depth of ideas, far fewer words; time goes into
looking and trying), asked for all four kinds of visual (step-by-step diagrams, drawn worked
examples, side-by-side comparisons, things to play with), and chose this post as the sample.
When the owner approves it, every other post of weeks 1 and 2 is redone the same way.

## The post

`/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like.md`

Rewrite it in place (git keeps the old version). Same file name, same front matter
(`[Draft]` title, date 2026-10-31, a description).

## How to build it

- **Each section starts with a visual**: a figure, a drawn worked example, a row of
  step-by-step panels, a side-by-side comparison, or a demo. Then one to four short sentences
  that say what to see in it and why it matters. The text explains the picture; the picture
  is not decoration for the text.
- **Every key idea gets its own visual.** If an idea cannot be drawn, ask whether it is needed.
- **Use all four kinds** where they fit naturally:
  - step-by-step panels: a process, one step per panel (for example, DNA to one number per gene);
  - drawn worked examples: a table or plot with the cells or points that matter highlighted and
    the numbers written on them;
  - side-by-side comparisons: two cases on the same data in two panels (for example, a basket
    as a list of any length against a fixed row of 1s and 0s; coarse against fine resolution);
  - things to play with: demos where a tap or drag changes something and the result is visible
    at once. The existing distances demo can stay if it earns its place; a small new one is
    welcome where an idea changes as a value moves (for example, resolution).
- **Be creative within the site's blocks.** Small multiples, a picture that builds up across
  panels, numbers written on the picture, a before and after. Avoid walls of text between
  visuals.
- **Length:** about 2,000 to 2,500 words of prose (figure and demo code do not count). Today it
  is about 6,100.
- **Keep** every idea in the topic map section "Week 2 > 09", the kept student questions (as a
  short line, an aside or a caption where they arise), and the corrections already in the post
  (sparsity is a count of zero cells; resolution is the scale of measurement; the curse of
  dimensionality is its own problem; gene expression is measured from RNA; heart rate and share
  prices are time series). A formula may stay where it is the clearest way, shown with a
  picture.
- **Cut** what the whole-week check listed as beyond the lecture's pace unless it becomes a
  visual: the storage arithmetic, the n²/2 cost, the variance argument (show distances
  bunching up as a picture or in the demo instead), and the RNA detail beyond one step panel.
- **Plain writing** still applies (`~/.claude/skills/plain-writing/signs-of-ai-writing.md`).
  Short does not mean punchy: no slogans, fragments, reveals or rhetorical questions.

## Site rules that do not bend

- Figures: `figure` blocks at the bottom under `## Figures`, tokens only (`var(--fg)`,
  `var(--muted)`, `var(--line)`, `var(--accent)`, `var(--surface)`, `var(--bg)`,
  `var(--font-mono)`), ids and classes starting with the figure's name, no blank lines inside.
- Demos: `js canvas` blocks, colours chosen for the dark canvas as the other demos do, work by
  touch at about 335 px wide without blocking page scroll, and the prose (or a static figure)
  says what the demo shows, so the page makes sense before any script runs.
- Correct at 375 and 320 wide with no sideways scroll, in light and dark.
- No new site building block. If the post truly needs one (for example a fold, or a figure
  with steps), stop and say so in your report instead of building it.
- No em dashes or en dashes. No names of people. No mention of the lecture or the slides.

## Before you report

Run `python3 -I ~/.claude/skills/plain-writing/scripts/check.py` on the file and look at every
hit. Do not run `npm test` (the main session runs it). Report: each section with its visual and
its kind, the prose word count, what was cut and why, and anything you were unsure of.
