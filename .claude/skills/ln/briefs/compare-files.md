# Brief: compare the professor's files with what the posts teach

New files from the professor arrived after the topic maps and posts were made. Find what they
teach that the maps and posts miss or get differently. You report; you change no post.

Repository: /Users/keshava-13944/gck. Subjects sit at `library/ai-ml-course/semester-1/<subject>/`,
under `sources/` (raw files, and `working_folder/topic-map.md`) and under `src/content/` (posts).

1. Read every page of the files your prompt names, handwriting included, as pictures. Page
   pictures, if made already, are where your prompt says. To make them:
   `swift .claude/skills/ln/scripts/pdf-pages.swift FILE.pdf OUTDIR 1600`.
2. Read the week's topic map and its posts in full. The posts are what counts: a topic that is
   in the map and not in a post is a gap.
3. For each thing on a page (definition, formula, condition, theorem, worked example, method,
   exercise), decide: taught, taught differently, or missing. A worked example with other
   numbers but the same method is "taught"; list it as extra practice only if it adds something.
4. Recompute every number you report. When the file is wrong, say so.
5. Read the week page's (`index.md`) open questions. Say which ones these files settle, and how.

Write the result to `working_folder/file-comparison.md` in each week's sources folder:

- **Files read**: name, pages, one line on each.
- **Missing**: each with the page, the full content a writer needs (formula, numbers, steps),
  which post it belongs in or a new post's file name, and `must` or `small`. `must`: a method,
  definition or question type an exam on this week could ask. `small`: a detail.
- **Differs**: the page, what the post says, what the file says, and which is right.
- **Settled questions** and **still open**.
- **Extra practice**: worked problems worth adding, one line each.

No names of people. No em or en dashes. Final message under 200 words: per week, the `must`
items, wrong statements found in posts, and the settled questions.
