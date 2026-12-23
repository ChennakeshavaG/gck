---
name: ln
description: Lecture Notes for the owner's two-year AI / ML course, across every semester and subject. Turns one week's lecture in any subject (slides, PDFs, raw transcript, photos of handwritten notes) into a set of topic posts in the Library on gck.sh. Use for /ln, when the owner shares lecture material, names a subject or a week such as "week-01", or asks to add a semester, subject or week to the Library.
---

# ln: Lecture Notes

This skill serves the whole of the owner's two-year AI / ML course: every semester, and
every subject in it. It is used the same way each time. One week's lecture in one subject
goes in. Several topic posts come out, in one folder for that week.

**The goal is that the owner understands the material and can come back to it.** These
posts are their study notes for the course, written better than notes taken in a hurry.
A post has done its job when the owner reads it a month later and the idea clicks again
without the recording. Everything below serves that. Where a rule here and good teaching
pull apart, choose good teaching and tell the owner what you did.

A lecture runs about two hours, which is a lot for one post and a lot for one agent. So
the work is shared between agents, and the coverage is checked at the end.

Start by reading `CLAUDE.md` at the repository root, `src/content/CLAUDE.md` and
`sources/CLAUDE.md`. They hold the rules of the site; this file adds what is specific to
lectures.

## Who the posts are for

The reader is the owner. Write for this one person: a capable engineer who is new to
this field and keen to understand it properly.

- A software engineer with more than four years of experience, working in Java and on
  distributed systems.
- Day to day: identity and access management (sign-in, sessions, tokens, permissions) in a
  large Java enterprise codebase.
- Also at home in the browser: JavaScript, the event loop, rendering, and HTML Canvas,
  including animation, particle systems and a little simulation. So vectors, coordinates
  and a loop that updates state a step at a time are familiar ground.
- New to machine learning when the course began (October 2026). The vocabulary and the
  ideas of the field are being learned here, for the first time. This grows week by week:
  see "One course, many subjects" below.
- Maths: comfortable with school maths to twelfth standard and the maths of the first two
  years of an engineering degree, so the basics of calculus, linear algebra, probability
  and statistics have been met before. It has been a while, so a brief refresher at the
  point of use helps: the definition, what it means in plain words, and a small example.
- Picks things up quickly from a picture, a worked example or an analogy.
- Thinks from first principles and asks "why" until the mechanism is clear: why this
  method and not the obvious alternative, what it costs, where it breaks. Likes the whole
  picture before the details. The owner's own posts are written this way; match them.

How to write for this reader:

- **Write so it goes in the first time.** Use the `plain-writing` skill
  (`~/.claude/skills/plain-writing/`) and read `how-to-explain.md` in it before writing; give
  its path to every writer and checker. The model is a
  good school textbook (the owner named NCERT, the AP state board and HC Verma on
  2026-12-23): a familiar situation first, then the name, the rule and worked examples, in
  calm, connected sentences. Earlier posts were correct but heavy, because each sentence
  carried too much. No slogans,
  reveals, rhetorical questions, clever metaphors or talk about the post itself. Never
  "not just X, it's Y". The owner found the first draft of week 1 "quirky" and hard to
  learn from because it was written to sound smart; the guide shows what that looked like.
- **Build on what they know.** Programming, data structures, complexity, APIs,
  concurrency, networks, databases and systems ideas are home ground. Mention them, lean
  on them and compare with them as much as helps: "this is a hash map from word to
  count", "think of it as a cache with a very odd eviction rule". They do not need a
  lesson from scratch, but a one-line reminder is welcome wherever the machine learning
  idea rests on a particular detail of one.
- **Teach machine learning fully.** Give every term of the field, every symbol in a
  formula and every step of a derivation its explanation the first time it appears. Walk
  through the maths one step at a time, including the steps a textbook calls standard.
  Where it leans on calculus, linear algebra, probability or statistics, give a short
  refresher on the spot. A refresher is a reminder of something once known, a few lines
  long. Anything past second-year engineering maths is new and is taught in full.
