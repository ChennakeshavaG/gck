# Check of 06-three-definitions-of-probability.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability.md`.
Line numbers are the post's. Every number was recomputed in Python (scripts in the
scratchpad, `w2-check05/nums.py` and `w2-check05/lln.py`).

## Numbers recomputed

All of these are right as written:

| Claim | Line | Result |
| --- | --- | --- |
| odd, less than 5 | 11 to 22, figure | 3/6 = 1/2, 4/6 = 2/3 |
| five heads in a row | 51 | 1/32 |
| exactly 500 heads in 1,000 | 60, Q3 | 0.02523, 1 in 39.6: "about 1 run in 40" is right |
| 0.45 to 0.55 after 100 tosses | 60 | 0.7287 with the bounds included (45 to 55 heads); 0.6318 with them left out (46 to 54). "73 in 100" matches only the inclusive reading, and "between" is ordinarily read that way, so the wording is fine |
| 0.45 to 0.55 after 1,000 tosses | 60 | 0.99861 inclusive (450 to 550), 0.99827 exclusive (451 to 549). Both are above 0.998, so "more than 998 in 1,000" holds either way |
| fair die counts | 45, figure | 104 + 97 + 96 + 105 + 101 + 97 = 600; 97/600 = 0.1617, shown as 0.162 |
| loaded die counts | 45, figure | 93 + 88 + 91 + 86 + 95 + 147 = 600; 147/600 = 0.245, close to 0.25 (expected 150, standard deviation 10.6) |
| loaded die total | 236 | 5 x 0.15 + 0.25 = 1 |
| three runs end at 0.499, 0.533, 0.473 | 60, figure | Read from the path data: the last points are y = 90.1, 86.0 and 93.2, which give 0.4992, 0.5333 and 0.4733 (499, 533 and 473 heads). Every step of all three paths is one a real coin sequence can make. The highlighted run is at 1 for tosses 1 to 5 and 5/6 at toss 6. The seed is not in the post, so I could not rerun it, but the drawn data agree with the prose |
| 7/6 breaks axiom 2 | 260 | 3/6 + 4/6 = 7/6 > 1; minus 2/6 gives 5/6 |
| at least one head in three tosses | 318 | 1 - 1/8 = 7/8 |
| Test yourself 1 | 348 | 16/52 = 4/13 = 0.308 |
| Test yourself 2 | 349 | (b) 2/6 = 1/3; (c) 0.6 + 0.5 = 1.1, not 1 |
| Test yourself 4 | 351 | 1 - 25/36 = 11/36 = 0.306 |
| Test yourself 6 | 353 | A u B = {2, 4, 5, 6}, 4/6; 3/6 + 3/6 - 2/6 = 4/6 |

Figures read against the prose: the classical panels pick 1, 3, 5 and 1 to 4; the bars
are 0.45 units per roll on baselines 92 and 224, every bar height matches its count, and
both dashed lines sit at 100 (y = 47 and y = 179); the tosses axis is log10, 80 units per
power of ten from 1 at x = 44 to 1,000 at x = 284; the axioms panel picks E1 = {1, 2} and
E2 = {5}, with the brackets under the right cells; the scale puts 1/6, 1/2 and 2/3 at 66,
150 and 192 on a line from 24 to 276; in the addition figure 5 is in A only, 1 and 3 in
the overlap, 2 and 4 in B only, 6 outside, panel 2 highlights 1 and 3 as counted twice and
panel 3 says counted once; the complement figure has 6 in the circle and 1 to 5 outside.
The demo starts with five heads (`start()` adds five 1s), each tap adds as many tosses as
there are, so 5, 10, 20 up to 5 x 2^11 = 10,240, and the line is the running fraction
`heads / n`. The prose at line 62 matches the code.

## A. Facts

1. **Line 196: "when, and only when" is false.** The classical count gives the true
   probability whenever the outcomes are equally likely, but the converse fails: on the
   loaded die of the post, the sure event S still gets 6/6 = 1, the null event 0/6 = 0,
   and an event can match by chance (a die loaded so that P(1) = 0.25 and P(2) = 0.083
   still has P({1, 2}) = 2/6). This is the "always/only" overstatement week 1 kept
   finding. Replace the sentence with: "The classical count is sure to give the true
   probability when the outcomes really are equally likely. When they are not, it can be
   wrong, as it is for a 6 on the loaded die."

