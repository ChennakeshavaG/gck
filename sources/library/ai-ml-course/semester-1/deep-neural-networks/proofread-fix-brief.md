# Brief: fix one week's proofreading findings (2026-12-21)

A reader went through ONE week of the Deep Neural Networks notes (your prompt names it)
and listed typos, numbers that disagree, things promised but missing, wrong references,
gaps and small facts. You did not write the list. You confirm each finding and fix the
confirmed ones in the posts.

Paths (WEEK is `week-01` to `week-08`):

- The list: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/WEEK/working_folder/checks/proofread.md`
- Posts: `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/deep-neural-networks/WEEK/`
- Sources, to confirm facts: `.../deep-neural-networks/WEEK/working_folder/` (topic map,
  transcript, slides, materials).
- The owner's lecture-notes skill, the standard for every post: `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md` ("Who the posts are for", "Step 3: structure, then words").
- Rules: `/Users/keshava-13944/gck/CLAUDE.md`, `/Users/keshava-13944/gck/src/content/CLAUDE.md`
  and the plain-writing guide `/Users/keshava-13944/.claude/skills/plain-writing/SKILL.md`.

## How

- For each finding: read the line in context and confirm it. Redo any arithmetic with
  `python3 -c`. If it is right, fix it with the smallest change that does the job. If it is
  wrong, leave the post and say why.
- Fix typos, wrong numbers, wrong references, broken markdown and wrong facts directly.
- A missing piece the topic map gives the post (a kept question, a short worked step, a
  missing answer): add it briefly, in the post's voice, picture first only where the post
  already has a figure for it. Anything bigger than a short paragraph, or any cut of
  existing content: do not do it; list it under "For the owner".
- A figure label, caption or aria-label typo: fix it in the figure code. If a fix changes
  where text sits in a figure, keep every label inside the drawing and clear of others.
- Keep the voice, every fact, figure, worked example and demo. No em or en dashes. Tokens
  only in figures. Link text = the linked post's title (a front part of the title is
  accepted).
- Edit only the posts and the week page of your week. Do not run `npm test`, a build, a dev
  server, a browser or git: the main session runs the checks once at the end.

## Report

Each finding: fixed / not fixed and why, one line each. Then anything else you fixed on
the way, and a short "For the owner" list of what you left for them to decide.
