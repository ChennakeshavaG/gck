# Facts for "Conditional probability explorer: three events, 49 cases"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- 49 cases on 100 students who play cricket, football and tennis. each drawn on three circles, counted region by region, worked out from the seven base probabilities. counts and formula check each other

## Links (full addresses, use each once or more)
- conditional probability, the definition, the condition as the new whole: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- the method on Venn regions, the same 100 students, three cases worked in full, a subset example, De Morgan's law and the distributive law at work: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/
- union, intersection, complement: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- addition rule, complement rule, De Morgan's laws, first explained: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independent and dependent events: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/

## Kind of post
- a practice page, shorter than the others of the week. the Venn regions post (link) teaches the method, this page is for practising it and comparing cases
- the explorer comes early, before the long explanations. then how to read it, a route, comparisons, questions

## What it is about
- 100 students, one picked at random, each equally likely. $A$ plays cricket, $B$ football, $C$ tennis. same letters to the end
- three circles cut the sample space $S$ into eight regions: only cricket 18, only football 14, only tennis 12, cricket and football only 10, cricket and tennis only 9, football and tennis only 7, all three 10, no sport 20. total 100
- **base probabilities**: the seven numbers such a problem gives, all else worked out from them

| Event | Probability |
| --- | --- |
| $A$ | 0.47 |
| $B$ | 0.41 |
| $C$ | 0.38 |
| $A \cap B$ | 0.20 |
| $A \cap C$ | 0.19 |
| $B \cap C$ | 0.17 |
| $A \cap B \cap C$ | 0.10 |

(the explorer lists all seven under its circles: a second copy in the post is optional)

- a pair such as $A \cap B$, 20 students, includes the 10 who play all three
- the Venn regions post works three cases on these students. the explorer holds 49, in nine groups: Base 7, Unions 4, Complements 3, Mixed 6, Counting 3, No sport 9, Given one 6, With complements 6, Given two 5

## The explorer. Figure `explorer`
- interactive, but placed as a figure, with a `figure` block, once. not a demo
- three circles with the count in each region, the seven base probabilities under them, a line with the case in words and its share. then the case buttons in nine groups, a table of the eight regions, the working, a check against the counts
- tap a group's name to open it, tap a case: drawing, table and working all change to it. one group open at a time
- opens on "no sport | not A": no sport, given no cricket, $20 / 53 \approx 0.377$. the No sport group is open at the start
- caption: describe only this first case, as drawn. top, the 20 students with no sport, filled. condition, not $A$, dashed outline round circle A and the frame. plain text, no TeX

## How to read it
- first case as the example, `no sport | not A`:
  - condition: no cricket, everything outside circle A. regions 20, 14, 12, 7, total 53
  - top: students in both the event and the condition. no sport, 20
  - left out: the four regions inside circle A, 18, 10, 9, 10, total 47
- drawing:
  - filled, count in bold: the top of the fraction, in both the event and the condition
  - dashed outline: the condition, the new whole. counts outside it grey
  - no condition, such as $A \cup B$: divides by all 100 students, so the frame of $S$ is dashed
  - same marks as the Venn regions post (link)
- buttons: "and" for $\cap$, "or" for $\cup$, "not A" for the complement $A'$, a bar for "given". `A | not B and not C` is $P(A \mid B' \cap C')$. brackets group: `A and (B or C)` is $A \cap (B \cup C)$
- "or": one or the other or both
- table: a role for each region. "top", "condition only", "left out". rows in the condition have a dashed left edge, top rows are tinted as well
- line under the table: adds up the top, then the bottom. the bottom is the top and the condition-only rows together. first case: $20 + 14 + 12 + 7 = 53$
- shares: three decimals with a condition, two without

## How the working goes
- only the seven base probabilities are used, no region counts
- with a condition, four steps, for $P(Y) > 0$:
  1. write the definition (link: conditional probability)

$$
P(X \mid Y) = \frac{P(X \cap Y)}{P(Y)}
$$

  2. work out the top
  3. work out the bottom
  4. divide