2. **Lines 30, 34, 45 and the `loaded` figure: the made-up counts are far tidier than real
   rolls, and the post then teaches the reader the wrong spread.** Line 30 asks the reader
   to guess how far from 100 a fair die's count is likely to be, and line 45 answers with
   "between 96 and 105". In 600 rolls of a fair die each count has a standard deviation of
   9.1: a count is within 9 of 100 only about 70 percent of the time, and all six counts
   fall in 96 to 105 in about 1 run in 100 (simulated, 20,000 runs). The chi-square
   statistic of the fair counts is 0.76 against a usual value near 5; the loaded die's five
   other faces (93, 88, 91, 86, 95 against an expected 90, standard deviation 8.7) are just
   as tidy. Propose new counts with the usual spread, keeping 147:
   - fair die: 108, 91, 104, 89, 114, 94 (sum 600, chi-square 5.1); a 6 is 94/600 = 0.157.
     Bar heights 48.6, 40.95, 46.8, 40.05, 51.3, 42.3; y = 43.4, 51.05, 45.2, 51.95, 40.7,
     49.7.
   - loaded die: 97, 81, 92, 99, 84, 147 (sum 600); heights 43.65, 36.45, 41.4, 44.55,
     37.8, 66.15; y = 180.35, 187.55, 182.6, 179.45, 186.2, 157.85.
   - line 45: "The fair die gives $\frac{94}{600} \approx 0.157$ for a 6, close to the
     count's $\frac{1}{6} \approx 0.167$. The loaded die gives $\frac{147}{600} = 0.245$.
     The fair die's six counts lie between 89 and 114, none exactly 100: in 600 rolls of a
     fair die a face's count is usually within about 9 of 100, and within 18 in about 19
     sets of rolls out of 20. Another 600 rolls would give other counts: an empirical
     value is an estimate, and it changes from one set of trials to the next."
   - table line 200: "fair | 1/6 | 0.157 | 1/6"; figure header "6: 94/600 = 0.157"; the
     aria-label counts to match.
   - line 196: "The counts of both dice were made up: the fair die's to look like real
     rolls of a fair die, the loaded die's to match a true chance of 0.25 for a 6." (The
     post now says only the loaded die's were made up, which implies the fair die's were
     real.)

3. **Lines 47 and 340 (Q2a): an empirical value is called "the chance".** "37 failed
   requests out of 10,000 gives 0.0037 as the chance that a request fails" and "184 rows
   right out of 200 gives 0.92 as the chance that it gets a new row right" state the
   estimate as the true probability, which is the very confusion the section at line 192
   corrects. Line 47: "gives 0.0037 as an estimate of the chance that a request fails",
   and "gives 0.92 as an estimate of the chance that it gets a new row right". Q2(a): "so
   the chance that the next one fails is estimated at 0.0037".

4. **Line 226: "any number" should be "any finite number".** Applying axiom 3 again and
   again proves additivity only for a finite list of events. Additivity for an endless
   sequence of events (needed for continuous distributions later in the course) is a
   separate assumption in the standard axioms and does not follow from axiom 3. Replace
   "covers any number of mutually exclusive events" with "covers any finite number of
   mutually exclusive events". Line 333 ("probabilities of mutually exclusive events add")
   is fine as it stands.

5. **Line 190: the description of the demo undersells how fast the line settles.**
   Simulating the demo exactly (five heads, then fair tosses to 10,240; 2,000 runs): the
   last toss at which the line is outside 0.45 to 0.55 has a median of 136, and it is
   before 245 in 3 runs out of 4 and before 390 in 9 runs out of 10; 99.5 percent of runs
   stay inside from 1,000 on. "Stays inside it from about a thousand on" is true but reads
   as the typical answer to the guess at line 62. Replace with: "In most runs the line
   leaves the grey band now and then over the first hundred or two hundred tosses. In 9
   runs out of 10 it stays inside from about 400 tosses on, and nearly always from 1,000
   on. Each new run takes a different path, and each closes in on 0.5." (This also drops
   "every path", which is true only with probability 1.)

