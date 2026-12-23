# Brief: unpack one source of a week (Step 1 of /ln)

Repository: /Users/keshava-13944/gck. A week's sources are in
`sources/library/ai-ml-course/semester-1/<subject>/week-0N/` (below, W). Your prompt names the
subject, the week and which source you unpack. Read `sources/CLAUDE.md` first.

## A transcript

- Input: `W/working_folder/transcript-parts/part-*.txt`, in order. Output: the whole lecture in
  `W/working_folder/transcript.md`, one `## Part N (start to end)` per input part.
- The rules, and what to keep and cut, are in
  `sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/working_folder/briefs/clean-transcript.md`
  under "What to write". They hold for every subject; its paths do not. Keep every explanation,
  example, number and question. A lost example is lost for good.
- Write one part to the file before reading the next.
- Use the slides your prompt names to correct mis-heard terms and to give slide numbers.
- Recompute the worked numbers. Where the class got one wrong, note `[check: ...]`.
- End the file with `## About the course and the exam`: every remark on the syllabus, the exam,
  what is and is not asked, marks and dates, with timestamps.

## Slides

- Input: the PDF and page pictures your prompt names. Output: `W/working_folder/slides.md`,
  one `## Slide N: title` per page: all its text, every formula in TeX, tables as tables with
  their numbers, one or two lines on what a picture shows, and `Ink:` for handwriting. Look at
  every page as a picture: the embedded text misses formulas and handwriting.
- Format model: `sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/working_folder/slides.md`.
- Recompute worked numbers and note mistakes.
- Do not copy page pictures into the repository.

No names of people other than published authors. No em or en dashes. Final message under 150
words: topics in order, remarks on the exam or syllabus, and anything unclear.
