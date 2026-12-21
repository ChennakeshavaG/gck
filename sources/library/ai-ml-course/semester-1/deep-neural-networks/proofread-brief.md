# Brief: proofread one week of the Deep Neural Networks notes (2026-12-21)

The owner read the published weeks and found typos, missing things and small mistakes in
each. You read ONE week (your prompt names it) as a careful human reader would, and list
every such issue. You only read and report: do not edit any post, do not run git, do not
run `npm test`, a build, a dev server, a browser or any script. Reading files and simple
arithmetic in your head or with `python3 -c` for a number is fine; nothing else runs.

Paths (WEEK is `week-01` to `week-08`):

- Posts: `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/deep-neural-networks/WEEK/`
  (every numbered post and `index.md`). Read each post in full, including the code under
  `## Figures` (labels, captions, aria-labels, demo text) and every Answers aside.
- Sources: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/WEEK/working_folder/`
  (`topic-map.md`, `transcript.md`, and `slides.md` / `materials.md` where present). Weeks 5
  and 7 use week 4's and week 6's materials (and week 8's `slides.md` for week 7's CNN part).
- Site rules: `/Users/keshava-13944/gck/CLAUDE.md` and `/Users/keshava-13944/gck/src/content/CLAUDE.md`.
- How the owner wants posts written: `/Users/keshava-13944/.claude/skills/plain-writing/SKILL.md`.
- The owner's lecture-notes skill, the standard every post is judged by: `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`. Read "Who the posts are for", "Questions asked in the lecture" and "Step 3: structure, then words" (what makes a good post), and judge each post against them: a term of the field used without its explanation, a step of maths skipped, a kept question missing, a figure that does not show what the text says, or a refresher the reader needs that is not there, are findings.
- Every numbered topic post in the week is read in full, not only the week page: list each file you read at the top of your report.

Write your report to `.../WEEK/working_folder/checks/proofread.md` and give the same report
as your final message.

## What to look for

1. **Typos and slips:** misspelt words, a missing or doubled word, wrong word ("form" for
   "from"), broken grammar, a sentence that stops halfway, wrong singular or plural,
   inconsistent spelling of the same term (British spelling is the house style: colour,
   normalise is fine either way but must be consistent within a post).
2. **Numbers that disagree:** a value in the prose that differs from the same value in a
   figure, a table, a demo, a caption or an answer; arithmetic that is wrong; a rounded
   value rounded differently in two places. Redo every small calculation you see.
3. **Things promised but missing:** "the figure below" with no figure, "as shown above"
   pointing at nothing, a heading with nothing under it, a Test yourself question with no
   answer or an answer to a question that is not there, an answer numbered differently
   from its question, "see the next post" where the next post does not cover it, a demo
   the text describes ("tap X") with no such control.
4. **Wrong references:** link text that names a different post from the one linked, "week 6"
   that should be "week 7", "post 03" style references, a figure named in prose that is
   not the figure meant, a symbol used with two meanings, a term used before it is
   explained in the post without a reminder or link.
5. **Missing content:** something the topic map gives this post (a heading, a kept question,
   a worked example) that the post does not have. Skim the map's section for each post;
   report only clear gaps, not wishes.
6. **Facts:** anything plainly wrong as machine learning or maths, whatever the source says.
7. **Markdown and rendering slips you can see in the text:** an unclosed `**` or `==`, a
   stray `$`, a formula with a space just inside a dollar sign, an inline formula long
   enough to run off a phone (more than about 28 rendered characters), a list that breaks,
   an aside whose label is missing, an em dash or en dash (never allowed), a title without
   `[Draft] ` (all are drafts), a front-matter field other than title, date, description,
   edited.
8. **Plain-writing slips:** "not just X, it's Y", slogans, rhetorical questions in the prose,
   talk about the post itself, a mention of the lecture, the instructor, the class, the
   slides or the exam inside a post (the week page's Course notes may mention them).

Do not report style preferences, or changes of voice, length or structure. Every finding
must be something the owner would agree is a mistake or a gap.

## Report format

One section per file, in order. Each finding on one line: the line number, the exact
words as they stand (short quote), what is wrong, and the fix (the exact replacement words
where it is a typo or a number). Mark each finding **certain** or **check** (check = you are
not sure, say why). End with a count of findings per file and a short list of anything you
could not decide.
