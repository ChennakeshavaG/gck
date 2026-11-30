# Sources

Raw material that posts are written from: slides, PDFs, meeting transcripts, photos of
handwritten notes. It is kept in git as a record, and it is never part of the site.

- A sources folder has the same path as the folder of posts it feeds, under `sources/`
  instead of `src/content/`. The sources for every post in
  `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/`
  are in `sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/`.
- Raw files sit directly in that folder and stay as they were shared. Do not edit or tidy
  them, apart from giving a file a plain name when it is added (`slides.pptx`, `notes.pdf`,
  `transcript.txt`).
- `working_folder/` inside it holds everything derived from the raw files: slide text and
  pictures, notes typed out, the transcript made readable, the topic map, the status of the
  work. It is in git too. Later steps read from here, not from the raw files again.
- Nothing here is built, linked to or deployed. Only `./dist` is published, and the build
  reads only `src/` and `public/`.
- These files are reference for writing. A post explains the topic in the owner's own
  words; it does not paste a stretch of transcript. The one file that may be copied out is
  a slide picture a post actually shows, placed in an `images/` folder beside that post.

How a week's sources become posts: `.claude/skills/ln/SKILL.md` (called as `/ln`).
