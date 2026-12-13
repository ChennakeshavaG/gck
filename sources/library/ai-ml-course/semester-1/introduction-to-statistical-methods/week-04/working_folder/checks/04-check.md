# Check: 04-bayes-from-a-table-of-counts.md

Checked against `transcript.md` 01:04:00 to 01:34:30, `slides.md` slides 15 to 17, the
topic map's section for this post and its Shared terms, the writer and checker briefs, the
other four posts of the week (headings and the passages that refer to this post), and week
5's `slides.md` and `slides/slide-19.png`.

Every number was recomputed: the counts from slide 15's 14 rows, every probability, both
routes, the five test answers (including 0.019 / 0.117 = 0.162 and 45/196 = 0.230), and
every coordinate of the six figures. The `days` tiles match slide 15 row by row; the
`count` marks, cell counts and boxes are right; the `numerators` bar widths are exact
(3/14, 2/14, 0.6 and 0.4 of 284); all 14 marks of `combos` sit in the right cells for week
5's table, with the ring in the sunny, hot, normal, calm cell. All links use the file
names in the writer brief.

## Must fix

1. **Line 22 repeats the error the post later corrects.** "The record gives the weather on
   days he played, which is the condition the other way round, so Bayes' theorem is the
   tool." This is the first answer given at 01:20:31, which the transcript note marks as
   wrong: a table of counts gives the conditional both ways, as the post itself shows in
   "Reading it straight off the sunny row". A reader is told one thing at line 22 and the
   opposite at line 108. Fix: say the question asks for $P(Y \mid S)$ and Bayes' theorem
   gives it from the reverse conditionals, which the table also supplies; the post works
   that route first and later shows the direct one.

2. **"Class" is used against its definition (lines 7 and 18).** "one class with two
   values" (line 7) and "play is the class (yes or no)" (line 18). The linked post
   `ml/week-01/05-supervised-learning` (its line 39) defines each value as a class: yes
   and no are the two classes, and play is the class label. Fix: line 7 "one feature, two
   classes"; line 18 "play is the class label, and yes and no are the two classes".

3. **Prior, likelihood and evidence are used before this post names them (line 124).**
   "$n(Y)$ cancels between the likelihood and the prior" is the first use of either word;
   the mapping of each piece to its name comes only at line 190 and in "What to remember"
   (line 194). Post 03 is linked at line 71, but only for "marginal". Fix: at line 37 or
   61, one sentence with the link: $P(Y)$ and $P(N)$ are the priors, $P(S \mid Y)$ and
   $P(S \mid N)$ the likelihoods, $P(S)$ the evidence.

4. **Post 03 promises something this post does not do.** Post 03 line 267 says of this
   post: "that post writes one with a comma, as $P(\text{Sunny}, \text{Yes})$". This post
   never uses the comma form, and never uses the words "joint probability", although the
   map (heading 8) says the numerators are the joint probabilities. Fix here: at line 168,
   "Each numerator is the joint probability of sunny and that class,
   $P(S, Y) = P(S \cap Y)$ ([Prior, likelihood, posterior and evidence](...03...))", or
   else ask for post 03's sentence to be changed.

5. **The step numbers of the `count` figure clash with the procedure (lines 43 to 55).**
   The list numbers the steps 1 to 4, and line 50 says "steps 2 and 3 are drawn below",
   but the figure labels its panels "1 sort the days" and "2 add the totals". A reader
   matching them finds two different step 1s and step 2s. Also, procedure step 3 includes
   "divide the totals by 14", which the figure does not draw. Fix: label the panels
   "step 2: count" and "step 3: add the totals", and either add the five probabilities
   under the totals or drop "and divide the totals by 14" from what line 50 says is drawn.

## Suggestions

