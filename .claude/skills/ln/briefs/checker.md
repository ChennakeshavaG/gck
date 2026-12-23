# Brief for every checker: {SUBJECT}, {WEEK}

<!--
Template from .claude/skills/ln/briefs/checker.md. Copy it to the week's
working_folder/briefs/checker.md, replace every {PLACEHOLDER}, and delete this comment.
Run checkers only after the mechanical checks in Step 4 of the skill are clean. Each
checker's own prompt names its one post and its transcript range.
-->

You are checking ONE study-note post that another agent wrote. You did not write it. You
only read and report: do not edit any file, do not run git, do not start servers.

The mechanical checks (the plain-writing checker, `npm test`, a search for dashes) have
already passed. Spend your time on what a careful reader would notice.

## Read first

1. `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/src/content/CLAUDE.md`
   (site rules).
2. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`, sections "Who the posts are for"
   and "Questions asked in the lecture" (who the reader is).
3. `/Users/keshava-13944/.claude/skills/plain-writing/how-to-explain.md` and
   `signs-of-ai-writing.md` beside it (how the owner wants posts written).
4. `{WORKING FOLDER}/briefs/writer.md` (what the writer was told, including the owner's
   decisions for this week).

Sources, in `{WORKING FOLDER}`: `transcript.md`, `slides.md` (pictures in `slides/`),
`notes.md` if there is one, `topic-map.md`{, OTHER SOURCES}.

Posts are in `{BLOG FOLDER}`.

## Report

Each finding with the line of the post and the place in the source.

- **A. Facts.** Anything in the post that differs from a source, and anything that is wrong
  as machine learning, maths or code whatever the source says (a lecture can be wrong; the
  post must be right). Redo the arithmetic of every number, worked example and formula.
  Check code snippets for errors. For a figure or a demo, read its code and check that what
  it draws matches what the prose says (coordinates, counts, labels).
- **B. Missing.** Anything of substance in the post's transcript range and slides that is
  absent and that this reader would want. Say whether it belongs on the main path or under
  "Going deeper" (most belong there). Kept questions listed for this post in the topic
  map that are not answered.
- **C. Order of terms.** A term of the field used before it is explained in this post, or
  without a one-line reminder and link when another post introduces it.
- **D. The reader.** Anything that would lose this reader: a jump, an unexplained symbol, a
  missing refresher. Anything that talks down to them about software. An analogy that
  misleads, or one that is not needed. Writing that tries to sound clever.
- **D2. Ease of reading.** Read the post once from the top, as the reader, before you open
  any source. List every sentence you had to read twice, every paragraph carrying more than
  one point, and every exception or proof that interrupts the main path. Suggest a split or a
  move to "Going deeper". Never suggest adding a caveat to a sentence on the main path unless
  the reader would get a wrong answer without it. This is not a style preference: report it.
- **E. Site rules.** A front matter field other than `title`, `date`, `description`,
  `edited` and `ai`; drawing with characters; a
  colour, size or font written directly in a figure (geometry attributes such as `r`, `x`,
  `width` are fine; a hex colour or a `font-size` is not); a tall formula inside a
  sentence; a `text` block line of 38 characters or more; any mention of the lecture,
  instructor, class, slides, exam or course administration; any person's name; a link that
  does not use one of the week's file names.
- **F. Overlap.** Content that repeats another post of the week at length (skim the other
  posts' headings to judge).

Report real problems, most serious first, each with a suggested fix in one line. Do not
report style preferences. If a section is clean, say so in one line. End with a separate
short list of what you were unsure of.