- **Use an analogy where it clearly helps.** The owner likes a good one. A close match
  with their own world (databases, data pipelines, testing, Java, access control) makes an
  idea faster to grasp. Put it after the plain explanation, in one or two sentences, and
  add a limit only where it could mislead. A few in a post is plenty; most ideas are
  clearer explained directly. The "Analogies" section of the plain-writing guide lists the
  ones that worked in week 1 and the ones that did not.
- **Show it running.** Give worked examples with small real numbers that can be followed
  by hand. Add a short snippet where code makes an idea plainer than words: Java is the
  language the reader thinks in, and Python is right where the field's own tools are the
  point.
- **Draw it, picture first.** Each idea is shown first, as a figure, a drawn worked
  example, step panels, a side-by-side comparison or a demo, with only the text that
  explains the picture. Follow the `visuals` skill (`.claude/skills/visuals/`): which visual
  suits which kind of idea, the size and wording rules for figure text, and the
  equivalence check that a picture-first post teaches as much as text would. Give its path
  to every writer and checker.
- **Let it be played with.** Some ideas are best understood by moving a slider and
  watching what happens: a learning rate, a decision boundary, a curve fitting its points.
  Use the site's live canvas demo for these. If the existing blocks cannot show an idea
  well, build what the idea needs: a new interactive piece for that post, or a new
  building block for the site. The aim is the better explanation, and code is in its
  service. Keep the site's ground rules while doing it (tokens for colour and type, both
  themes, and a page that still makes sense before any script runs), and tell the owner
  what was built so a new building block can be added to Atelier.
- **Set maths properly.** The site draws formulas written in TeX: see "Maths" in
  `src/content/CLAUDE.md`. A symbol or a short expression sits inside the sentence,
  between single dollar signs, lightly tinted so it reads as part of the line. Anything
  tall or long, and every formula the post is really about, stands on its own between
  `$$` lines, in a box like an aside. Use that for each step of a derivation too, lined up
  on the equals sign. After a formula, say what each symbol means.
- **Let length follow depth.** A post is as long as its topic needs. The owner is happy to
  read a long article when the topic is deep, so cover it properly and do not trim an
  explanation to hit a size. What is not on the main path goes under "Going deeper". Split a post only where the topic itself divides.
- **Answer the why.** When a method is introduced, say what problem it solves, what the
  simpler option would have been, and why that was not enough. Spend the words on why it
  works and where it breaks.
- **Whole picture first.** Open each post with where the topic sits and what it is for,
  then go into detail.
- **Go beyond the lecture where it helps.** If the class skipped a step, left a "why"
  hanging or moved too fast, fill it in from sound general knowledge. Note these additions
  in the topic map, so the owner knows what came from the class and what was added.
- **Help it stick.** A short recap of what to remember, the common ways to get it wrong,
  or a few questions to test yourself are all welcome at the end of a post when they suit
  the topic.

## One course, many subjects

The course runs for two years, in semesters, and each semester has several subjects. All
of it lives under `library/ai-ml-course/`, one folder per semester and one per subject.

- **The Library is the record of what the reader already knows.** Before mapping a week,
  look at what is already published: the earlier weeks of this subject, and the other
  subjects of this and earlier semesters. What they cover has been learned. Build on it
  with a one-line reminder and a link, and spend the new post on what is new.
- **Link across subjects.** Ideas return: the probability from one subject is the
  footing for a model in another. When a post meets an idea that another subject taught,
  link to it and say how the two connect. These connections are some of the most useful
  things the notes can hold.
- **Keep terms consistent across the course.** `sources/library/ai-ml-course/terms.md`
  lists each term of the field, its one-line meaning, and the post that first explains it.
  Read it before writing, use the same word and the same symbol for the same thing, and
  add the week's new terms to it at handover.
- **Subjects differ, so the mix of tools differs.** A maths-heavy subject wants
  derivations and worked numbers. A programming or lab subject wants code that runs and
  what its output means. A theory subject wants figures, comparisons and the reasons
  behind a design. Choose what teaches that subject best.
