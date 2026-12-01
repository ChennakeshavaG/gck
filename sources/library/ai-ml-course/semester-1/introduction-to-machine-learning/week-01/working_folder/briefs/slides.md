# Brief: unpack lecturer B's module 1 slide deck (Step 1 of /ln)

Machine Learning, semester 1, week 1, lecturer B (2026-10-24). This is lecturer B's own copy of
the module 1 deck, "M1: Introduction" (contact session 1). Lecturer A used nearly the same deck,
but B's copy has her own title slide and a different order: the common use cases come straight
after the course introduction, which is the order B taught in. Turn it into `slides.md`.

## Paths

- Raw deck: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/slides.pdf` (61 pages).
- Already rendered for you: `{SCRATCH}/deck1b/slide-NN.png` (one picture per page, 1600 px wide)
  and `{SCRATCH}/deck1b/text.txt` (the embedded text, page by page). `{SCRATCH}` is
  `/private/tmp/claude-502/-Users-keshava-13944-gck/f18511c4-91e1-4c9e-a113-0e55974a4abf/scratchpad`.
- Lecturer A's version, already unpacked: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/working_folder/slides.md`.
  Match its layout. Where a slide of B's is the same as one of A's, you may reuse A's text for it,
  but check it against B's page: some slides differ in wording, pictures or handwriting.
- The cleaned transcript of this week, to see which slides were taught:
  `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/working_folder/transcript.md`.
  Its slide numbers follow A's deck, not B's.

## What to write

A header saying what the deck is, then one section per slide: its number, its title, all of
its text (tidied: no repeated institute headers or footers), any speaker notes, and one or two
lines on what each picture, chart or table shows. Look at the PNG of every slide; the text dump
misses tables drawn as pictures and handwriting.

At the end, three lists:

1. **Taught in week 1:** the slide numbers (B's) the instructor covered. She stopped in the
   unsupervised learning slides and said the next class starts from there.
3. **B's slide to A's slide:** a table with every B slide number and the number of the matching slide
   in A's deck (or "none" where A has no such slide), so the transcript's slide numbers can be
   changed from A's numbering to B's.
2. **Pictures worth keeping:** the slide numbers whose picture shows something the text does not
   (a chart, a diagram, a table as an image, handwriting). Title-only and text-only slides are left out.

Write it to `{SCRATCH}/deck1b/slides.md`. If that write is refused, put the whole of it in your final
message between a line `=== BEGIN SLIDES ===` and a line `=== END SLIDES ===`.

No names of people other than published authors cited on the slides. No em dashes or en dashes.

## Your final message

Under 150 words after the slides text: the number of slides, the first two lists, and anything you
could not read.
