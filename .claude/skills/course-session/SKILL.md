---
name: course-session
description: Turn the raw material of one course session (handwritten notes, slides, meeting transcript) into a Library post on gck.sh under src/content/library/ai-ml-course/. Use when the owner shares session material, names a session such as "01-24-10-2026", or asks to add a course, semester, subject or session to the Library.
---

# Course session to Library post

One class session goes in, one Library post comes out. The owner attends the course, shares
what was used in the session, and reviews the post on a phone before anything is published.

Read `CLAUDE.md` at the repository root and `src/content/CLAUDE.md` before writing. They
hold the rules for content; this file only adds what is specific to course sessions.

## Two places, never mixed

| What | Where | In git | On the site |
| --- | --- | --- | --- |
| Raw sources: slides, notes, transcript | `sources/library/<course>/<semester>/<subject>/<session>/` | Yes | Never |
| The post | `src/content/library/<course>/<semester>/<subject>/<session>.md` | Yes | Yes |

Both are in this repository. The two paths use the same names, so the sources for a post
are found from its path alone: swap `src/content/` for `sources/` and drop `.md`.

Raw sources are reference for writing only. They hold the instructor's slides and other
people's words. Never copy a raw file into `src/` or `public/`, never link to one from a
post, and never paste a slide or a stretch of transcript into a post. See
`sources/CLAUDE.md`.

## Names

- Course, semester and subject are folders with an `index.md` that has a `title`:
  `ai-ml-course/` "AI / ML Course", `semester-1/` "Semester 1",
  `introduction-to-machine-learning/` "Introduction to Machine Learning".
- A session is one file named `<NN>-<DD>-<MM>-<YYYY>.md`: the session number in the
  subject, then the day it was held. `01-24-10-2026.md` is session 01, held 24 October 2026.
  The number gives the order and the Previous and Next links.
- The raw folder for that session has the same name without `.md`.
- While a post is being written its file name starts with `_` (`_01-24-10-2026.md`), which
  keeps it out of the build. Remove the `_` only when the owner approves the post.

## The top of a session post

```
---
title: "What the session was about, in a few words"
date: 2026-10-24
description: "One line shown under the title and in lists."
---
```

`date` is the day the session was held. The title names the topic, not the session number:
the number is already shown from the file name. No other fields exist.

## Steps

1. **Find the sources.** List the raw folder. If something expected is missing (no
   transcript, no notes), say so and ask whether to go on without it.
2. **Read everything before writing anything.**
   - Slides: the order of topics, the definitions, the formulas, the diagrams.
   - Transcript: how each idea was explained, the examples, the questions asked and the
     answers given. Ignore roll call, scheduling and small talk.
   - Notes: what the owner chose to write down. This is the best sign of what matters to
     them and of how they phrase things. Where handwriting cannot be read with confidence,
     ask; do not guess.
3. **Propose an outline first.** Send the owner the title, the description and the list of
   headings with one line each. Wait for a yes or for changes. Do not write the post yet.
4. **Write the post** in the draft file.
   - Written by the owner, for a reader who was not in the class. It explains the topic; it
     is not minutes of a meeting. No "the instructor said", no "in this session we".
   - Explain a term the first time it appears. Prefer one worked example to a paragraph of
     description.
   - Where the sources disagree, or the transcript is garbled, check the fact against
     general knowledge. If it is still unclear, list it for the owner instead of writing it
     as fact.
   - A diagram from a slide is redrawn as a figure in the site's own style, following the
     figure rules in `src/content/CLAUDE.md`. Never use a picture of a slide.
   - Do not name classmates or quote anyone from the transcript.
   - No em dashes or en dashes.
5. **Check.** `npm test`, then open the page at 375 wide in light and dark. To see a draft,
   remove the `_` for the check and put it back afterwards if the owner has not approved.
6. **Hand over.** Tell the owner what the post covers, what was left out and why, and
   anything that needs their eye. Commit locally. Do not push or deploy unless asked.

## Adding a course, semester or subject

Create the folder with an `index.md` holding only a `title` under `src/content/library/`.
The matching folder under `sources/library/` is created when the first session's files
arrive: git does not keep an empty folder. Titles and any words on an index page
are the owner's to choose: ask.

## If you hand part of this to another agent

- Give it the full path of the raw folder and of the post, and tell it to read the two
  `CLAUDE.md` files named above. It knows nothing else about this site.
- Reading is safe to split: one agent per source, each returning an outline of topics with
  the details worth keeping. Ask for what it could not read or was unsure of, listed apart
  from what it is sure of.
- Writing is not split. One writer produces the whole post, so it reads in one voice.
- An agent's summary is a claim, not a fact. Check formulas, definitions and numbers
  against the source before they go into the post.
- Other agents cannot write to the PRD. The main session records decisions there.

## What we have learned

Add a line here after each session whenever the owner corrects something that would apply
to the next session too: tone, depth, length, structure, how a kind of source is handled.

- (nothing yet: session 01 is the first)