- **Sources differ too.** Besides slides, a transcript and notes, a week may bring a
  notebook, code or a reading. Unpack each into the working folder in the same way and use
  it. Assignments are kept apart from the weeks, in the subject's own `assignments/`
  folder, and are never committed: see `sources/CLAUDE.md`.
- **The reader moves forward.** The profile above describes the starting point. By the
  second semester the first semester's ideas are familiar ground, to be used as freely as
  software ideas are.

## Questions asked in the lecture

Students ask a lot in two hours. Some questions open the topic up; others are about
logistics or about basics this reader already has. The reader profile is the guide:
**keep a question when this reader would have been glad it was asked.** When unsure,
keep it: an extra good question costs a paragraph, a lost one costs an insight.

Worth keeping, a question that:

- shows a misunderstanding a sharp newcomer could also have
- pushes on an edge case, a limit or a trade-off ("what if the data is not...")
- asks why, and gets an answer that goes deeper than the slide did
- ties the topic to practice, or to an earlier week
- is about the maths, even simple maths, when the answer makes a step clearer

Fine to leave out, a question that:

- is about software basics this reader works with every day
- repeats what was said a minute earlier
- is about the course itself: marks, deadlines, recordings, tools not working
- wanders off the topic, with an answer that adds nothing to it
- got a wrong, vague or abandoned answer. If the right answer can be confirmed and is
  worth having, keep the question and give the right answer.

How this runs through the steps:

- **Unpack:** the transcript agent keeps every question and its answer, marked `[Q]` and
  `[A]`. It keeps them all; judging comes later.
- **Topic map:** the main session decides. Kept questions are listed under the post they
  belong to, and the others under Left out with a word on why, so the owner can bring any
  of them back.
- **Write:** a kept question is woven into the explanation where it arises, as the natural
  next thought ("This raises the case where..."). One that stands well on its own can be
  an aside.

## Where everything lives

The layout is defined in two places. Read them; they are the reference, and a change to
the layout is made there.

- **Posts:** `src/content/CLAUDE.md`, under "The AI / ML course". Semester, subject and
  week folders, the numbered topic posts, and how a post still in draft is marked.
- **Sources:** `sources/CLAUDE.md`, under "Layout". The raw files, `working_folder/` and
  what each file in it is, and `terms.md` for the whole course.

The one idea to hold on to: a week's sources are at the same path as its posts, with
`sources/` in place of `src/content/`. So the sources for any page are found from where
the page sits, and every week has exactly one set of them, shared by all its topic posts.

## Step 0: ask for the sources

1. Work out the semester, subject and week from what the owner said. If any of them is
   unclear, ask. When a subject is taught by more than one lecturer, a week's sources
   are those of the lecturer the owner follows; ask if it is not clear which one. A subject or semester that is new is added first: see "Adding a
   semester or subject".
2. Create the sources folder for the week if it is not there yet, and tell the owner its
   full path.
3. List what is in it. The usual set is slides (`.pptx` or `.pdf`), a transcript, and
   notes (photos or a PDF). If the folder is empty, ask the owner to put the files there
   and wait. If one kind is missing, say which and ask whether to go on without it.

A video recording may be in the folder too. It is kept out of git because of its size,
and the transcript is what the work is done from. If a week has a recording and no
transcript, ask the owner for the transcript. The raw transcript (`.vtt`) is kept out of
git as well, because it holds everyone's names; the cleaned copy is the record.

Always work from the sources folder. If files arrive in the chat or sit somewhere else,
ask for them to be placed there first, so the record of the week is complete.

## Step 1: unpack into the working folder

Raw files stay exactly as shared. Everything read out of them is written to
`working_folder/`, and later steps work from there. Go back to a raw file whenever the
working copy leaves a doubt.

Two scripts in `.claude/skills/ln/scripts/` do the mechanical part first, so the agents
start from clean input:

- `transcript.py TRANSCRIPT.vtt OUTDIR [--minutes 20]` merges a Teams transcript into
  speaker turns labelled "Instructor" and "Student N" (no names in the labels) and cuts it
  into parts at pauses, one part per cleaning agent. Names spoken aloud stay in the text;
  the cleaning agents remove them.
