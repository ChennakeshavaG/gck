# Sources

Raw material that posts are written from: slides, handwritten notes, meeting transcripts.
It is kept in git as a record, and it is never part of the site.

- The path of a source folder mirrors the path of its post under `src/content/`.
  The sources for `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/01-24-10-2026.md`
  are in `sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/01-24-10-2026/`.
- Nothing here is built, linked to or deployed. Only `./dist` is published, and the build
  reads only `src/` and `public/`. Never move or copy a file from here into either.
- These files are reference for writing only. A post explains the topic in the owner's own
  words; it does not paste a slide or a stretch of transcript.
- Keep the files as they were shared. Do not edit, rename or tidy them, apart from giving a
  file a plain name when it is added (`slides.pdf`, `notes.pdf`, `transcript.txt`).

How a session's sources become a post: `.claude/skills/course-session/SKILL.md`.
