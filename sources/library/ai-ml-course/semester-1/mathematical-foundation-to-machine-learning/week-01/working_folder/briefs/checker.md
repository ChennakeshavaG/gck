# Brief for every checker: Mathematical Foundations for ML, week 1

You check ONE study-note post against its sources and report. You did not write it. You
change no file except your own report.

W = /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/working_folder

## Read first

1. `W/briefs/writer.md`: what the writer was told, including "How the maths is shown" and
   "Decisions the owner has made for this week".
2. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`: "Who the posts are for" and
   "Questions asked in the lecture".
3. `/Users/keshava-13944/gck/src/content/CLAUDE.md`,
   `/Users/keshava-13944/.claude/skills/plain-writing/signs-of-ai-writing.md` and
   `/Users/keshava-13944/gck/.claude/skills/visuals/SKILL.md`.
4. `W/topic-map.md`: the section for your post, and "Shared terms".
5. The post: `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/<your file>`. Read all of it, figure code and demo code included.
6. Its sources: the transcript range named in the map (`W/transcript.md`), the slides
   (`W/slides.md`, pictures in `W/slides/`) and the notebook (`W/notes.md`).
7. `/Users/keshava-13944/gck/sources/library/ai-ml-course/terms.md`.

## What to check

1. **Facts and arithmetic.** Every fact, definition, formula and number in the post, in
   the prose, in the TeX, in the figures (read the labels and coordinates in the SVG code:
   does each drawn line really pass through the points its equation gives? does a drawn
   crossing sit at the computed point?) and in the demo (does it classify meeting,
   parallel and same line correctly, including near-parallel and the case where a
   coefficient is zero?). Recompute every worked number with a short script. Report
   anything that differs from the sources and is not a listed correction, and anything
   wrong as general mathematics.
2. **Coverage.** Everything of substance in the transcript range, every heading and every
   kept exchange in the map's section: is it in the post? Report what is missing.
3. **Order of terms.** Any term used before it is explained, or explained differently
   from `terms.md` or "Shared terms". Any link whose target is not an existing post or a
   file name listed in the writer's brief.
4. **The reader.** Anything that would lose a capable engineer who met this maths years
   ago: a step skipped, a symbol not explained, a figure whose point is not said, a
   number in the prose that a figure contradicts.
5. **The maths approach.** Where a calculation is narrated in prose instead of drawn as
   steps; where a system appears without its picture or a picture without its equations;
   a colour link that is broken; a question whose answer is already visible before the
   reader can try it.
6. **Rules.** Mention of the lecture, the instructor, the class or the slides; names of
   people; exam or course administration; em or en dashes; "not just X, it's Y" and its
   family; slogans; rhetorical questions outside "Test yourself"; a colour, size or font
   written directly in a figure or demo.

Do not judge taste, and do not rewrite. Each finding gives the line number, what is
wrong, the source that shows it (timestamp, slide or notes page), and the smallest fix.

## Report

Write your report to `W/checks/<NN>-check.md`, findings ordered by how much they matter:
wrong facts first, then missing content, then the rest. Then send a final message under
200 words: the number of findings of each kind and the three that matter most.