- `swift pdf-pages.swift SLIDES.pdf OUTDIR 1600` renders every page of a PDF to
  `slide-NN.png` and prints the embedded text page by page. Use it when the Read tool
  cannot open the PDF (no poppler on this machine).

One agent per source, run at the same time:

| Source | Writes | What it holds |
| --- | --- | --- |
| Slides | `slides.md`, `slides/` | Per slide: its number, title, all its text, speaker notes, and one line on what any picture shows. Pictures are saved in `slides/`, named by slide number. A `.pptx` is a zip file: unzip it to reach the slide text and the media. |
| Handwritten notes | `notes.md` | The notes typed out, page by page, in the owner's wording, with the layout of ideas, underlines and arrows described in words. Anything hard to read is marked `[unclear: best guess]`, so it can be confirmed. |
| Transcript | `transcript.md` | The whole lecture made readable: timestamps kept, filler and repeats removed, mis-heard technical terms corrected and marked. Everything of substance stays in. People appear as "Instructor" and "Student", without names. Roll call, scheduling and small talk are cut. |

A two-hour transcript is split into parts of about twenty minutes, one agent per part, cut
at a pause between explanations. The main session joins the parts in order.

Each agent ends its report with a list of what it could not read or was unsure of.

## Step 2: the topic map

The main session writes `working_folder/topic-map.md` itself: the split is best made by
one mind that has seen all three sources.

First read `terms.md` and skim what the Library already holds for the course, so the map
builds on earlier weeks and subjects.

Follow the transcript from start to finish. It is the spine: the order things were taught
and how they were explained. For each stretch, find the slides shown and the notes taken
at that point. Then divide the lecture into topics, each one a post that stands on its own.

For each post the map gives:

- its number, file name and working title. The file name is settled here, so that posts
  written at the same time can link to each other by it.
- the transcript time range it covers
- the slides and the notes pages it draws on
- the headings, in order
- what goes where: a figure, a worked example, an analogy, a table, a formula, and any
  slide picture proposed for the owner's approval
- the questions from the lecture that it keeps
- what will be added beyond the lecture, and why
- the earlier posts it builds on or links to, in this subject and in others
- anything that needs the owner: unclear handwriting, a point where sources disagree

The map ends with **Left out** (stretches of the transcript given to no post, and why) and
**Shared terms** (each term defined once, and the post that introduces it).

Show the map to the owner and wait for their go-ahead. Writing starts once the split is
approved.

**When the owner changes the split, rewrite the map.** Give every post its new number,
file name and section, move each heading and kept question to the post that now holds it,
and reassign every row of "Shared terms" so each term is defined in exactly one post. Do
not add a table that maps old numbers to new ones: writers read the sections, and a
section with an old number sends them to the wrong place. In week 1 a mapping table left
two posts defining the same terms.

## Step 3: structure, then words

**Opus 4.6 writes, from facts, through the terminal** (the owner's choice, 2026-12-23,
after comparing versions of two posts: it is the easiest to read). For each post:

