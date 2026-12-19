# Sources

Raw material that posts are written from: slides, PDFs, meeting transcripts, photos of
handwritten notes. It is kept in git as a record, and it is never part of the site.

## Layout

A sources folder has the same path as the folder of posts it feeds, under `sources/`
instead of `src/content/`. Swap one for the other to get from posts to sources and back.

```text
src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/
    the posts for the week                 -> src/content/CLAUDE.md

sources/library/ai-ml-course/
  terms.md                                 the terms of the whole course, and the post
                                           that first explains each
  semester-1/
    introduction-to-machine-learning/
      week-01/                             the same path as the posts
        slides.pptx  notes.pdf  transcript.txt     raw files, as shared
        working_folder/                    everything derived from the raw files
          slides.md  slides/               slide text, and slide pictures
          notes.md                         handwritten notes, typed out
          transcript.md                    the transcript, made readable
          topic-map.md                     how the lecture is split into posts
          status.md                        how far the work has got
      assignments/                         the subject's graded coursework, never in git
        assignment-1/
          brief/                           the assignment as handed out, and its guides
          work/                            the owner's own work on it
          from-classmates/                 other students' answers, shared for reference
      past-papers/                         past mid-sem and end-sem papers and answer keys,
                                           as shared, never in git
        working_folder/                    everything derived from the papers
          papers/                          each paper typed out, one file per sitting
          topic-map.md                     every question, with its topic and marks
          recurring-topics.md              topics ranked by how often they are asked
          status.md                        what was read, and open doubts
```

- Sources belong to a folder of posts, not to one post. All of a week's topic posts share
  one sources folder.
- Assignments belong to their subject, in that subject's `assignments/` folder, one
  folder per assignment (`assignment-1`, `assignment-2`). There is no assignments folder at
  the course level: an assignment for Machine Learning sits under
  `introduction-to-machine-learning/assignments/`, one for Mathematical Foundations under
  `mathematical-foundation-to-machine-learning/assignments/`.

## Rules

- Raw files sit directly in the week's folder and stay as they were shared. Do not edit or
  tidy them, apart from giving a file a plain name when it is added (`slides.pptx`,
  `notes.pdf`, `transcript.txt`).
- Video recordings (`.mp4` and the like) are not in git: they are too large, and `.gitignore`
  leaves them out. A recording may still sit in the week's folder on this machine, and
  the owner can get it again from Teams. The transcript is what the work is done from.
- Raw meeting transcripts (`.vtt`) are not in git either: they hold the full names of
  everyone on the call. `.gitignore` leaves them out. The readable copy in
  `working_folder/transcript.md`, with no names, is the record in git.
- Assignments are never committed. They are graded coursework, with other people's names
  and work beside them, so `.gitignore` leaves out every `assignments/` folder under
  `sources/`. Anything an assignment needs to run (a Python `.venv`, a launcher script, local
  settings) lives inside that assignment's own folder.
- Past exam papers sit in the subject's `past-papers/` folder, as shared. They are never
  committed: some answer keys carry classmates' names, and `.gitignore` leaves out every
  `past-papers/` folder under `sources/`.
- `working_folder/` is in git too. Later steps read from it; go back to a raw file when
  the working copy leaves a doubt.
- Nothing here is built, linked to or deployed. Only `./dist` is published, and the build
  reads only `src/` and `public/`.
- These files are reference for writing. A post explains the topic in the owner's own
  words; it does not paste a stretch of transcript. What a slide shows is redrawn as a
  figure. A slide picture is copied out only when the owner approves that one picture; it
  then goes in an `images/` folder beside the post that shows it.

How a week's sources become posts: `.claude/skills/ln/SKILL.md` (called as `/ln`).
