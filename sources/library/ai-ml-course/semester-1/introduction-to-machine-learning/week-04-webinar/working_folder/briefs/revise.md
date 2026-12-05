# Brief for every fixer: Machine Learning, week-04-webinar

A checker read ONE post against its sources and wrote findings. You fix that post. Change
only that one file.

## Read first

1. `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/working_folder/briefs/writer.md`: what the writer was told. Its reading list, rules and "Decisions
   the owner has made" all apply to you. Read the plain-writing guide and the visuals
   skill it names before changing a sentence or a figure.
2. The post: `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/<your file>`, all of it.
3. Its check: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/working_folder/checks/<NN>-check.md`.
4. The sources the findings cite, as listed in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/working_folder/briefs/checker.md` under "Read first".

## How to fix

- Treat each finding as a lead. Confirm it against the source or by recomputing, then make
  the smallest change that settles it. If a finding is wrong, leave the post and say why.
- Do not grow the post. Where a fix adds a sentence, look for one to cut; where a repeat
  is removed, the post gets shorter. Posts over 2,500 words of prose should end shorter
  than they started.
- Keep the voice, the figures and the demos that are not named in a finding as they are.
- A changed number is changed everywhere it appears: prose, figure labels, coordinates,
  demo, answers.

## Rulings

- Where the check says a term or example is explained in full in two posts, the post named
  for it under "Shared terms" in the topic map keeps the full explanation; the other keeps
  a one-line reminder and a link. If your post is the other one, cut it down.
- The lecture's $\lambda$ is the strength of the penalty in formulas; scikit-learn's `alpha`
  is the same thing in code. The learning rate is $\alpha$ in formulas.
- Length: end at or under 2,800 on the `prose:` line of figure-check (webinar post 06 may
  reach 3,300). Do not cut content to get there; take out repeats.
- An "owner's call" in the check is not yours to decide: list it in your report.

## Check, then stop

The dev server runs at http://localhost:4322. If you changed a figure or a demo, check it
as the writer's brief says ("Check, repair, stop"): your own tab, 375 and 320 wide, light
and dark, a screenshot of each changed figure. Always run:

1. `python3 -I /Users/keshava-13944/gck/.claude/skills/visuals/scripts/figure-check.py POST`
2. `python3 -I ~/.claude/skills/plain-writing/scripts/check.py POST`
3. a search for em and en dashes in the post.

Do not run `npm test`, git or a build. No names of people.

## Report

Under 200 words: each finding, one line: fixed (how), or left (why). Then the `prose:` line
of figure-check before and after, and anything that needs the owner.