1. A helper on Opus 5.5 makes a job folder, `working_folder/jobs/NN-name/`, from
   `briefs/facts.md`: `notes.md` (facts in fragments, never sentences), `figures.md` (the
   figures' code) and `job.json` (title and date). Everything the topic map lists is in it.
2. `python3 -I .claude/skills/ln/scripts/write-posts.py JOB ...` writes `draft.md` in each
   folder, three at a time. The writer sees the facts, the figures and the typing rules,
   and has no tools. Never show it an older version of a post: it copies the sentences. It
   does not use the plain-writing skill.
3. A stronger model (the main session, or a separate Opus 5.5 checker) checks every fact
   and formula and corrects only what is wrong, leaving the wording. Then the draft is
   copied to the blog folder. Opus 4.6 reviewing its own work missed real mistakes, so
   this step is never dropped. Its worked numbers have been right; its general statements
   are where it slips (a gradient's direction, a condition left out), so read those first.

How a writer goes about it is its own choice, made to suit the content. For a long or
tangled topic it often helps to lay out the structure first (every heading, a line on
what it will say, and a place held for each figure, demo, example, analogy, table or
formula) and then fill it in. A short, clear topic can simply be written.

What makes a good post here:

- It is written for the reader described under "Who the posts are for", in the owner's
  own voice, and it explains the topic directly. It reads as an explanation, so the
  lecture itself stays out of the prose ("the instructor said", "in this lecture we").
- It follows the order of the transcript within its time range, and may reorder a little
  where that teaches better. Definitions and formulas come from the slides; emphasis and
  phrasing come from the owner's notes.
- Each idea gets the tool that suits it: a figure for a structure or a flow, a live demo
  for something that changes as a value moves, a worked example for a method, an analogy
  for an unfamiliar idea, a table for a comparison, a formula for a rule.
- What a slide shows is redrawn as a figure of the site, with made-up data of the same
  shape where the slide plotted real data. Slides are often figures from published books
  and carry the institute's header and the lecturer's handwriting. A slide picture is used
  only when the owner approves that one picture: then copy it from
  `working_folder/slides/` into an `images/` folder beside the post, with a plain name and
  a real description as its alternative text.
- Each term is explained the first time it appears in the post. For something another
  post in the week covers, give a one-line reminder and a link to that post, using its
  file name from the map: the other posts are being written at the same time.
- Its title starts with `[Draft] ` (`title: "[Draft] Gradient descent"`). The post is
  built and listed in its week and in Search, so the owner can read it on a phone, but
  Home and the feed leave it out until the mark comes off.
- It is honest about what is uncertain. Where the sources are unclear or disagree, say so
  in the list for the owner and keep it out of the post until it is settled.
- People in the transcript stay anonymous: no names and no direct quotes.
- Site rules apply as everywhere: `date` is the day the lecture was held, no fields
  beyond the five, and no em dashes or en dashes.
- The writer leaves out `ai`: the post takes it from its subject's or the course's
  `index.md`. The main session makes sure it is true before the commit: when the model that
  generated the post is not the one the folder names, give the post its own `ai`. The words
  to use are in `src/content/CLAUDE.md`, under "AI use".

## Step 4: check

**Mechanical checks first.** They are cheap and certain, so run them before any checking
agent, and fix what they find:

- `npm test`, which builds the real site: a formula that cannot be read, a broken figure or
  a broken link stops it and names the file.
- A search for em and en dashes in the week's files.

Checking agents then spend their time on what only a reader can judge.

Two hours is a lot to cover, so two checks are made by agents that did not write:

- **Per post:** read the post against its transcript range, slides and notes. Report any
  fact that differs from a source, anything in the range that is missing, any term used
  before it is explained, anything that would lose this reader, and any broken site rule.
- **Whole week:** walk the transcript from start to finish and confirm that every stretch
  is either in a post or listed under Left out in the map. Report gaps and repeats.

Treat a checker's report as a lead to follow: the main session confirms each finding
against the source, then changes the post.

## Step 5: the week page and handover

1. Write the week's `index.md`. It says who the notes are for, then what the reader will
   understand or be able to do by the end of the week, as a short list of outcomes. It does
   not list or summarise the posts one by one: the site shows that list under the page. It
   ends with a **To check** list of everything still open for the owner. The week 1 page is
   the model.
2. Run `npm test`, then check each post at 375 wide in light and dark.
3. Add the week's new terms to `sources/library/ai-ml-course/terms.md`.
4. Tell the owner what each post covers, what was left out and why, what was added beyond
   the lecture, and what needs their eye. Commit locally. Push and deploy when asked.
5. When the owner approves a post, take `[Draft] ` off its title. Approval is per post, so
   a week can be part draft and part done.

## Picking up unfinished work

The working folder is the memory of the job. Before starting, look at what it already
holds. If `topic-map.md` is there and approved, carry on from the first post that is
missing or unfinished. Keep a `working_folder/status.md` with one line per step and per
post (not started, structure, written, checked, approved), and one line for the sample
post's voice (waiting, approved).

## Briefing another agent

Start from the templates in `.claude/skills/ln/briefs/`, written from what worked in
week 1:

- `facts.md`: the facts list and figures for one post.
- `opus-4-6-writer.md`: the prompt the terminal writer sends. The script fills it in.
- `writer.md`: the older writer's brief. No longer used to write posts; its lessons about
  figures and demos still hold.
- `checker.md`: one post, read against its sources, report only.
- `revise.md`: one post rewritten after the owner's feedback, with every fact kept.

Copy a template into the week's `working_folder/briefs/`, fill in the parts in curly
brackets, and add the owner's decisions for that week. Keep the filled briefs there: they
are the record of what each agent was told.

**Models.** Helper agents (unpacking, writing, checking, revising) run on Opus
(`model: "opus"`) unless the owner asks for another. Posts are written by Opus 4.6 (Step 3)
since 2026-12-23. Before that, writers were Opus agents at high effort
(`effort: "high"`); the check and fix agents run on Opus as well (the owner's choice on
2026-12-06, when usage was over limits; Fable wrote posts from 2026-12-05 until then). In
week 1 Opus rewrote the posts for about 60 percent of what Fable cost for the first draft.
The main session runs on whatever model the owner chose for it.

An agent knows only what its brief says. A good brief gives:

- the full paths of the week's sources folder, working folder and blog folder
- the three `CLAUDE.md` files to read first
- for a writer or a checker, the sections "Who the posts are for" and "Questions asked in
  the lecture" from this file, in full, and the path of the plain-writing guide
- for a writer, the path of the approved sample post
- exactly which file to write and what it should hold
- a request to list, apart from its findings, whatever it was unsure of

Reading, cleaning, writing separate posts and checking are shared between agents. The
topic map and the final decisions stay with the main session, which is also the only one
that can write to the PRD.

## Adding a semester or subject

Create the folder with an `index.md` holding only a `title`, and an `ai` line naming the
model that generates its posts, under `src/content/library/ai-ml-course/`, named in lower case with hyphens (`semester-2`,
`deep-learning`). The title, and any words on an index page, are the owner's to choose:
ask. The matching folder under `sources/` appears with the first week's files.

## What we have learned

Add a line here whenever the owner's feedback would help with the next week too: tone,
depth, length, how the lecture is split, which analogies landed, how a kind of source is
handled. Say which subject it came from when it applies to that subject only.

- Week 1, all subjects: the first draft read as "quirky" and "trying to sound smart":
  punchy fragments, highlighted slogans, rhetorical questions, clever metaphors, an
  analogy with a "where it stops" note on almost every idea. The owner wants plain,
  straightforward explanation in order. See "Write plainly" above.
- Week 1: the owner merged the two workflow posts, and wanted supervised, unsupervised
  and reinforcement learning on separate pages with a short introduction page before them.
- Weeks 1 and 2, all subjects: plain posts of 4,000 to 6,000 words were still too much
  text: "I don't want to feel like reading a novel". The owner wants to learn visually
  (diagrams, interactions, creative ways), with text that makes the images better. Posts
  are built picture first with the `visuals` skill, at about 2,000 to 2,500 words.
- Weeks 4 and 5 (2026-12-05): a blind trial of four settings on one post ranked Fable at
  medium effort first, Opus at high effort second, Sonnet at high effort third and Opus at
  medium effort fourth. The owner chose: one Fable agent writes each post, and separate
  agents check and fix it (Opus was used for those). When usage limits ran low the owner
  refused to drop the separate check: "Don't change the flow." Save tokens by running
  fewer posts at once or deferring posts, never by cutting the check or the fix.
- From week 3 on: nothing said in a lecture is left out. Every explanation, example and
  question goes into a post; course administration goes on the week page under "Course
  notes". A topic map has no "Left out" list.
- Weeks 1 and 2: the owner follows one lecturer (B) at that lecturer's pace. A faster
  lecturer's material ran ahead of the lectures and was removed.
