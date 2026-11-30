---
name: ln
description: Lecture Notes. Turn one week's lecture (slides, PDFs, raw transcript, photos of handwritten notes) into a set of topic posts in the Library on gck.sh. Use for /ln, when the owner shares lecture material, names a week such as "week-01", or asks to add a course, semester, subject or week to the Library.
---

# ln: Lecture Notes

One week's lecture goes in. Several topic posts come out, in one folder for that week.
A lecture runs about two hours, so it is too much for one post and too much for one agent:
the work is split across agents and checked for coverage at the end.

Read `CLAUDE.md` at the repository root, `src/content/CLAUDE.md` and `sources/CLAUDE.md`
before doing anything. They hold the rules; this file adds what is specific to lectures.

## Who the posts are for

The reader is the owner, coming back to these notes later. Write for this person, not for
a general audience and not for the slowest student in the class.

- A software engineer with more than four years of experience, working in Java and on
  distributed systems.
- Day to day: identity and access management (sign-in, sessions, tokens, permissions) in a
  large Java enterprise codebase. Reads logs, debugs production issues and reviews code.
- Also at home in the browser: JavaScript, the event loop, rendering, and HTML Canvas,
  including animation, particle systems and a little simulation. So vectors, coordinates
  and a loop that updates state a step at a time are familiar ground.
- New to machine learning. The maths and the vocabulary of the field are not assumed.
- Learns fastest from a picture, a worked example or an analogy, in that order of effort:
  reach for one of them before a second paragraph of explanation.
- Thinks from first principles and asks "why" until the mechanism is clear: why this
  method and not the obvious alternative, what it costs, where it breaks. Wants the whole
  picture before the details. The owner's own posts are written this way; match them.

What follows from that:

- **Do not explain software.** Programming, data structures, complexity, APIs, concurrency,
  networks, databases and systems ideas need no introduction. Use them freely.
- **Do explain machine learning.** Every term of the field, every symbol in a formula and
  every step of a derivation is explained the first time it appears. Do not skip a step in
  the maths because it is "standard".
- **Analogies from the reader's own world.** Where an idea has a true counterpart in
  software, distributed systems, access control or the browser, use it: it should make the reader think "so that is all
  it is". Aim for ones that are fresh and exact, not the stock ones every tutorial uses.
  An analogy must earn its place: say in one line where it stops being true, and leave it
  out if it needs more explaining than the idea itself. At most one per idea.
- **Show it running.** A worked example uses small real numbers that can be followed by
  hand. Where code makes an idea plainer than words, a short snippet is welcome; Java is
  the language the reader thinks in, though Python is fine where the field's tools are the
  point.
- **Depth over coverage of the obvious.** Spend the words on why something works and where
  it breaks, not on restating what a definition already says.
- **Answer the why before it is asked.** When a method is introduced, say what problem it
  solves, what the simpler option would have been, and why that was not enough.
- **Whole picture first.** Open each post with where the topic sits and what it is for,
  before any detail.

## Questions asked in the lecture

A lecture has many questions from students, of very uneven worth. The reader profile above
is the filter: keep a question only if this reader would have wanted to ask it.

Keep a question when it:

- exposes a misunderstanding that a sharp newcomer could also have
- pushes on an edge case, a limit or a trade-off ("what if the data is not...")
- asks why, and the answer goes deeper than the slide did
- ties the topic to practice, or to something from an earlier week

Drop a question when it:

- is answered by something this reader already knows, such as basic programming or maths
- repeats what was said a minute earlier
- is about the course itself: marks, deadlines, recordings, tools not working
- wanders off the topic, and the answer adds nothing to it
- got an answer that was wrong, vague or abandoned, unless the right answer can be
  confirmed and is worth having

How this runs through the steps:

- **Unpack:** the transcript agent keeps every question and its answer, each marked
  `[Q]` and `[A]`. It does not judge them.
- **Topic map:** the main session judges them. Kept questions are listed under the post
  they belong to; dropped ones go under Left out with a word on why.
- **Write:** a kept question is folded into the explanation at the point it arises, as
  the natural next thought ("This raises the case where..."). It is not written as a
  transcript of who asked what. One that stands well on its own may be an aside.

## Where everything lives

```text
src/content/library/<course>/<semester>/<subject>/
  week-01/                  the week: a page that lists its topics
    index.md                what the week covered, and what still needs checking
    01-<topic>.md           one post per topic, in the order taught
    02-<topic>.md

sources/library/<course>/<semester>/<subject>/
  week-01/                  same path, under sources/ instead of src/content/
    (the raw files, exactly as the owner shared them)
    working_folder/         everything derived from the raw files
```

- The sources folder has the same path as the week folder on the blog. That is how the
  sources for a page are found, and it is why every week has exactly one set of sources.
- Sources belong to the week, not to a post. All of a week's topic posts share them.
- Both folders are in git, including `working_folder/`.
- Week folders are named `week-01`, `week-02`: two digits, so week 10 sorts after week 9.
  The page title is "Week 1".
- While a week is being written its blog folder is named `_week-01`, which keeps the whole
  week out of the build. The sources folder never has the underscore. Remove the
  underscore only when the owner approves the week.

## Step 0: ask for the sources

1. Work out the week from what the owner said. If the course, semester, subject or week is
   not clear, ask.
2. Create the sources folder for the week if it does not exist, and tell the owner its
   full path.
3. List what is in it. Expect slides (`.pptx` or `.pdf`), a transcript, and notes (photos
   or a PDF). If the folder is empty, stop and ask the owner to put the files there. If a
   kind is missing, say which and ask whether to go on without it.

Do not start from files pasted into the chat or kept anywhere else. Ask for them to be
placed in the sources folder first, so the record is complete.

