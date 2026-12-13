# Check: 01-why-naive-bayes-assumes-conditional-independence.md

Checked against the checker brief, the writer brief, topic-map section 01, `slides.md`
(slides 01 to 13), `transcript.md` 00:00:22 to 00:21:14, week 4 posts 01, 03, 04 and 05, and
week 5 post 02 (for overlap). Line numbers are the post's.

## Arithmetic recomputed (all correct)

- $2(2^n - 1) + 1 = 2^{n+1} - 1$: right, and the check paragraph (line 90) is right.
- Table (lines 134 to 140): n = 1: 3 / 3; n = 2: 7 / 5; n = 3: 15 / 7; n = 10: 2,047 / 21;
  n = 30: $2^{31} - 1$ = 2,147,483,647 / 61. All right. Growth figure, n = 4: 31 / 9, right;
  every `data-count` matches its cells.
- `full` figure: 8, 7, 14, 15 cells, dashed cells in the right places, data-counts right.
  `naive` figure: 2, 1, 3, 6, 7, right. Subscript labels X1, X2, X3 centred on their pairs.
- `lastcell` ("why one is taken off"): 0.4 + 0.3 + 0.2 = 0.9, last cell 1 - 0.9 = 0.1, the
  derived cell is 11, matches the caption and aria-label. Labels do not collide at 11px mono.
- `empty` figure against slide 12/13: Dear 8 normal, 2 spam; Friend 5, 1; Lunch 3, 0; Money
  1, 4; 17 normal, 7 spam, 24. So "neither" is 3 + 1 = 4 normal and 0 + 4 = 4 spam. The
  figure's 0, 8, 5, 4 and 0, 2, 1, 4 are right and add to 17 and 7.
- Products (lines 170 to 177): 8/17 x 5/17 = 40/289 = 0.138; 2/7 x 1/7 = 2/49 = 0.041; times
  the priors 17/24 and 7/24 they give 40/408 and 2/168, normal wins. Right.
- `twice`: once, 0.40 / (0.40 + 0.10) = 0.80; twice, 0.32 / (0.32 + 0.02) = 0.941, shown
  0.94. Bar widths 180 x 0.8 = 144.0 and 180 x 0.941 = 169.4. Right.
- Test yourself: Q1 63 and 11; Q3 17 and 9; Q4 0.12; Q5 $2^{20}$ = 1,048,576, at least
  1,047,576 empty, 41; Q6 7 and 5. All right.

## Must fix

1. **"Nearly doubles" is the wrong way round (line 7, caption line 131, aria-label line
   356).** Going from n to n + 1 features, $2^{n+1} - 1$ becomes $2^{n+2} - 1 = 2(2^{n+1} - 1) + 1$:
   double plus one, so a little more than double (3 to 7, 7 to 15, 15 to 31). "Nearly" says
   a little less. Line 142's "roughly doubles" is fine. Fix: "more than doubles" or
   "doubles, plus one" in all three places.

2. **The 24 emails do not show what line 150 says they show (lines 146 to 157, figure
   `empty`).** "Filling the table" argues that the full table has too many cells for the
   data, then says the 24 emails "show this with two features". They do not: the "both" cell
   is empty because every training email holds exactly one word, by how the data were made,
   not because 24 emails are too few for 4 cells. In this data, Dear and Friend never occur
   together in either class, so here the assumption is plainly false (within each class the
   two words are mutually exclusive), and the product's 40/289 is a score the data do not
   support. The guess question "how many training emails fall in the new email's cell" also
   has a trivial answer once the reader has just read "one word each". Fix: say plainly that
   the cell is empty because each email holds one word, and use it as a small stand-in for the
   empty cells of a large table, not as evidence of thin data; or cut it to the one line the
   map planned (see 3).

3. **Overlap with post 02 at length (lines 150 to 177).** The map (heading 9) planned one line
   here: "Post 02's Dear Friend is a combination no training email contains, yet the product
   scores it." The post instead introduces the training data, draws the 2 x 4 table of counts,
   writes $P(D, F \mid N) = 0/17$, and works $P(D \mid N)\,P(F \mid N) = 40/289$ and $2/49$.
   Post 02 owns all of this: "The training data: 24 emails of one word each" (its line 47),
   "The six probabilities" (line 117) and "Why the product can score this email" (line 165),
   which makes the same 0 of 17, 0 of 7 argument. It also uses post 02's data and letters
   ($D$, $F$, $N$, $S$) before post 02 sets them up. Fix: cut lines 150 to 177 to two or three
   sentences with a link to post 02's "Why the product can score this email", keeping the
   general argument of lines 146 to 148; drop the `empty` figure (or move it to post 02 if
   its writer wants it).

