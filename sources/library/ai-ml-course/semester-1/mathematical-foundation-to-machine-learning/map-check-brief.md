# Brief: double-check one lecture's topic map (Step 4 of /ln, applied to the map)

You check ONE topic map against the sources it was built from. You did not write it.
You change no file except your own report.

B = /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning

## Read first

1. `B/lecture-plan.md`: which recording stretches feed which lecture.
2. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`: "Step 2: the topic map",
   "Questions asked in the lecture", "What we have learned" (nothing said in a lecture
   is left out: every explanation, example and question goes into a post; course
   administration goes on the week page).
3. The map named in your prompt, all of it.
4. Every transcript stretch the map names, start to finish (the joined `transcript.md`
   of each recording week). Look at the cleaned parts' `[Note for the writer: ...]` lines.
5. The notebook typed out (`notes.md`) for the pages named, and for week 1 the slides
   (`B/week-01/working_folder/slides.md`).
6. For context, the other lectures' maps (`B/week-0N/working_folder/topic-map.md`), to
   catch a topic given to two lectures or to none.

## What to check

1. **Coverage, stretch by stretch.** Walk the transcript ranges from start to finish.
   Every stretch of substance must be in a post's range and headings, or in "Course
   notes". List each gap (timestamp, what is taught, which post should take it) and each
   overlap (the same material in two posts, or in two lectures).
2. **Boundaries.** Are the time ranges right: does each post start and end where its
   topic does, and do ranges join without holes? Give corrected timestamps.
3. **Questions.** Every `[Q]` in the ranges is kept in a post or in course notes. List any
   missing.
4. **Corrections.** Every correction the map lists: recompute or verify it, and say if it
   is right. Every `[Note for the writer]` or slip in the transcript or notes that the
   map does not list: add it.
5. **Facts in the map.** Numbers, matrices, answers and examples the map quotes: check
   them against the transcript and recompute.
6. **Order and terms.** A term used in a post before the post that defines it (by the
   "Shared terms" table), or defined in two posts.
7. **Splits.** Is any post far too big for one study note (more than about 30 minutes
   of lecture with dense working), or too thin to stand alone? Suggest a split or merge
   only with a reason.

## Report

Write `<the map's folder>/checks/map-check.md`: findings ordered by how much they matter
(gaps and wrong facts first), each with the timestamp or page and the smallest fix to
the map. Then a final message under 200 words: counts by kind and the five that matter
most. No em dashes or en dashes.