6. **Line 396, `loaded` aria-label: "97/600 = 0.16"** where the figure header and the prose
   say 0.162. Make it "0.162" (or "0.157" with the counts of finding 2).

## B. Missing

1. **The law of large numbers does not make the coin make up for a lead.** The demo starts
   after five heads, the natural place for the gambler's fallacy: the reader may think
   tails become more likely so the fraction can return to 0.5. The fraction comes back
   because later tosses swamp the first five, and the gap in counts between heads and
   tails usually grows (by about the square root of the tosses) while the fraction
   shrinks toward 0.5. Add after line 60: "The law does not say the coin makes up for the
   five heads. The next toss is still heads with chance $\frac{1}{2}$. The fraction comes
   back toward 0.5 because the later tosses far outnumber the first five, and the gap
   between the number of heads and of tails usually grows as the tosses go on, while the
   fraction it makes shrinks." A matching Test yourself "find the error" item would suit:
   "After five heads, tails is due."

2. **The law's condition is not stated.** Line 58 says only "over a large number of
   trials". The law needs independent trials run the same way each time, which is also
   what links it to IID. Line 58: "over a large number of independent trials, run the same
   way each time, the empirical probability of an event tends to its true probability."

3. Kept questions: both answered (empirical against true, line 192 to 203; what true
   probability is, line 194). Corrections: all three present as correct statements with no
   mention of a class (line 203 "different methods"; line 60 and Q3 "tends to"; line 194
   and line 326 on true probability). Smaller items: "second kind of objective
   probability" (line 43), "formula matters less than the law" (line 51), five heads
   possible (line 51), all present. The week 1 page link for the 1/6 of a 3 is there (line
   24) and that page does say it.

## C. Order of terms

1. **"True probability" is used at lines 58 and 60, in the statement of the law, and
   defined only at line 194.** Add a gloss at its first use, line 58: "tends to its true
   probability, the event's actual chance (more on this below)."

2. **Line 7: "IID" is not expanded.** "IID (independent and identically distributed) data
   is defined with probabilities".

Post 04's terms are reminded in one sentence at line 7 with a link and are not redefined;
the two posts agree on every definition (union "in A or B or both", complement, mutually
exclusive as no outcome in common, the null event at 0 and S at 1, the overlap counted
twice). Line 7's reminder packs six definitions into one sentence; it would read more
easily as two.

## D. The reader

1. **Line 209: the "school of intuition" sentence should go.** "Another way of doing
   mathematics starts from what seems true by intuition" sets up a contrast that does not
   hold: mathematics does not accept what seems true as a result, and axioms themselves
   are usually chosen from intuition. The school it seems to echo, intuitionism, is about
   which proofs are allowed and has nothing to do with probability. Delete the clause, so
   the sentence reads: "The axiomatic way writes the rules down first and derives
   everything from them."