- $X$ the event, $Y$ the condition: stand for any of the events here, such as "no sport" and "not A"
- with no condition: the rule, then the numbers put in. a base probability: read off
- each step names its rule or says how it counts. the rules (link: three definitions, for the first, second and De Morgan):
  - complement rule: $P(A') = 1 - P(A)$
  - addition rule: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, overlap taken away once since it was counted twice
  - De Morgan's law: $A' \cap B' = (A \cup B)'$, and $A' \cup B' = (A \cap B)'$. "neither" is not (A or B). "not both" is not (A and B)
  - distributive law: $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ (link: Venn regions). too long for one line of text: own `$$` box
  - **difference rule**, a name first used here: the part inside one event taken away from another. $P(A \cap B') = P(A) - P(A \cap B)$. all of $A$ less the part inside $B$. true for any two events
- addition rule for three events, first met here, needed by the cases with "no sport" and "at least one". true for any three events:

$$
\begin{aligned}
&P(A \cup B \cup C) \\
&= P(A) + P(B) + P(C) \\
&\quad - P(A \cap B) - P(A \cap C) \\
&\quad - P(B \cap C) \\
&\quad + P(A \cap B \cap C)
\end{aligned}
$$

  - why: count how often each region enters. region in exactly one circle: once. in exactly two: added twice, taken away once, so once. centre: added 3 times, taken away 3 times, so missing, added back once
  - here: $0.47 + 0.41 + 0.38 = 1.26$. less $0.20 + 0.19 + 0.17 = 0.56$, leaves 0.70. plus 0.10, 0.80. at least one sport
- first case worked from it:

$$
\begin{aligned}
P(\text{no sport}) &= 1 - 0.80 = 0.20 \\
P(A') &= 1 - 0.47 = 0.53 \\
P(\text{no sport} \mid A') &= \frac{0.20}{0.53} \\
&\approx 0.377
\end{aligned}
$$

  - top is no sport alone: every student with no sport plays no cricket, so the event lies inside the condition and "both" is the event itself
- last line of the working: the counts from the table divided, $20 / 53$. the two answers agree in all 49 cases. reason: each probability is a count over the same 100, and the 100s cancel in the division

## A route through the groups
- first time: the groups in the order shown. early results come back as tops and bottoms
- $P(B \cup C) = 0.62$, from Unions: the bottom of $A \mid B \cup C$. $1 - 0.62 = 0.38$: the bottom of $A \mid B' \cap C'$
- Counting: "exactly one" 0.44, "exactly two" 0.26, "at least two" 0.36, written in base probabilities. "exactly one" comes back in the No sport group as an event inside a condition. "at least two" comes back there through the complement: "at most one" is $1 - 0.36 = 0.64$
  - "at least two": the three pairs added, 0.56, count the centre 3 times. taken away twice, once is left: $0.56 - 2 \times 0.10 = 0.36$
- No sport group: 9 cases, 7 with a condition. in 5 of the 7 the event lies inside the condition, so the top is the event itself, as in the subset example of the Venn regions post (link). the five: `no sport | not A`, `no sport | not A and not B`, `no sport | at most one`, `A | at least one`, `exactly one | at least one`

## Cases to compare: tap two in turn, see what one change does
- a list, not a table: the bar in a case name breaks a table
- $A \mid B$, then $A \mid B \cap C$. second condition added: whole from 41 to 17, top from 20 to 10. share up, 0.488 to 0.588
- a second condition can never enlarge the whole, but the share can go either way: $A \mid B \cap C'$ is $10 / 24 \approx 0.417$, down from 0.488
- $A \mid B \cap C$, then $A \mid B \cup C$. "and" makes the whole smaller, "or" larger: 17 against 62. shares $10 / 17 \approx 0.588$, $29 / 62 \approx 0.468$
- $A \cap B \mid C$, then $A \mid B \cap C$. same centre of 10 on top, different wholes: over 38, about 0.263. over 17, about 0.588. what stands before the bar and what stands after it matters
- $A \mid B$, then $B \mid A$. same top, 20. over 41, about 0.488. over 47, about 0.426
- $A \mid B$, then $A \mid B'$. $20 / 41 \approx 0.488$, $27 / 59 \approx 0.458$, against $P(A) = 0.47$. football changes the chance of cricket, so $A$ and $B$ are dependent (link: independent events). for independent events all three would be equal (needs $P(B)$ above 0 and below 1, so both conditions are possible)
- $A \cap B' \cap C'$, then $A$. "only cricket": one region, 18. "cricket": four regions, 47

## Symbols
- $A \cap B$, "A and B": in both
- $A \cup B$, "A or B": in at least one
- $A'$, "A dash" or "not A": the complement, everything outside $A$. same as $A^c$
- $P(X \mid Y)$, "probability of X given Y": chance of $X$ once $Y$ is known to have happened
- $S$, "the sample space": all 100 students, the frame

## To remember
- top: the regions in both the event and the condition. bottom: all the regions in the condition
- definition, top, bottom, divide
- event inside the condition: the top is the event itself
- difference rule: $P(A \cap B') = P(A) - P(A \cap B)$
- three events: add the singles, take away the pairs, add back the centre
- counts and formula must agree. when they do not, one of them has a slip

## Test yourself
1. predict: is "exactly one | at least one" above or below $P(\text{exactly one}) = 0.44$, and why? then tap it -> above. $44 / 80 = 0.55$. the condition removes only the 20 students with no sport, none of whom plays exactly one sport. same 44, smaller whole
2. work out $P(C \mid A' \cap B')$ from the base probabilities, check with the counts. why does it differ from the explorer's $P(A' \cap B' \mid C)$? (the first is not one of the 49 cases) -> top, only tennis: $0.38 - 0.19 - 0.17 + 0.10 = 0.12$. bottom: $1 - P(A \cup B) = 1 - 0.68 = 0.32$, the regions 20 and 12. $0.12 / 0.32 = 0.375$. the explorer's case: same top, over the 38 tennis players, $12 / 38 \approx 0.316$
3. find the error: $P(A \cap B' \cap C')$ worked out as $0.47 - 0.20 - 0.19 = 0.08$ -> the 10 who play all three are inside both overlaps, so taken away twice. add $P(A \cap B \cap C) = 0.10$ back once: 0.18, the 18 who play only cricket
4. from memory, sketch the circles for $P(C' \mid A')$: which regions filled, where the dashed outline runs. then the share. then tap `not C | not A` to check -> outline round circle A and the frame. filled: no sport 20 and only football 14. top: $1 - P(A \cup C) = 1 - 0.66 = 0.34$. bottom: $1 - 0.47 = 0.53$. $0.34 / 0.53 \approx 0.642$
5. from the base probabilities, $P(C \mid A \cup B)$. then tap `C | A or B` -> top, distributive law then addition rule: $0.19 + 0.17 - 0.10 = 0.26$. bottom: $0.47 + 0.41 - 0.20 = 0.68$. $0.26 / 0.68 \approx 0.382$. counts 26 over 68
6. no calculation: which is larger, `no sport | not A` or `no sport | not A and not B`? then tap both -> the second. same 20 on top, the event inside both conditions. the second condition also removes the football players left, so a smaller whole: $20 / 53 \approx 0.377$, $20 / 32 = 0.625$
