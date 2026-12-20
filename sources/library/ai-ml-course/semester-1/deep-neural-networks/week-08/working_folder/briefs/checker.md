# Brief for every checker: Deep Neural Networks, week 8

You are checking ONE study-note post that another agent wrote. You did not write it. You
only read and report: do not edit any file, do not run git, do not start servers.

The mechanical checks (the plain-writing checker, `npm test`, a search for dashes) have
already passed. Spend your time on what a careful reader would notice.

## Read first

1. `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/src/content/CLAUDE.md`
   (site rules).
2. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`, sections "Who the posts are for"
   and "Questions asked in the lecture" (who the reader is).
3. `/Users/keshava-13944/.claude/skills/plain-writing/signs-of-ai-writing.md` (how the
   owner wants posts written).
4. `/Users/keshava-13944/gck/.claude/skills/visuals/SKILL.md` (the rules for figures: size of figure text, one idea per figure, picture first).
5. `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/week-08/working_folder/briefs/writer.md` (what the writer was told, including the owner's
   decisions for this week).

Sources: the list under "Sources" in the writer's brief (the transcript, the deck (`slides.md`), the numerical deck and cheat sheet (`materials.md`), the topic map with its corrected values and its main session review, the handout). Where the map's "Corrections used in this map" or a `[check: ...]` note corrects a value, the corrected value is right.

Posts are in `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-08/`.

## Report

Each finding with the line of the post and the place in the source.

- **A. Facts.** Anything in the post that differs from a source, and anything that is wrong
  as machine learning, maths or code whatever the source says (a lecture can be wrong; the
  post must be right). Redo the arithmetic of every number, worked example and formula.
  Check code snippets for errors. For a figure or a demo, read its code and check that what
  it draws matches what the prose says (coordinates, counts, labels).
- **B. Missing.** Anything of substance in the post's transcript range and slides that is
  absent and that this reader would want. Kept questions listed for this post in the topic
  map that are not answered.
- **C. Order of terms.** A term of the field used before it is explained in this post, or
  without a one-line reminder and link when another post introduces it.
- **D. The reader.** Anything that would lose this reader: a jump, an unexplained symbol, a
  missing refresher. Anything that talks down to them about software. An analogy that
  misleads, or one that is not needed. Writing that tries to sound clever.
- **E. Site rules.** More than the four front matter fields; drawing with characters; a
  colour, size or font written directly in a figure (geometry attributes such as `r`, `x`,
  `width` are fine; a hex colour or a `font-size` is not); a tall formula inside a
  sentence; a `text` block line of 38 characters or more; any mention of the lecture,
  instructor, class, slides, exam or course administration; any person's name; a link that
  does not use one of the week's file names.
- **G. Visuals.** Is each idea shown before it is told? Would a figure read at 375 and 320
  pixels wide (text size, label crowding, no sideways scroll)? Does any figure carry more
  than one idea, or repeat what the text already says without adding to it?
- **F. Overlap.** Content that repeats another post of the week at length (skim the other
  posts' headings to judge).

Write your report to
`/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/week-08/working_folder/checks/<post number>.md` (for example `03.md`), and give the same report as your final message.

Report real problems, most serious first, each with a suggested fix in one line. Do not
report style preferences. If a section is clean, say so in one line. End with a separate
short list of what you were unsure of.