2. **Analogies.** The post has four software pictures: server logs and a model's test
   score (line 47), the Java interface (line 238), and admin and auditor roles with SQL
   `UNION` (line 291). The logs and the test score are examples of empirical probability
   rather than analogies, and Q2 and Q5 use them: keep them. The Java interface comes
   after the plain statement and makes the point that the axioms give no number: keep it.
   **Cut the roles and SQL sentences at line 291** ("Counting users who hold ... gives the
   same count."): they repeat, with counts rather than probabilities, the "counted twice"
   point that post 04 (its line 103, plus its Java set code) and this post's own figure
   already make. Line 291 then ends after "$\frac{1}{2} + \frac{1}{2} = 1$."

3. **Line 224: the derivation of $P(\varnothing) = 0$ stops one step short, and the
   paragraph ends on a stray sentence.** Replace the last two sentences with: "The null
   event gets 0: $S$ and $\varnothing$ share no outcome and their union is $S$, so axiom 3
   gives $P(S) = P(S) + P(\varnothing)$, and so $P(\varnothing) = 0$." Move "Axiom 3 is
   about mutually exclusive events" into line 217: "Here $E_1$ and $E_2$ are any two
   mutually exclusive events, and $\varnothing$ is the empty set, the null event with no
   outcomes."

4. **Lines 268 to 275: "B only" could be tied to the notation of post 04.** Add: "Call the
   outcomes of $B$ that are not in $A$ "$B$ only", the event $B \cap A^c$." The proof itself
   is right: subtracting the two lines gives $P(A \cup B) - P(B) = P(A) - P(A \cap B)$.

5. **Paragraphs ending on a punchline, and one slogan opener.**
   - Line 51 ends "Five tosses are too few." Join it: "and nothing is wrong with the coin:
     five tosses are too few to show its chance."
   - Line 26 opens "The condition carries the weight." Replace with "The count is right
     only under that condition."
   - Line 190 ends "every path closes in on 0.5" (see A5 for the replacement).

6. **Line 260 narrates panel 2 of the addition figure.** "The faces 1 and 3 are in both
   events, so the sum counts each of them twice" repeats the panel and its caption. Shorten
   to: "The sum $\frac{3}{6} + \frac{4}{6} = \frac{7}{6}$ is more than 1, which axiom 2
   rules out: the overlap has been counted twice." Line 266's worked numbers can stay,
   since they apply the formula just stated.

7. **Voice, against the week 1 sample.** Length is in range: about 2,330 words of prose
   before Test yourself (2,790 with it), against about 2,480 in the sample. The post
   departs from the sample in three ways. It has four software pictures where the sample
   has one (latency, as an example). Its opening paragraph spends most of its length on
   six reminders in one sentence, where the sample opens on a concrete number from the
   Machine Learning work. And the axioms section (lines 205 to 238) is mostly prose with
   one small figure, where the sample draws nearly every point; the derivations there are
   short and in `aligned` blocks, so this is acceptable. Otherwise the plainness, the
   guess-before-the-figure prompts and the Test yourself mix match the sample.

## E. Site rules

Clean. Four front matter fields (three used). No drawing with characters, no text blocks.
Figures use tokens only; the demo's hex colours and pixel fonts follow the Atelier rule
that canvas demos choose colours for a dark canvas, as the approved sample does. No
mention of a lecture, class, slides, exam or student, and no names. The minus in the
complement figure is a real minus sign. Inline formulas are single fractions, as in the
week 1 posts. Every link resolves: `ml/week-02/07-data-and-iid`, week 2 posts 04, 06 and
07, the week 1 page, and week 1 post 05; no link uses an anchor.

## F. Overlap

1. **Test yourself 4 (line 342) is the same question as post 06's Test yourself 2**: at
   least one 6 on two dice, by the complement rule. Replace it with: "Two dice are rolled,
   giving 36 equally likely pairs. Use the complement rule to find the probability that the
   two dice show different numbers." Answer: "The complement is "the same number on both":
   (1, 1) to (6, 6), 6 of the 36 pairs. $P = 1 - \frac{6}{36} = \frac{30}{36} = \frac{5}{6}$."

2. **Test yourself 1 (line 339) repeats post 04's Test yourself 4**, which already counts
   the 16 cards that are a heart or a king, so here only a division is left. Replace with:
   "Find the probability that one card drawn from a shuffled deck of 52 is red or a face
   card (jack, queen or king)." Answer: "26 cards are red and 12 are face cards, and 6 are
   both, the red jacks, queens and kings. $P = \frac{26}{52} + \frac{12}{52} -
   \frac{6}{52} = \frac{32}{52} = \frac{8}{13} \approx 0.62$."

3. Otherwise no overlap at length: post 06 restates the axioms and the two rules in a few
   lines and links here; post 07 treats mutually exclusive against independent, which this
   post only names (line 326).

## Unsure

- Whether the owner wants made-up data with realistic spread (A2) or would accept the tidy
  counts with a sentence saying real rolls spread more. The new counts above assume the
  first.
- The topic map asked for the three definitions side by side as a visual; the post gives
  a three-item list (line 320). A four-column table would be tight at 320 wide, so the list
  may be the better choice, but it is not a figure.
- The seed of the three runs in the `lln` figure is not in the post; I confirmed only that
  the drawn paths are valid coin sequences ending at 0.499, 0.533 and 0.473. Two of the
  three end about 1.7 and 2.1 standard deviations from 0.5, a little wider than typical,
  which does no harm.
- A1's converse counterexamples are about single events; if the writer meant "the count
  gives the true probability of every event", "when, and only when" is right. The
  sentence does not say that, so I kept the finding.
