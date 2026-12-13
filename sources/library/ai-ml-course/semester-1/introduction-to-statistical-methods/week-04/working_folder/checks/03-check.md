# Check: 03-prior-likelihood-and-posterior.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior.md`.
Sources: transcript 00:59:09 to 01:06:46, slides 12, 13, 14, 19, topic map section 03.

## Summary

The arithmetic is right throughout, and the demo runs on the page. The serious problems are
about words: "feature vector" clashes with the linked post, one sentence about the
likelihood ratio can be read as the posterior, and the demo never says what bright and dim
squares mean.

## Recomputed (all correct)

- Offer example: 0.8 x 0.3 = 0.24, 0.1 x 0.7 = 0.07, P(E) = 0.31; 0.24/0.31 = 24/31 = 0.7742;
  7/31 = 0.2258; the two add to 1.
- Likelihood ratio 0.8/0.1 = 8. Odds before 0.3:0.7 = 3:7; after 24/31 : 7/31 = 24:7;
  (24/7)/(3/7) = 8. Correct.
- Flu: 0.072/0.167 = 0.4311, 0.095/0.167 = 0.5689; likelihoods 0.08 + 0.95 = 1.03;
  0.95/0.08 = 11.9 ("about twelve times"); 1,000 children give 72 and 95, which are whole numbers.
- Filter table: P(flagged | not spam) = 0.05, P(E) = 0.52, posterior 0.025/0.52 = 5/104. Correct.
  The complement 99/104 = 0.952 is also correct.
