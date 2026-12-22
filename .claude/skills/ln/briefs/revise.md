# Brief: revise one post after the owner's feedback, {SUBJECT}, {WEEK}

<!--
Template from .claude/skills/ln/briefs/revise.md, based on the week 1 plain-style rewrite.
Copy it to the week's working_folder/briefs/, replace every {PLACEHOLDER}, write the
owner's feedback under "What the owner asked for" in their own words, and delete this
comment. Use it when the owner wants a post changed in how it reads and the facts stay.
-->

The post `{POST FILE}` is correct, and the owner wants it changed. Your job is to revise
this ONE post as the owner asked. The facts, numbers, figures, demos, formulas and links
all stay.

## What the owner asked for

{THE OWNER'S FEEDBACK, in their words, and what it means for this post}

## Read first, in this order

1. `/Users/keshava-13944/.claude/skills/plain-writing/how-to-explain.md`, all of it: it says how the
   post should read. Then `signs-of-ai-writing.md` in the same folder.
   The table "What the reader saw in our own drafts" shows habits to remove, each with a
   plain version.
2. `{SAMPLE POST}`: a post the owner has approved. It is the target voice.
3. `/Users/keshava-13944/gck/src/content/CLAUDE.md` (how a post is typed) and the "Rules
   that do not bend" in `/Users/keshava-13944/gck/CLAUDE.md`.
4. Your post, as it is now.

## How it should read

- As a good school textbook does: a familiar situation worked through, what we notice, the
  name, the exact rule, worked examples. Calm, complete sentences, one thought each, joined
  by words. No contractions and no runs of very short sentences.
- Main path first. Exceptions, edge cases and proofs move to "Going deeper" near the end.
- Rewrite a heavy passage from its idea. Trimming words from it makes it denser. When a
  checker's finding adds a fact, give it its own sentence, never a clause in another one.
- Never "not just X, it's Y" or its family ("it isn't X, it's Y", "not only X but Y").
- No slogans, punchy fragments, reveals, rhetorical questions in the prose (questions are
  fine in a quiz), clever metaphors, or talk about the post itself.
- An analogy only where it clearly makes the idea easier (see "Analogies" in the guide).
  Add a limit only where it could mislead.
- Bold a term where it is defined, and little else. The marker only for a key term.
- Give meanings, not names: never rely on a term the reader has not met yet.
- Keep the vocabulary of the week the same as the other posts and `terms.md`.
- No em dashes or en dashes anywhere.

## What must not change

- Every fact, number, worked example and its arithmetic. Every formula.
- Every figure: keep its name and its `html figure=` code unchanged, except that you may
  reword its caption and its `aria-label`. Do not change any SVG geometry.
- Every live demo (`js canvas` block): keep the code. You may reword the prose around it.
- Every link to another post.
- The front matter, unless the owner's feedback is about the title or the description.
- The kept questions from the lecture are still answered.
- "What to remember" and any quiz stay, revised in the same way.

You may reorder sections or paragraphs when that gives a clearer order. You may cut
sentences that only add flourish, and an analogy that does not help. Do not cut an
explanation, a worked number, or a kept question's answer.

## Before you report

1. `python3 -I ~/.claude/skills/plain-writing/scripts/check.py <your file>`: before and
   after. Look at every hit after; fix it, or say why the sentence is right.
2. Compare with the committed version:
   `git -C /Users/keshava-13944/gck show HEAD:<path of your post>`. Confirm that every
   number, formula, figure name, demo, link and kept question is still there. List anything
   you removed on purpose, and why.
3. `cd /Users/keshava-13944/gck && npm test` must pass. If it fails on a file that is not
   yours, say so and do not touch that file.

Write only your one file. Do not run git commands that change anything. Do not start a dev
server.

## Report

1. The checker's counts before and after.
2. What you changed to meet the owner's feedback, in a few lines.
3. What you removed on purpose, one line each.
4. Anything you were unsure of.
