# Check of 08-the-words-of-the-textbook.md

Sources: M2 slides 57 to 66 (week-02 `slides.md`), no transcript range (self-study). General
knowledge checked against Mitchell, *Machine Learning*, chapters 1 and 2. Consistency checked
against `week-02/06-judging-a-model-and-the-workflow.md`, `09-linear-regression-the-setup.md`,
`10-the-cost-function.md` and `terms.md`.

## What was recomputed, and is right

A script (scratchpad `w3-08check/check.py`) recomputed every worked number:

- **vs figure:** five rules (t = 500 to 1300), "Yes if score < t". After 1000 No: 500, 700, 900.
  After 550 Yes: 700, 900. After 950 No and 1500 No: still 700, 900. The new applicant at 800:
  rule 700 says No, rule 900 says Yes. Every marker sits at the right score on the axis
  (1000, 550, 950, 1500, 800). Prose (lines 62, 69, 71) and caption agree.
- **Demo:** eleven rules (500 to 1500). The four loans leave 600, 700, 800, 900 (four rules,
  as line 73 says). Adding 700 Yes leaves 800, 900; adding 850 No leaves 800 alone; adding
  1200 Yes empties it. Line 236's reason (any rule saying Yes to 1200 says Yes to 1000) is
  right. The code's `survives` matches the rule as stated.
- **Test yourself 1:** (650 Yes), (900 No), (750 No) leave only t = 700; (1100 Yes) empties
  it. The answer is right.
- **fh figure:** h is about 39.7 + 3.39 x hours. h(25) = 124.4, f(25) = 92.0, gap 32. h
  passes 100 at about 17.8 hours ("above 100 by 18 hours" in the aria label is right). The
  six rows sit at 3, 5, ..., 13 hours on f. f runs from 25 at 0 hours to 93 at 30.
- **few figure:** h1 and h2 both pass through the 3 top rows exactly. In the bottom panel the
  12 rows are within 3.3 units of h1; h2 misses 10 of them by 6 to 23 units.
- **loan figure:** matches slide 61, with periods turned into months (5 years = 60,
  5 months = 5, 3 years = 36, 4 years = 48).
- **weather figure:** class, number and probability columns match slides 63, 64, 65.

Definitions checked against Mitchell and the slide: training example ⟨x, f(x)⟩, target
function (target concept), hypothesis, hypothesis space, version space (hypotheses consistent
with every training example), inductive learning hypothesis (the wording at line 242 matches
Mitchell's section 2.2.1 and slide 62), and the two causes of an empty version space (a wrong
training row, or the target not in the hypothesis space). All correct and standard. Every link
points to a real post of weeks 1 to 3. No em or en dashes. Questions only under Test yourself.
The demo's hex colours follow the house rule for canvas demos (the canvas stays dark in both
themes; `atelier/04-blocks.md` line 73) and match the week 2 demos.

## Wrong or contradictory facts