- Prior 1%: 0.008/(0.008 + 0.099) = 0.0748, about 0.075. The demo's counts are 8 and 99. Correct.
- Test answers: Q1 0.1/0.14 = 5/7 = 0.714; Q2 12/23 = 0.522 (slide 07's P(A) = 23/45);
  Q4 numerators 0.05, 0.12, 0.06, sum 0.23, 12/23 = 0.522; Q5 0.38/0.44 = 0.864 (week 3
  map: 0.95, 0.4, 0.44); Q6 0.495, 0.025, 0.52, 99/104, 5/104. All correct.
- Figures: `emails` has 30 spam squares, 24 of them filled (4 full columns plus 4), and 70
  others, 7 filled. The captions are centred on their blocks. `update` bar widths are
  0.3, 0.24, 0.07, 0.774 and 0.226 of 260 units (78, 62.4, 18.2, 201.3, 58.7). Correct. `rowcol`
  and `parts` match their captions and aria-labels.

## Demo: does it run?

Yes. I opened it in my own tab at 375 wide. The canvas starts at once (333 px wide, no
error) and shows "P(spam | offer) = 0.774, offer: 240 spam of 310 emails". With the prior
dragged to the left end it reads 0.01, giving 0.075 and "8 spam of 107". At 0.57, 0.80 and
0.99 it gives 0.517 and "456 of 882" (checked by hand). At 0.99, 0.99 and 0.01 it shows 1.000 and "980 of 980". The sliders
stop at 0.01 and 0.99, so 0 and 1 cannot be set. I simulated all 970,299 slider settings:
there is never a division by zero, and the count of emails with "offer" is never 0. At 320 wide in dark mode nothing scrolls sideways. Every
formula, table and figure fits.

Before any script runs, the static `emails` figure (the 100 squares at the starting values,
with the counts written on it) comes just before the demo, so the argument can be followed
without it. Note: with scripts off, the demo block shows its full source code, because
`hide-code` is applied by `playground.js`. That is how the whole site works, not something this post does.

## Must fix

1. **Line 78, "feature vector" disagrees with the post it links.** The post says the
   feature vector $X$ is "the features of one case written as a vector" and links
   `mfml/week-02/01-from-operations-to-groups`. That post (its line 18) defines a feature
   vector as a column: one feature over every row. A reader who follows the link gets the
   opposite meaning. Fix: keep the meaning used here (one case's features, the usual meaning in
   classification) and say in one clause that the linked post uses the name for a column, or
   drop the link and explain the term in place.
2. **Line 132, the likelihood ratio sentence can be read as the posterior.** "An email with
   'offer' is eight times as likely to turn up if it is spam" can be read as "an email with
   offer is eight times as likely to be spam". That is the exact mix-up the "Posterior or
   likelihood" section warns against, and it is false (the posterior odds are 24:7, about 3.4).
   Fix: "the word 'offer' turns up eight times as often in spam as in other email, 0.8
   against 0.1".
3. **Line 132, "odds" is used without being explained.** No post on the site defines it.
   Fix: add one clause: "the odds of spam are its probability over the probability of
   not spam, 0.3 to 0.7, written 3 to 7".
4. **Line 134 and the demo: the reader is never told what bright and dim squares mean.**
   Only the hidden code comment says that bright squares contain "offer". On the canvas the only labels are
   "spam from the left" and "not spam", and the prose before the demo says only that the sliders
   set three numbers. Fix: add to line 134 "bright squares contain 'offer', dim ones do not;
   the posterior is the share of blue among the bright squares", or draw a short key on the
   canvas.
5. **Lines 288 and 294, the letter table is wrong for post 02.** The row "posts 01, 02 |
   $P(E_i \mid A)$" and the sentence "in posts 01 and 02 the $E_i$ are the hypotheses and
   $A$ is the evidence" fit post 01 and post 02's managers example only. Post 02's flu
   example uses F, M and R, and its spam filter uses $B$ (spam) as the hypothesis and $A$ as
   the evidence, which is $P(B^c \mid A)$. So $B$ is evidence in week 3 and a hypothesis in post 02,
   a second trap of the kind the section names. Fix: label the row "post 01, managers in
   02", and add one line about $B$ in post 02's spam filter.
6. **Line 41, "the base rate weighs as much as the evidence" is not quite right.** The
   factors are 9 (flu more common) against 11.9 (rash more likely with measles), and the
   posterior for flu, 0.431, is below one half because the evidence weighs a little more.
   Fix: "weighs nearly as much as the evidence".

## Suggestions

7. **Line 28, the load-balancer analogy.** It is correct for the one thing it illustrates:
   each share is a weight divided by the total of the weights. It helps a little, but it does
   not say which numbers are the weights. A reader may take them to be the priors, which
   already add to 1 and need no dividing. Fix: "the numerators $P(E \mid H_i)\,P(H_i)$ play the part
   of the weights: 0.24 and 0.07 become 0.774 and 0.226, as weights 3 and 1 become 3/4 and
   1/4". If that makes the paragraph too long, cut the analogy: the `update` figure already shows the rescaling.
8. **The demo readout rounds to 1.000 and 0.000.** In the simulation 327 settings show
   1.000 and 327 show 0.000, though the true value is never 0 or 1 (for example 0.9999 at
   0.99, 0.99, 0.01). After a post about evidence shifting belief, "1.000" suggests
   certainty. Fix: print "> 0.999" and "< 0.001" at the ends.
9. **The demo's counts are rounded to whole emails, and the share they give can differ from the posterior shown.**
   The largest gap is 0.043: at 0.01, 0.05, 0.01 the readout says "1 spam of 11" while the
   posterior is 0.048. At 0.01, 0.01, 0.01 it says "0 spam of 10" while the posterior is 0.010.
   Fix: one clause in the prose ("the squares are rounded to whole emails"), or base the
   counts on 10,000 emails.
10. **Demo, mouse only: a drag past the canvas edge stops short.** `mousemove` listens on the
    canvas, not on the window, so a drag that leaves the canvas leaves the slider where the pointer last
    was inside it. In the browser a drag of the prior past the right edge stopped at 0.57. Touch
    is not affected. Fix: `addListener(window, 'mousemove', move)`.
11. **Reminders without links.** Total probability (lines 28 and 104) has no link to
    `week-03/06-the-law-of-total-probability`. "Mutually exclusive" (line 58) and "sample space"
    (line 76) have no reminder. The map's link `ml/week-01/02-where-machine-learning-is-used`
    (spam and ham) is not used. Fix: link once at first use.
12. **Line 28 states $P(E) = \sum_j P(E \mid H_j)P(H_j)$ before its condition.** The
    condition (mutually exclusive, covering $E$) only comes at line 58. Fix: add "for hypotheses
    that do not overlap and cover $E$" at line 28.
13. **Line 279, the Naive Bayes paragraph.** The map asks for one line with a link. The post
    has four sentences and a bold term, and post 05's opening paragraph defines the same
    term. Fix: cut it to one or two sentences: the uses (slide 12) and the links.
14. **Test question 5 puts a fraction of a product inside a sentence**
    ($\frac{0.95 \times 0.4}{0.44}$). It fits at 320 wide, but it is the tallest formula in
    the prose. Fix: put it on its own line.
15. **Line 19 and line 294 make the same point about the letter $E$.** Fix: keep line 19's
    sentence and shorten line 294's to point back to it, or the reverse.
16. **Line 255 gives away 99/104,** which is post 02's Test yourself question 3 (the filter's
    precision). Fix: give the number as "about 0.95" here, or accept the overlap.

## By section

- A. Facts: all numbers are correct. Findings 1, 2, 5, 6 and 8 to 10.
- B. Missing: nothing of substance is missing. The kept question (01:01:01), the three
  corrections, the training-corpus remark, slide 14's form with $\propto$, joint and marginal
  probability, slide 19's sum, and the four uses of Naive Bayes are all there.
- C. Order of terms: findings 3 and 11.
- D. The reader: findings 2, 4 and 7.
- E. Site rules: clean. There are exactly four front matter fields. The figures use tokens only (the hex colours in the
  canvas follow the Atelier rule that demos draw on a dark canvas in both themes). There are no
  `text` blocks, no mention of the lecture or of people, and every link uses a listed file name
  (the week 3 and week 5 targets are not written yet, as expected).
- F. Overlap: small. Findings 13 and 16.

Prose length is about 2,580 words by a rough count that includes the table cells and captions, at the top of
the 2,000 to 2,500 aim.