4. **The thunder sentence (line 32) disagrees with week 4.** "Thunder comes with lightning
   whether or not it rains" reads as "lightning always brings thunder". Week 4 post 05's
   counts have thunder on 3 of 4 lightning days, rain or not, and its sentence is "Thunder
   comes from lightning, so once lightning is known, rain says nothing more about thunder".
   Fix: "Once lightning is known, rain says nothing more about thunder, so ...".

## Suggestions

5. **Overlap with week 4, the two "in brief" sections (lines 9 to 41), about 400 words and
   four display formulas.** Measured against week 4:
   - Lines 11 to 18 restate week 4 post 01's statement in full (conditions and formula),
     and line 20 repeats its "Reading the formula" (numerator by the multiplication rule,
     denominator by total probability, the definition with both parts written out). This is
     the lecture's recap and a kept question (00:01:13), so the statement can stay; line 20
     could be one sentence.
   - Lines 26 to 41 repeat week 4 post 05's definition, the comma meaning "and", the
     thunder example, the product formula, the gloss of $\prod$ (week 4 has "The sign
     $\prod$ is a capital pi, the product sign...") and, nearly word for word, week 4's
     "Within one class, the chance of two features together is the product of their separate
     chances within that class" (line 41 here). Fix: drop the $\prod$ gloss and the
     "Within one class" sentence, or keep one of them, and leave the rest to the link.
   - Lines 144 to 148 repeat week 4 post 05's "Why assume it" (the 36-cell grid, "each is
     filled from all the rows of its class", 15 against 7). The map planned this as heading
     9 and the new part (the count per cell, a billion cells for 30 features) is new; fine
     as is.
   - Lines 181 to 188: the house example is a one-line reminder with a link, and the
     numbers are new. Fine.
   No number, letter or term disagrees with week 4 apart from finding 4. Small differences,
   not errors: the statement here drops week 4 post 01's "of a sample space $S$"; week 4 post
   05 says "ham (genuine mail)" where this post says "normal mail" (post 02 says "normal mail
   (also called ham)"); the slide's $P(X)$ for the evidence here against week 4 post 03's
   $P(E)$, which line 22 handles by naming the parts and linking.

6. **Week 4 post 05's link into this post points partly at the wrong place.** Week 4 post 05
   line 9 says "The classifier itself, its steps and the reason for its name are in [Why
   Naive Bayes assumes conditional independence]". This post holds the definition (heading
   "The Naive Bayes classifier", line 43) and the reason for the name (line 67). The steps
   (the four steps of slide 11, Bayes' rule, the product, the MAP rule, classifying a new
   point) are in week 5 post 02, `02-the-naive-bayes-classifier.md`, under "## The classifier
   in four steps" (its line 13). This post itself says so correctly at line 65. Fix (in week 4
   post 05, for the main session): "The classifier and the reason for its name are in [post
   01]; its steps, worked on a spam filter, in [The Naive Bayes classifier, worked on a spam
   filter](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/)."

7. **Line 148, "most of the rest hold one or two emails", is not supported.** With a million
   emails over a billion cells it depends on how the emails cluster; real mail clusters a lot.
   Fix: "and many of the rest hold only a few".

8. **Line 67, "in spam and in normal mail alike", is an unsupported claim** (a "Dear Friend"
   greeting is more typical of spam). Fix: drop "in spam and in normal mail alike"; the point
   needs only that they go together within a class.

9. **Line 103, the spreadsheet "total row" analogy misleads a little.** A total row is the sum
   of the others; the worked-out cell is 1 minus their sum, a balancing figure. Line 92's
   lookup-map line already gives the software view. Fix: drop the sentence, or say "like the
   balancing line that makes a ledger add up".

10. **Line 54 bolds "joint distribution" as a new term** with no reminder that week 4 post 03
    defined joint probability. Fix: add "(the joint probability of [Prior, likelihood,
    posterior and evidence](...week-04/03-prior-likelihood-and-posterior/), for every
    combination)". Post 05 of this week also calls the table "their joint distribution", so
    the word is right.