6. **The 36-combination grid and week 5's hidden row 13 (lines 142 to 149, figure
   `combos`).** The writer asked whether the figure should avoid stating the guessed
   values. Recommendation: keep the figure as it is, with no hedge in the post. Reasons,
   from `week-05/working_folder/slides/slide-19.png`: row 13's outlook and temperature are
   hidden, "...al" (Normal), False and Yes are visible. With the 13 visible rows, sunny is
   3 yes and 2 no and rainy 2 yes and 3 no, so row 13 must be overcast for the counts by
   outlook to match this week's table, and overcast, hot, normal, false is also the row of
   the well known data set the table follows. Once the outlook is overcast, every claim the
   post makes holds whatever the hidden temperature: 14 distinct cells, 22 empty, the
   sunny and hot row empty, today's cell empty; only one triangle moves within the
   overcast block. The two things to keep honest: (a) the week 5 posts must use the same
   row 13 (week 5's `slides.md` has the same guess, so this should hold); (b) the claims
   do depend on the outlook guess, since a sunny, hot, normal, calm row 13 would fill
   today's cell. Record this under Unsure on the week page rather than in the post.

7. **The "fuller record" is not the same 14 days (lines 142 and 149).** Line 142 says
   "Suppose the record also notes the temperature...", which reads as the same days with
   more columns. Week 5's rows are a different order (its day 1 is rainy and no; this
   post's day 1 is sunny and no), with the same counts by weather. Fix: "Suppose a fuller
   record of 14 days, with the same counts by weather, also notes...". Also, "outlook"
   first appears in the caption (line 146) and at line 149 without saying it is the
   weather; say "the weather, called outlook in that record" once.

8. **"In a record of any realistic size most combinations never occur" (line 149)** is
   too strong for the ten-feature case in the same sentence: 1,024 combinations can be
   mostly filled by a few thousand rows. Fix: tie the claim to many features, for example
   "so with tens of features most combinations never occur in a record of realistic size,
   and those that do hold one or two days each".

9. **The `numerators` aria-label says more than the figure draws.** It says the two
   numerators "together make 5/14, P(sunny)", but no 5/14 is written on the figure. Fix:
   add a small "5/14 = P(sunny)" label at the end of the top bar (x about 109) and "1" at
   the end of the lower one, or drop that phrase from the aria-label. Also the two panel
   titles use different classes (`fig-note` for panel 1, `fig-text` for panel 2).

10. **Length.** The prose runs to about 2,700 words without the formulas and figure code,
    above the owner's 2,000 to 2,500. Candidates to shorten: line 132's second half (the
    "conditional is not dependent" point fits in one clause, as the map asks), and line
    186, whose last two sentences on the weathers as the $E_i$ of the reverse question
    could be one.

11. **Line 174 states the conditions loosely.** "has mutually exclusive events
    $E_1, \dots, E_n$ and an observed event $A$" leaves out the condition post 01 stresses,
    that $A$ lies inside their union. Line 188 covers it for this case ("between them they
    cover every day"), so one added clause at line 174 is enough: "mutually exclusive
    events whose union contains $A$".

## Sections

- **A. Facts:** findings 1 and 8; every number, formula and figure coordinate is right.
- **B. Missing:** clean. Every heading, kept question (01:17:53, 01:20:01, 01:21:19,
  01:22:42, 01:24:14, 01:27:30, 01:28:24, 01:28:43, 01:29:06, 01:30:11, 01:32:13), the
  smaller items and all the corrections are in.
- **C. Order of terms:** findings 2, 3 and 4.
- **D. The reader:** findings 5 and 7.
- **E. Site rules:** clean. Four front matter fields, tokens only, no fixed sizes, no
  `text` blocks, no mention of the lecture or people, links use the week's file names.
- **F. Overlap:** clean in substance; finding 4 is the one disagreement with post 03.
  Post 05 line 174 refers back to the grid correctly ("14 days left most of the 36 cells
  empty").

## Unsure

- Finding 6 rests on row 13's outlook being overcast, which the slide does not show; the
  evidence is the match of counts with this week's table and the classic data set.
- I did not look at the page in the browser; the figure checks above are from the code.
- The `GROUP BY` analogy (line 134) is in the map and correct as prose; I left it.

## Fixes applied

Every finding was checked against `transcript.md` (01:20:31 to 01:23:07, 01:32:13), the
topic map's section for this post, `ml/week-01/05-supervised-learning` and post 03 line 267
before the change. All were right.

1. Applied. The sentence now says the question asks for $P(Y \mid S)$ and $P(N \mid S)$,
   that Bayes' theorem gives them from the reverse conditionals $P(S \mid Y)$ and
   $P(S \mid N)$, which the table supplies, and that the table also gives the answer
   directly from the sunny row, a shorter route that comes after this one.
2. Applied. Opening: "one feature, two classes". Question section: "play is the class
   label, yes and no are the two classes".
3. Applied. One sentence added at the end of the paragraph that explains the symbols
   (old line 37), with the link to post 03: $P(Y)$ and $P(N)$ are the priors,
   $P(S \mid Y)$ and $P(S \mid N)$ the likelihoods, $P(S)$ the evidence.
4. Applied here (post 03 unchanged). "Each numerator is the joint probability (link to
   post 03) of sunny and that class, written with a comma as $P(S, Y) = P(S \cap Y)$".
5. Applied. Panels of `count` now read "step 2: count" and "step 3: add the totals"
   (aria-label updated to match). The sentence under the list now says step 2 and the
   totals of step 3 are drawn, and the division by 14 is in the next section.
6. Nothing to change in the post, as recommended. The note on row 13's outlook belongs
   under Unsure on the week page, which this fix did not touch.
7. Applied. "Suppose a fuller record of 14 days, with the same counts by weather, also
   notes ..."; "outlook" is now named before the figure: "the weather (called outlook in
   that record)". The repeated "its counts by outlook are the same" clause was dropped.
8. Applied, in the checker's words: "so with tens of features most combinations never
   occur in a record of realistic size, and those that do hold one or two days each."
9. Applied. `numerators` now shows "total 5/14 = P(sunny)" right of the top bar and
   "total 1" above the right end of the lower bar; panel 1's title is `fig-text` like
   panel 2's.
10. Applied. The "conditional is not dependent" point is one clause; the reverse-question
    sentences on the weathers are one sentence; two other short cuts (a repeated "both
    ways give the same number", "The record is a history of what he did"). Prose is now
    about 2,180 words plus about 360 in Test yourself and its answers.
11. Applied: "mutually exclusive events $E_1, \dots, E_n$ whose union contains an observed
    event $A$".

Checks after the fixes: figure-check has no "!" lines (the "?" on label length include
"step 3: add the totals", the label the finding asked for); the plain-writing check hits
are the heading question, a quiz question and a true contrast at "not mutually
exclusive. They are also dependent"; the browser geometry check found no problems at 375
and 320, light and dark, with no sideways scroll and no formula overflow at 320;
`npm test` passes apart from the link test, which fails only on links to week 3 and
week 5 posts not yet built.