## Unsure

- Whether "feature vector" in the MFML post (a column) should change instead. In
  classification the usual meaning is the one this post uses.
- Whether the owner wants the full source shown when scripts are off. That is the
  playground's behaviour for every `hide-code` demo.
- The drag test used the in-app browser's mouse drag, which sends few intermediate events. The
  0.57 stop shows the edge problem, but the exact value depends on the tool.

## Fixes applied

1. Applied after reading the MFML post (its line 18: a feature vector is a column). The sentence keeps the meaning used here, "the features of one case, one row of the data, written as a vector", and adds that the linked post uses the same name for a column, one feature over every row.
2. Applied: "the word "offer" turns up eight times as often in spam as in other email".
3. Applied (no post on the site uses "odds"): "The odds of spam are its probability over the probability of not spam: 0.3 to 0.7 before the evidence, written 3 to 7, and 24 to 7 after it, eight times as much."
4. Applied in the prose before the demo: spam squares are blue and fill the grid from the left, the others orange; bright squares contain "offer", dim ones do not; the posterior is the share of blue among the bright squares.
5. Applied after checking post 02 (its spam filter: $A$ flagged, $B$ spam, question $P(B^c \mid A)$). The table row is now "post 01, managers in 02", with a new row "spam filter in 02 | $P(B^c \mid A)$", and the paragraph under it says $B$ is the evidence in week 3 but the hypothesis "spam" in post 02's filter.
6. Applied: "weighs nearly as much as the evidence" (9 against 11.9 confirmed).
7. Applied, keeping the analogy: one sentence added, "The weights here are the numerators $P(E \mid H_j)\,P(H_j)$; the priors already add to 1 and need no dividing." The numbers 0.24 and 0.07 were left out, because the "offer" example is not introduced until further down.
8. Applied: the readout prints "> 0.999" above 0.9995 and "< 0.001" below 0.0005, with a code comment.
9. Applied as the one clause in the prose: the squares are rounded to whole emails, so at very small settings their count can differ a little from the posterior printed above them.
10. Applied: `mousemove` now listens on the window. A mouse drag from the prior knob to past the canvas edge now ends at 0.99.
11. Applied: total probability linked at its first use (the evidence probability paragraph); "mutually exclusive" linked to week 2 post 04 with "so that no two can be true together"; "sample space" gets "the set of all possible outcomes"; "not spam (also called ham)" links `ml/week-01/02-where-machine-learning-is-used`.
12. Applied: "With hypotheses $H_1, \dots, H_n$ that do not overlap and together cover $E$".
13. Applied: the paragraph is now two sentences: the four names are the words of the Naive Bayes classifier, its four uses, and the links to post 05 and week 5. The bold term is gone.
14. Applied in a different form: a `$$` block inside a numbered list item has no precedent on the site, so the fraction was made flat instead: "$P(\text{1 sent} \mid \text{1 received})$ is $0.95 \times 0.4$ divided by $0.44$". No tall formula is left in the prose.
15. Applied: line 19's sentence is kept; the later paragraph now says only "$E$ is a hypothesis in post 01 and the evidence in this form", followed by the new line about $B$ (finding 5).
16. Applied: "spam with probability about 0.95". The exact $\frac{99}{104}$ stays only in this post's own Test yourself answer 6.

Finding 9 of `02-check.md` (overlap with post 02's flu paragraph): applied here together with finding 6. The flu paragraph is now one sentence that refers back: "In the rash example of [Bayes' theorem worked] the base rate weighs nearly as much as the evidence, which is why flu keeps a posterior of 0.431." The `rowcol` figure keeps the same 1,000 children, since it makes a different point (row share against column share).

Checks after the fixes:

- figure-check: no "!" lines; the "?" lines (sections without a visual, long labels) were there before.
- plain-writing check: 3 hits, all questions the reader is asked to answer (the demo prediction and Test yourself 4 and 5).
- Browser: Firefox Developer Edition (the user's browser rule). The agent profile's window was hidden, so the demo would not start there; the check ran in a headless Firefox through Playwright instead, at 375 by 812 and 320 by 700, light and dark. No sideways scroll, no formula or table overflow, the demo starts at both widths. figure-geometry reports two kinds of "!" line, both from how Firefox measures, not from the drawing: `update` "not in proportion" (getBBox gives exactly 2.600 units per unit for every bar; Firefox's getBoundingClientRect adds the 1 px stroke of the outlined bars) and `rowcol` "72"/"95" past their boxes (Firefox's text box includes line spacing; in the screenshot both numbers sit inside their cells). Neither was changed.
- Demo by touch at 335 wide (simulated touch events): dragging the prior to 0.01 gives 0.075 and "8 spam of 107"; the ends show "> 0.999" and "< 0.001"; a touch on the grid does not block scrolling. Not changed, outside the findings: each slider's touch band is 48 canvas units, which is 38 px at 335 wide, under the visuals skill's 44 px.
- `npm test`: 26 of 27 pass; only "every link leads somewhere" fails, on links to week 3 and week 5 posts not written yet.
