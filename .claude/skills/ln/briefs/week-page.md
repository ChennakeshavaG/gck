# Brief: settle a week and write its page

Every post of the week is on the site. You settle what is still open, then have Opus 4.6 write
the final week page. The owner's words (2026-12-23): resolve the open points "in ways that feel
best for the learner, no need to justify", close them, and keep only finished pages.

Read `CLAUDE.md`, `src/content/CLAUDE.md`, the present week page (`index.md`), every post of the
week, `working_folder/topic-map.md`, `file-comparison.md` if there is one, and `jobs/*/checked.md`.

1. **Save the old page**: copy it to `working_folder/week-page-before.md`. It keeps the record.
2. **Settle every open point** on the old page and in those files. Choose what makes the reader
   understand the subject correctly and keep it for years; the exam comes second. In general:
   - Correct mathematics wins over what was said in class. Where class gives a rule for marks
     that is stricter than the truth, the post teaches the truth and the week page's exam section
     states the rule.
   - Extra explanation that a post holds stays if it is right.
   - A demo that was proposed and is a still figure now: the figure stays. Closed.
   - A gap marked `must` in `file-comparison.md` that no post fills yet: add it to its post, in a
     few sentences or one worked example that sound like the text around them. A `small` one:
     add it if it is one line.
   - Check facts yourself, with Python for numbers. If two sources disagree, work out which is right.
   Change posts only for this. Write what you decided, one line each, in `working_folder/settled.md`.
3. **Prepare the page's facts** in `working_folder/jobs/00-week-page/`: `job.json`
   (`{"kind": "week", "title": "<the page's present title>"}`), `figures.md` holding only
   `## Figures`, and `notes.md`, in fragments: the week before and after with links; what the reader
   can do; points where class or the professor's files differ and the reader could be misled
   (skip trivial slips); what the exam asks (from the course notes and the subject's
   `past-papers/working_folder/recurring-topics.md`). Leave out dates, admin and announcements.
4. Run `python3 -I .claude/skills/ln/scripts/write-posts.py JOB` (600000 ms timeout), check the
   draft against your facts, correct only what is wrong, and put it at `index.md`. Look at it with
   `node .claude/skills/ln/scripts/look.cjs ADDRESS OUTDIR` (375 and 320, light and dark).
   Then turn every post that this week's posts name without a link (it did not exist yet when they
   were written) into a link, and do the same in earlier weeks for posts of this week.
5. Take `[Draft] ` off the title of every post in the week.
6. `sources/library/ai-ml-course/terms.md`: the week's terms in its format, pointing at the posts.
7. Run together: `.claude/skills/ln/scripts/test.sh` and
   `.claude/skills/ln/scripts/test.sh python3 -I .claude/skills/ln/scripts/check-anchors.py`. Fix what is yours. Write `checked.md`
   in the job folder.

No git, no dev server, no sub-agents. No names of people, no em or en dashes. Report in under 150
words: what you settled that changes what a reader learns, every file changed, the test result.