1. **Lines 238 and 277: "With real data the version space is nearly always empty" is too
   strong as general knowledge, and the post contradicts it at line 253.** It holds for a
   small hypothesis space such as straight lines. A large hypothesis space usually holds
   hypotheses that fit every training row exactly: line 253 says so ("can find one that fits
   the rows by chance"), and `week-02/09-what-real-data-looks-like.md` line 237 says "With more
   columns than rows, a model can usually fit every training row exactly, and in many ways".
   Fix: line 238, "With real data and a hypothesis space as small as straight lines, the version
   space is nearly always empty."; line 277, "with real data and a small hypothesis space it is
   usually empty".

2. **Line 7: the words are attributed to Mitchell's book (chapters 1 and 2), but two of them
   are not from it, and the line names a person.** Target function, target concept, training
   example, hypothesis, hypothesis space, version space and the inductive learning hypothesis
   are in Mitchell chapters 1 and 2. "Classifier" with classes {1, ..., K}, and probability
   estimation as a third kind of target next to classification and regression, are not
   Mitchell's. Slide 66 lists three books (Mitchell, Alpaydin, Bishop). The writer brief and the
   checker brief also say "no names of people"; that rule was probably meant for people in the
   class, so this one is for the owner. Smallest fix: "Most of them come from the textbook
   *Machine Learning* (chapters 1 and 2)" or "They are the words of the standard textbooks",
   dropping the name if the owner wants the rule applied to authors too.

3. **Line 253 and the few figure: "more rows rule most of them out" uses version space
   language for an approximate fit.** By the definition at line 60 a hypothesis is ruled out
   when it gets any row wrong. In the bottom panel h1 misses every one of the 12 rows by up to
   3.3 units, so by that definition h1 is ruled out too, yet the panel says "12 rows: h1 only".
   The inductive learning hypothesis is about fitting well, not exactly, so the section only
   needs to say so. Fix: line 253, "more rows leave only the hypotheses that fit them closely";
   panel title, "12 rows: h1 fits".

4. **Lines 22 and 46 disagree about what f is.** Line 22 calls the target function "the rule
   that gives the mark a student will really get"; line 46 says the real marks scatter around
   f instead of lying on it. Both cannot hold. Fix: line 22, "The true rule that links a
   student's study habits to their mark is the target function."

5. **Weather figure caption (line 263) and line 259: "The features are the same in all three"
   is not quite true.** In the number version humidity is the target, so it leaves the
   features (slide 64 puts an Altitude column in its place). Line 267 says this, the caption
   contradicts it. Fix: caption, "The other features stay the same; only the target changes, and
   in the number version humidity is the target, so it is not also a feature."

## Missing content

None of substance. Every item of slides 58, 59, 61, 62, 63, 64 and 65 is in the post, and every
heading and tool of the map's section 08 is there (the "Where this sits" heading is the opening
paragraph without a heading, which is how the approved sample opens). Step 4's "regularization"
(slide 58) is left out here, which is fine because week-02/06 line 80 covers it.

## The reader, order of terms, agreement with other posts

6. **Line 58: $\theta_0$ and $\theta_1$ are used before any post has explained them.** Post 09
   comes after this one. Line 37 only says the subscript names the parameters. Fix: "every pair
   of numbers $\theta_0$ (the intercept, the $b$ of earlier weeks) and $\theta_1$ (the slope,
   the $w$)", matching `terms.md` line 148 and post 09 line 48.

7. **Lines 18 to 20 retell week-02/06 at some length.** Week-02/06 already follows the workflow
   through a linear regression job (the car price table, lines 124 to 139) and defines loss,
   optimization and generalization; it even has the same sentence "Plain linear regression has
   no hyperparameters to tune". Line 20 defines the loss and optimization again in full. The
   map asks for "reminder and link, not a second telling". Smallest fix: cut the definitions in
   line 20 to their names with the marks specifics (survey answers as $x$, the mark as $y$, the
   line, the test set), and leave the definitions to the link at line 11.

8. **Line 46 and Test yourself 6 say h "agrees with f on the training rows"; in the figure h
   misses them by up to 3 marks** (3 hours: f 46.9, h 49.9; 13 hours: f 81.2, h 83.8). The
   caption correctly says "passes close". Fix: line 46, "The hypothesis is close to $f$ on the
   training rows".

9. **Line 270: "Probability estimation gives a number, and it is still not regression" is a
   convention, and a later model will seem to break it.** Logistic regression, which most
   courses teach soon after linear regression, has "regression" in its name and does
   probability estimation. The three-way split follows slide 62, so the sentence can stay with a
   softer verb. Fix: "it is counted as a kind of its own, because the number belongs to a
   class".

10. **Line 20 and the marks figure, step 6: "Plain linear regression has no hyperparameters"**
    agrees with week-02/06 line 139 and is right for least squares solved by a formula. When the
    line is trained by gradient descent (named in post 10, taught in week 4) the step size is a
    hyperparameter. Optional fix: "Plain linear regression solved by a formula has no
    hyperparameters".

## Rules

11. **Length.** The figure check counts 2,944 words of prose; the brief asks for about 2,000 to
    2,500. Findings 7 and the repeated hypothesis space sentence (line 58's "never outputs a
    curve", also post 09 line 77) are the easiest places to cut.

12. **Figure check notes, no "!" lines.** The section "Concept, positive and negative examples,
    classifier" has no visual (the loan figure above it carries the positive and negative
    labels, so this may be fine). The marks, loan, vs and weather figures each have 5 to 7
    full-contrast labels; the check suggests `fig-note` for the ones that do not carry the
    point.

No mention of the lecture, the class or the slides; no exam or course administration; no
"not just X, it's Y"; no slogans; no colour, size or font written directly in a figure.