11. **"Feature" is used from line 7 without a one-clause reminder** (terms.md:
    `ml/week-01/01-what-machine-learning-is`). Fix: "the features (the columns recorded for
    each email)" at first use.

12. **Caption of `full` (line 79)** says "A filled cell is a number to learn", but in step 1
    all 8 cells are filled before one is taken off. Fix: "From step 2, a filled cell is a
    number to learn ...".

## By section

- A. Facts: findings 1, 2, 4, 7, 8. All arithmetic is right (above).
- B. Missing: clean. Every kept question (00:01:13, 00:11:35, 00:16:37, 00:19:11, 00:20:25),
  every correction ($n$ not $k$, $P(E_i) > 0$ and $P(A) > 0$, the prior is one number, $P(X_n
  \mid Y)$, $2^n$ before the 1 is taken off), slides 01 and 07, the "reduces the complexity"
  answer and the forward remark on text classification are in. The LLM question at 00:16:45
  is outside this post's range.
- C. Order of terms: findings 10, 11; otherwise clean.
- D. The reader: findings 2, 9.
- E. Site rules: clean. Three front matter fields, tokens only, no `font-size` or hex, no
  character drawing, no text blocks, table of three columns, no mention of lecture or people,
  every link uses a listed file name (week 3 links to posts not yet written, as expected).
- F. Overlap: findings 3, 5.

## Unsure

- Whether the slide's table is 24 one-word emails or 24 word occurrences; the map and post 02
  read it as one-word emails, and finding 2 follows that reading.
- Whether the owner wants the "in brief" sections as long as they are; the map asked for "a
  few lines each" and they are about twice that.
- I did not open the page in a browser; label widths were estimated from the 11px mono size.

## Fixes applied

1. Applied. "Nearly doubles" is now "more than doubles" in the opening paragraph and the `growth` caption; the aria-label says "doubling plus one each time".
2. Applied, together with 3. The new paragraph says the cell is empty because each email holds one word, by how the data were made, and uses it as a small stand-in for the empty cells of a large table. The guess question went with the cut.
3. Applied. Old lines 150 to 177 are now one paragraph: the stand-in above, a link to post 02's "Why the product can score this email" (anchor checked on the page), and the existing forward link to post 03. The `empty` figure and its code are removed, and with them the letters $D$, $F$, $N$, $S$, the 0/17 and 0/7 counts and the 40/289 and 2/49 products.
4. Applied. Now: "Once lightning is known, rain says nothing more about thunder, so ...", matching week 4 post 05.
5. Applied in part, as the finding suggests. The "Reading the formula" paragraph is now one sentence, keeping the links to the multiplication rule, total probability and the proof. Dropped the "Within one class ..." sentence and kept the $\prod$ gloss, because the post explains each symbol after its formula. The statement of the theorem stays (kept question, 00:01:13), and so do the lines the finding calls fine (144 to 148, 181 to 188).
6. Not applied here: it is a change to week 4 post 05, and this fix was limited to this post. Left for the main session, with the wording the finding gives.
7. Applied. Now: "and many of the rest hold only a few".
8. Applied. Removed "in spam and in normal mail alike".
9. Applied. Removed the spreadsheet total-row sentence; the lookup-map line stays.
10. Applied. Added "(the joint probability of [Prior, likelihood, posterior and evidence](...week-04/03...), for every combination)" after "joint distribution".
11. Applied. The first use is now "[features](ml/week-01/01-what-machine-learning-is) (the columns recorded for each email)".
12. Applied. The caption of `full` now says "From step 2, a filled cell is a number to learn".

Found by the browser check and repaired: in Test yourself answer 5, the inline formula $1{,}048{,}576 - 1{,}000 = 1{,}047{,}576$ was 242 px wide in a 232 px line at 320. It is split into "$1{,}048{,}576 - 1{,}000$, which is $1{,}047{,}576$".

Checks after the fixes: figure-check shows no "!" lines; its "?" lines were there before these fixes (sections with no figure, two labels over 16 characters). Plain-writing check: three question hits, all in Test yourself. Browser at 375 and at 320, light and dark: the geometry script found nothing and the page does not scroll sideways. `npm test`: 26 of 27 pass. The one failure is the link test, and every broken link points to a week 3 post that is still being written (one ENOENT clash on the first run; the rerun was clean). Prose is about 2,400 words.
