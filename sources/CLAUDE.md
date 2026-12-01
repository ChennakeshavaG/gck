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
```

- Sources belong to a folder of posts, not to one post. All of a week's topic posts share
  one sources folder.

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
- `working_folder/` is in git too. Later steps read from it; go back to a raw file when
  the working copy leaves a doubt.
- Nothing here is built, linked to or deployed. Only `./dist` is published, and the build
  reads only `src/` and `public/`.
- These files are reference for writing. A post explains the topic in the owner's own
  words; it does not paste a stretch of transcript. What a slide shows is redrawn as a
  figure. A slide picture is copied out only when the owner approves that one picture; it
  then goes in an `images/` folder beside the post that shows it.

How a week's sources become posts: `.claude/skills/ln/SKILL.md` (called as `/ln`).
