# Brief: rewrite one week 1 post in plain style

The eight posts of Machine Learning week 1 on the owner's blog are correct but badly written
for learning. The owner said the text "feels very quirky and insane to read and understand
or learn, it just sounds smart". Your job is to rewrite ONE post so that it explains the same
material plainly. The facts, numbers, figures, demos, formulas and links all stay.

## Read first, in this order

1. `/Users/keshava-13944/.claude/skills/plain-writing/signs-of-ai-writing.md`, all of it.
   This is the style guide. The table "What the reader saw in our own drafts" shows the
   exact habits to remove, each with a plain version. The section "Introductions,
   summaries and descriptions" matters for the opening of the post.
2. `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is.md`.
   Post 1, already rewritten. This is the target voice. Match it.
3. `/Users/keshava-13944/gck/src/content/CLAUDE.md` (how a post is typed: figures, maths,
   asides, the marker, demos) and the "Rules that do not bend" in
   `/Users/keshava-13944/gck/CLAUDE.md`.
4. Your post, as it is now.

## The owner's rules for this rewrite

- Plain, straightforward explanation in order: what a thing is, what it does, how it works,
  an example, where it fails. Full sentences. Each paragraph says its point in its first
  sentence.
- Never "not just X, it's Y" or its family ("it isn't X, it's Y", "not only X but Y").
- No slogans, punchy one-line fragments, reveals ("the answer is ...", "that is the whole
  idea"), rhetorical questions in the prose (questions are fine in a quiz), clever
  metaphors ("the table changes its clothes", "a tug of war"), or talk about the post itself
  ("this post explains", "keep that in mind", "the rest of this section").
- Analogies only where one clearly makes the idea easier. Most of the current analogies
  should go. Remove every "where the analogy stops" or "where it stops" note; if an
  analogy needs one, it was probably not worth keeping. A short Java snippet that shows
  the idea concretely is fine to keep, because the reader is a Java engineer.
- The highlight marker `==words==` only for a key term where it is first defined, if at
  all. No highlighted slogans.
- Bold a term where it is defined; little else.
- Do not make the post or the document the subject of a sentence.
- Give meanings, not names: never rely on a term the reader has not met yet.
- Keep the vocabulary of the week the same: sample (row), feature (column), label or
  target, model, training, parameter, and so on.
- No em dashes or en dashes anywhere.

## What must not change

- Every fact, number, worked example and its arithmetic. Every formula (they are in `$$`
  maths blocks; keep them exactly unless a word inside `\text{}` reads badly).
- Every figure: keep its name and its `html figure=` code at the bottom unchanged, except
  that you may reword its caption (the line after the name in the `figure` block) and its
  `aria-label` to be plain. Do not change any SVG geometry.
- Every live demo (`js canvas` block): keep the code unchanged. You may reword the prose
  around it.
- Every link to another post. Links use these addresses only:
  `/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/<file>/`
  with file one of 01-what-machine-learning-is, 02-rules-or-learning,
  03-kinds-of-learning, 04-supervised-learning, 05-unsupervised-learning,
  06-reinforcement-learning, 07-from-data-to-a-model, 08-lab-a-first-decision-tree.
- The front matter. The title and description were just rewritten; do not change them.
- The kept questions from the lecture are still answered, as plain explanation.
- The sections "What to remember" and the quiz ("Test yourself", "Try it", "Check
  yourself") stay, rewritten plainly. Questions are fine there.

You may reorder sections or paragraphs when that gives a plainer order (definition before
example, example before exception). You may cut sentences that only add flourish. You may
cut a whole analogy section. Do not cut an explanation, a worked number, or a kept
question's answer.

## Checks before you report

1. Run `python3 -I ~/.claude/skills/plain-writing/scripts/check.py <your file>` and look at
   every hit. "question in prose" hits in a quiz are fine. Fix the rest, or keep a hit only
   where the sentence is plainly right (say which in your report).
2. Compare with the committed version, which is the checked, correct one:
   `git -C /Users/keshava-13944/gck show HEAD:src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/<file>.md`
   Confirm that every number, formula, figure name, demo, link and kept question in the old
   version is still in the new one. List anything you removed on purpose, and why.
3. `cd /Users/keshava-13944/gck && npm test` must pass (about 15 seconds). If it fails on a
   file that is not yours, say so and do not touch that file.

Write only your one file. Do not run git commands that change anything (no add, commit,
stash, checkout or reset). Do not start a dev server.

## Report

1. The checker's counts before and after.
2. What you removed on purpose (analogies, sections), one line each.
3. Anything you were unsure of.
