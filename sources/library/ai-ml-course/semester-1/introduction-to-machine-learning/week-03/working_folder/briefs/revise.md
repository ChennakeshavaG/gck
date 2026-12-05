# Brief for every fixer: Machine Learning, week 3

A checker read ONE post against its sources and wrote findings. You fix that post. Change
only that one file.

## Read first

1. `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/briefs/writer.md`: what the writer was told. Its reading list, rules and "Decisions
   the owner has made" all apply to you. Read the plain-writing guide and the visuals
   skill it names before changing a sentence or a figure.
2. The post: `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/<your file>`, all of it.
3. Its check: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/checks/<NN>-check.md`, and the parts of `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/checks/whole-week.md` that
   name your post.
4. The sources the findings cite: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/transcript.md`, `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/slides.md` (R slides),
   `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/working_folder/slides.md` (M2 slides), `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/working_folder/topic-map.md`.

## How to fix

- Treat each finding as a lead. Confirm it against the source or by recomputing, then make
  the smallest change that settles it. If a finding is wrong, leave the post and say why.
- Do not grow the post. Where a fix adds a sentence, look for one to cut; where a repeat
  is removed, the post gets shorter. Posts over 2,500 words of prose should end shorter
  than they started.
- Keep the voice, the figures and the demos that are not named in a finding as they are.
- A changed number is changed everywhere it appears: prose, figure labels, coordinates,
  demo, answers.

## Rulings on points that cross posts (the main session decided these; follow them)

1. **Scaling is the last step of data engineering.** Posts 06 and 07 already say so. Post
   02 moves "scale" under data engineering in its flow figure, prose and answers.
2. **Outlier is defined once, in post 01:** a value, or a row, that lies far from the rest;
   it may be an error or a true case, and only checking tells which. Post 01 words its
   definition this way. Posts 03 and 04 give a one-line reminder with a link to post 01 and
   no second bold definition; post 03 also uses the word "noise" where it weighs the
   200,000 salary.
3. **The z-score is explained in full in post 06.** Post 04 keeps two or three lines (what
   it is, the formula, that 3 sigma means a z-score beyond 3) and links to post 06.
4. **BMI is worked in post 02.** Post 07 gives a one-line reminder with a link, keeps its
   point about why a weighted-sum model needs the constructed column, and if it keeps a
   worked row uses area or density, not the same 70 kg and 1.75 m row.
5. **The cost function gets its bold definition in post 09 only.** Post 08 names it in a
   sentence and links to post 09. Post 08 says once that theta0 and theta1 are the b and w
   of weeks 1 and 2; post 09 does not repeat it. Both may name closed form and gradient
   descent in one sentence; neither explains them.
6. **Variance** is defined in post 09 in one line (the standard deviation squared), with a
   link to post 04 for the standard deviation.
7. **Aggregation** (post 02): combining rows is the meaning these posts use. Say in one
   sentence that the word is also used more widely for combining columns, and that these
   posts call that feature construction.
8. **Intercept and slope** (post 08): a one-line reminder with a link to
   week-01/05-supervised-learning, where they were first explained, then the new material.
9. **Post 08's flow figure** uses the least squares line of the four houses (recompute it;
   about theta0 = -42.8, theta1 = 0.23, prediction about 164 for 900 square feet), so that
   what the figure calls the result of training is the result. One sentence may note that
   a negative intercept is fine: no house has zero area.
10. **Post 09 links to post 08** by its real title, "Linear regression: the line, the
    hypothesis and its parameters".
11. **Length.** The word counts the checkers quote include link addresses. Do not cut
    content to hit a number; do take out repeats.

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