## Step 1: unpack into the working folder

Raw files are never edited. Everything read out of them is written to `working_folder/`,
and every later step reads from there, not from the raw files again.

One agent per source, run at the same time:

| Source | Writes | What it holds |
| --- | --- | --- |
| Slides | `slides.md`, `slides/` | Per slide: its number, title, all its text, speaker notes, and one line on what any picture shows. Pictures are saved in `slides/` named by slide number. A `.pptx` is a zip file: unzip it to reach the slide text and the media. |
| Handwritten notes | `notes.md` | The notes typed out, page by page, keeping the owner's wording, layout of ideas, underlines and arrows described in words. Anything not read with confidence is marked `[unclear: best guess]`, never silently guessed. |
| Transcript | `transcript.md` | The whole lecture made readable: timestamps kept, filler and repeats removed, obvious mis-hearings of technical terms corrected and marked. Nothing of substance is dropped. People are "Instructor" and "Student", never named. Roll call, scheduling and small talk are cut. |

A two-hour transcript is split into parts of about twenty minutes, one agent per part, cut
at a pause and not in the middle of an explanation. The main session joins the parts in order.

Each agent ends its report with a list of what it could not read or was unsure of.

## Step 2: the topic map

The main session writes `working_folder/topic-map.md`. It does this itself: the split has
to be made by one mind that has seen all three sources.

Follow the transcript from start to finish. It is the spine: the order things were taught
and how they were explained. For each stretch, find the slides shown and the notes taken
at that point. Then divide the lecture into topics, each one a post that stands on its own.

For each post the map gives:

- its number, file name and working title
- the transcript time range it covers
- the slides and the notes pages it draws on
- the headings, in order
- what goes where: a figure, a slide picture, a worked example, an analogy, a table, a formula
- the questions from the lecture that it keeps
- anything that needs the owner: unclear handwriting, a point where sources disagree

The map ends with **Left out** (stretches of the transcript given to no post, and why) and
**Shared terms** (each term defined once, and the post that introduces it).

Show the map to the owner and wait. Nothing is written until the split is approved.

## Step 3: structure, then words

One writer per post, run at the same time. Each writer is given its part of the map, the
shared terms, and the paths of the working files. It works in two passes:

1. **Structure.** Lay out the post: every heading, and under each a line on what it will
   say and a place held for each figure, picture, example, table or formula.
2. **Fill.** Write the words, build the figures and examples, and remove the placeholders.

What a writer must hold to:

- Written for the reader described under "Who the posts are for", in the owner's own
  voice. It explains the topic. It is not minutes: no "the instructor said", no "in this
  lecture we".
- Follow the order of the transcript within its time range. Take definitions and formulas
  from the slides, and emphasis and phrasing from the owner's notes.
- Pick the right tool for each idea: a figure for a structure or a flow, a worked example
  for a method, a table for a comparison, a formula for a rule. Prefer one worked example
  to a paragraph of description.
- A picture from a slide may be used where it shows something better than words or a
  redrawn figure would. Copy it from `working_folder/slides/` into an `images/` folder
  beside the post, give it a plain name and a real description as its alternative text.
  This is the one case where a file may be copied out of `sources/`.
- Explain a term the first time it appears in the post, or link to the post that
  introduces it. Do not repeat what an earlier post in the week already covers: link to it.
- Never state as fact something the sources leave unclear. Put it in the list for the owner.
- Do not name or quote anyone from the transcript. No em dashes or en dashes.
- `date` is the day the lecture was held. Four fields only.

## Step 4: check

A two-hour lecture is easy to cover badly. Two checks, by agents that did not write:

- **Per post:** read the post against its transcript range, slides and notes. Report any
  fact that does not match a source, anything in the range that is missing, any term used
  before it is explained, and any broken site rule.
- **Whole week:** walk the transcript from start to finish and confirm that every stretch
  is either in a post or listed under Left out in the map. Report gaps and repeats.

A checker's report is a claim, not a fact: the main session confirms each finding against
the source before changing a post.

## Step 5: the week page and handover

1. Write the week's `index.md`: the title, a short account of what the week covered, and a
   **To check** list of everything still open for the owner. The list of posts is
   generated by the site; do not write it by hand.
2. Run `npm test`. To look at the pages, remove the underscore from the week folder, check
   each post at 375 wide in light and dark, and put the underscore back.
3. Tell the owner what each post covers, what was left out and why, and what needs their
   eye. Commit locally. Do not push or deploy unless asked.

## Picking up unfinished work

The working folder is the memory of the job. Before starting, look at what it already
holds: if `topic-map.md` exists and is approved, do not unpack or map again; go to the
first post that is missing or unfinished. Keep a `working_folder/status.md` with one line
per step and per post (not started, structure, written, checked, approved).

## Briefing another agent

An agent knows only what its brief says. Every brief gives:

- the full paths of the week's sources folder, working folder and blog folder
- the three `CLAUDE.md` files to read first
- for a writer or a checker, the sections "Who the posts are for" and "Questions asked in
  the lecture" from this file, in full
- exactly which file to write and what it must hold
- that it must list, apart from its findings, whatever it was unsure of

Reading, cleaning, writing separate posts and checking are split across agents. The topic
map and the final decisions are not. Other agents cannot write to the PRD.

## Adding a course, semester or subject

Create the folder with an `index.md` holding only a `title` under `src/content/library/`.
The words on an index page are the owner's to choose: ask.

## What we have learned

Add a line here whenever the owner corrects something that would apply to the next week
too: tone, depth, length, how the lecture is split, how a kind of source is handled.

- (nothing yet: week 1 is the first)
