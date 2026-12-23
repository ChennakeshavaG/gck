# Files compared with the posts: ISM week 2

Compared with posts 01 to 07 as they stood on 2026-12-23. Weeks 3 to 5 were searched before
anything was called missing. Posts 01 to 03 come from pages 45 to 95 of week 1's deck: their
gaps are in week 1's `file-comparison.md`.

## Files read

- `slides-annotated.pdf`, 49 pages, the Session 2 deck (probability) with ink. Its title page
  is dated 2 and 3 May 2026, an earlier run of the course.

## Missing

- **P39 to P41, counting. `must`.** In no post. Week 5's page says past papers ask it and that
  class will teach it, week 3's deck lists it under its formulas (P60), and week 6's lecture
  uses nCx for the binomial. New post `week-02/08-counting-permutations-and-combinations.md`.
  - n! = n(n - 1)...1 = n x (n - 1)!, and 0! = 1.
  - Order matters: nPr = n! / (n - r)!. Order does not: nCr = n! / (r! (n - r)!), so
    nPr = r! x nCr.
  - Example 8: a committee of 5 from 8 men and 4 women, women in the majority. 3 or 4 women:
    8C2 x 4C3 + 8C1 x 4C4 = 112 + 8 = 120. All: 12C5 = 792. 120/792 = 5/33 = 0.152.
  - P44 Q4: 10 motors, 2 bad, 2 picked. Both good: 8C2 / 10C2 = 28/45 = 0.622. One of each:
    8 x 2 / 45 = 16/45 = 0.356.
- **P21, P23, P43 Q3, P46 Q7 and Q8, only one of two events. `must`.** In week-02/06.
  - A only: P(A and not B) = P(A) - P(A and B). Week-03/04 teaches it; week 2 uses it only
    inside a proof.
  - Exactly one of two: P(A) + P(B) - 2 P(A and B). In no post: the explorer of week-03/05 has
    only the three-event form.
  - De Morgan: neither = 1 - P(A or B) (in week-03/04); not both = 1 - P(A and B) (only a
    button in the explorer).
  - Q3: P(A) = 0.6, P(B) = 0.8, both 0.5. At least one 0.9; exactly one 0.1 + 0.3 = 0.4.
  - Q7: P(A or B) = 7/8, P(A and B) = 1/4, P(not A) = 5/8. P(A) = 3/8, P(B) = 3/4, A only 1/8.
  - Q8: P(A) = P(B), neither = both = 1/6. P(A or B) = 5/6, so 2P(A) = 5/6 + 1/6 and P(A) = 1/2;
    not both 5/6; exactly one 2/3.
- **P37 example 6, largest product. `must`.** A and B are mutually exclusive and A or B is S.
  Then P(B) = 1 - p, and p(1 - p) is largest at p = 1/2, so the largest P(A)P(B) is 1/4.
  Week-02/06.
- P47 Q9, a joint table of proportions. `small`: week-04/04 teaches joint and marginal
  probabilities on counts. Rows are the auto deductible, columns the home one:

  | | N | L | M | H |
  | --- | --- | --- | --- | --- |
  | L | 0.04 | 0.06 | 0.05 | 0.03 |
  | M | 0.07 | 0.10 | 0.20 | 0.10 |
  | H | 0.02 | 0.03 | 0.15 | 0.15 |

  The file prints 0.1 in the last cell, and its cells then add to 0.95. With 0.15 they add
  to 1. Medium auto and high home 0.10; low auto 0.18; low home 0.19; same level
  0.06 + 0.20 + 0.15 = 0.41; different 0.59; at least one low 0.18 + 0.19 - 0.06 = 0.31; neither
  low 0.69. As printed, "same" would be 0.36.
- P43 Q2. `small`. One witness is truthful 80 percent of the time, another 60. They contradict
  each other with chance 0.8 x 0.4 + 0.2 x 0.6 = 0.44, taking them as independent. It is
  "exactly one" for independent events; week-03/06.
- P9, P10, P18 ink. `small`. "Exhaustive" for events that cover S (defined in week-03/07),
  "disjoint" for mutually exclusive (in no post), and n coins give 2^n outcomes. Week-02/04.
- P4 to P6 ink. `small`. Fixed laws such as v = u + at against uncertain things such as a
  diagnosis, as the reason for probability. Week-02/04.

## Differs

- P23: its independent column says "mutually exclusive event is P(A and B) = P(A)P(B)", and a
  mutually exclusive picture overlaps. Misprints; week-02/07 already puts both right.
- P48: "Event: outcome of an experiment". An event is a set of outcomes, as P12 and the post
  say.
- P13 ink: the complement as "all those events other than A". It is the outcomes not in A, as
  the post says.
- P47: the table adds to 0.95, see above.

No wrong statement was found in posts 04 to 07. In post 02, the sentence on the position rule
needs softening (week 1's comparison, P78 to P82).

## Settled questions

- "The lecturer shared no slides" is out of date.
- Quartiles, box plots and spread (from week 1's deck): whiskers stop inside the fences (P77,
  P82); fences 5 and 25 belong to the nine values (P74); "a sample has less variability" is
  printed True (P71); n - 1 is for an unbiased estimate (P52); the noise answers 64.89, 7.80,
  60.88, 12.6, 38.9 and 89.3 agree (P90, P91).
- Example 3: P(M) = 4/9 and the answer 14/45. Example 5: 0.005 and 0.995. Neither 7 nor 11:
  28/36 = 7/9.
- P22 says independent events can happen together, in line with post 07.

## Still open

- The questions at 0:14:09 and 1:00:59, which cannot be made out.
- Why counting a word is a random experiment: P8 lists it and gives no reason. The post's
  reading stands.
- Calculators: nothing in the deck. Week 3's page already has the answer (any but a
  programmable one), so week 2's note can point there.

## Extra practice

- P42 Q1, accounts 40, 35 and 25 percent: single 0.25, and unions 0.60, 0.65 and 0.60.
- P45 Q5, coffee 55, soda 45, either 70 percent: both 0.30, neither 0.30.
- P46 Q6, 80 students, 30 and 20 in two courses, 10 in both: 40/80 = 1/2.
- P15, P20, ten families, 6 take one paper, 4 another, 3 both: 7/10.
- P22 ink, heart and ace: 1/4 x 1/13 = 1/52, independent and not mutually exclusive.
