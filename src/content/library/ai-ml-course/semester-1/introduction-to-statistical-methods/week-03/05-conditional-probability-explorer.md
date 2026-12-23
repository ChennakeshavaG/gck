---
title: "Conditional probability explorer: three events, 49 cases"
date: 2026-11-14
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "49 cases on 100 students who play cricket, football and tennis, each drawn on three circles, counted region by region and worked out from seven base probabilities, so the formula and the counts check each other."
---

The explorer on this page holds 49 probability problems, 24 of them conditional, on the same set of 100 students. Each one draws the answer on three circles, works it out from seven numbers, and checks it against the counts. The method itself is taught in [Conditional probability with Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/#three-events-100-students-and-three-sports), which works three cases on these students in full. This page is for practising it.

The cases sit in nine groups: Base (7), Unions (4), Complements (3), Mixed (6), Counting (3), No sport (9), Given one (6), With complements (6) and Given two (5). Tap a group's name to open it; one group is open at a time, and No sport is open at the start. Then tap a case, and the drawing, the table and the working all change to it. Start by tapping through a few cases. The explanations below will make more sense once you have seen the drawing change.

## The explorer

```figure
explorer
The first case, no sport given no cricket. The 20 students with no sport are filled. A dashed outline runs around circle A and the frame of S, marking the condition, everything outside A.
```

## The 100 students

One student is picked at random, each equally likely. $A$ plays cricket, $B$ plays football, $C$ plays tennis. These letters stay the same throughout.

Three circles cut the [sample space](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $S$ into eight regions: only cricket 18, only football 14, only tennis 12, cricket and football only 10, cricket and tennis only 9, football and tennis only 7, all three 10, no sport 20. The total is 100.

A pair such as $A \cap B$ (20 students) includes the 10 who play all three sports. The seven **base probabilities** are the numbers such a problem gives. Everything else is worked out from them.

| Event | Probability |
| --- | --- |
| $A$ | 0.47 |
| $B$ | 0.41 |
| $C$ | 0.38 |
| $A \cap B$ | 0.20 |
| $A \cap C$ | 0.19 |
| $B \cap C$ | 0.17 |
| $A \cap B \cap C$ | 0.10 |

## How to read the drawing

The explorer opens on `no sport | not A`: no sport, given no cricket. That means $P(\text{no sport} \mid A')$, the probability of no sport once we know the student plays no cricket.

[Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) treats the condition as the new whole. Only the students who satisfy it are still in play, and the question is what fraction of them also satisfy the event.

**The condition** is "no cricket", which is everything outside circle $A$. Those regions are no sport (20), only football (14), only tennis (12), and football and tennis only (7), totalling 53. This is the bottom of the fraction.

**The event** is "no sport". Of the 53 students in the condition, 20 have no sport. This is the top of the fraction.

The four regions inside circle $A$ (18, 10, 9, 10, totalling 47) are left out entirely.

The drawing marks these roles:

- **Filled, count in bold**: the top of the fraction, the students in both the event and the condition.
- **Dashed outline**: the condition, the new whole. Counts outside it appear grey.
- When there is no condition (such as the case $A \cup B$), the fraction divides by all 100 students, so the frame of $S$ is dashed.

These are the same marks used in the [Venn regions post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/).

**The buttons** use short names. "and" stands for [intersection](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $\cap$, "or" for [union](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $\cup$, and "not A" for the [complement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) $A'$. A bar means "given". So `A | not B and not C` is $P(A \mid B' \cap C')$. Brackets group as you would expect: `A and (B or C)` is $A \cap (B \cup C)$. Remember that "or" always means one or the other or both.

**The table** below the drawing gives every region a role: "top", "condition only", or "left out". Rows in the condition have a dashed left edge; top rows are tinted as well.

**The line under the table** adds up the top, then the bottom. The bottom is the top and the condition-only rows together. For the first case: $20 + 14 + 12 + 7 = 53$.

Shares are shown to three decimal places when there is a condition, two without.

## How the working goes

Only the seven base probabilities are used, never the region counts. The counts come in at the end, as a check.

**Without a condition**, the working names the rule and puts in the numbers. A base probability is simply read off.

**With a condition**, there are four steps, provided $P(Y) > 0$:

1. Write the [definition of conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/). $X$ is the event, $Y$ is the condition:

$$
P(X \mid Y) = \frac{P(X \cap Y)}{P(Y)}
$$

2. Work out the top, $P(X \cap Y)$.
3. Work out the bottom, $P(Y)$.
4. Divide.

Each step names the rule it uses, or says how it counts. The rules that come up are listed here, and each one is worth knowing well.

**[Complement rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/):** $P(A') = 1 - P(A)$.

**[Addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/):**

$$
\begin{aligned}
&P(A \cup B) \\
&= P(A) + P(B) \\
&\quad - P(A \cap B)
\end{aligned}
$$

The overlap is taken away once because it was counted twice.

**[De Morgan's laws](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/):** $A' \cap B' = (A \cup B)'$ and $A' \cup B' = (A \cap B)'$. "Neither" is not (A or B). "Not both" is not (A and B).

**[Distributive law](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/):**

$$
\begin{aligned}
&A \cap (B \cup C) \\
&= (A \cap B) \cup (A \cap C)
\end{aligned}
$$

**Difference rule** (a name first used here): the part inside one event taken away from another.

$$
P(A \cap B') = P(A) - P(A \cap B)
$$

This gives all of $A$ less the part inside $B$. It is true for any two events.

### Addition rule for three events

This rule appears here for the first time. It is true for any three events:

$$
\begin{aligned}
&P(A \cup B \cup C) \\
&= P(A) + P(B) + P(C) \\
&\quad - P(A \cap B) - P(A \cap C) \\
&\quad - P(B \cap C) \\
&\quad + P(A \cap B \cap C)
\end{aligned}
$$

The reason is a matter of counting how often each region enters. A region inside exactly one circle is added once and never taken away, so it counts once. A region inside exactly two circles is added twice and taken away once (by the pair that covers it), so it counts once. The centre, inside all three circles, is added 3 times and taken away 3 times (once for each pair), so it goes missing. Adding it back once fixes that.

With our numbers: $0.47 + 0.41 + 0.38 = 1.26$. Take away the three pairs: $0.20 + 0.19 + 0.17 = 0.56$, which leaves 0.70. Add back 0.10, giving 0.80. So 80 of the 100 students play at least one sport.

### The first case, worked

The opening case, `no sport | not A`, goes through all four steps:

$$
\begin{aligned}
&P(\text{no sport}) \\
&= 1 - 0.80 = 0.20 \\
&P(A') = 1 - 0.47 = 0.53 \\
&P(\text{no sport} \mid A') \\
&= \frac{0.20}{0.53} \approx 0.377
\end{aligned}
$$

For the top, every student with no sport plays no cricket, so the event (no sport) lies entirely inside the condition (not $A$). That means the intersection of the two is just the event itself, as in the [subset example](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/#example-2-one-event-inside-another) from the Venn regions post.

The last line of the explorer's working divides the counts from the table: $20 / 53$. The two answers agree. They agree in all 49 cases, and the reason is straightforward: each probability is a count over the same 100 students, and the 100s cancel in the division.

## A route through the groups

If this is your first time, work through the groups in the order shown. Results from early groups come back as the tops and bottoms of later ones.

**Unions.** $P(B \cup C) = 0.62$. This number is the bottom of `A | B or C` in the Given two group. Its complement, $1 - 0.62 = 0.38$, is the bottom of `A | not B and not C` in With complements.

**Counting.** "Exactly one" is 0.44, "exactly two" is 0.26, "at least two" is 0.36, all written in base probabilities. For "at least two": add the three pairs, $0.20 + 0.19 + 0.17 = 0.56$, which counts the centre 3 times. Take it away twice so one copy remains:

$$
0.56 - 2 \times 0.10 = 0.36
$$

"Exactly one" comes back in the No sport group as an event inside a condition. "At least two" comes back there through the complement: "at most one" is $1 - 0.36 = 0.64$.

**No sport.** Nine cases, seven with a condition. In five of those seven the event lies inside the condition, so the top is the event itself. The five are `no sport | not A`, `no sport | not A and not B`, `no sport | at most one`, `A | at least one`, and `exactly one | at least one`. Each one works the same way as the [subset example](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/#example-2-one-event-inside-another).

## Cases to compare

Tap two cases in turn and see what one change does.

- **`A | B`, then `A | B and C`.** A second condition is added. The whole shrinks from 41 to 17, the top from 20 to 10. The share goes up, from $20/41 \approx 0.488$ to $10/17 \approx 0.588$. A second condition joined by "and" can never enlarge the whole, but the share can go either way: `A | B and not C` gives $10/24 \approx 0.417$, down from 0.488.

- **`A | B and C`, then `A | B or C`.** "And" makes the whole smaller, "or" makes it larger: 17 against 62. The shares are $10/17 \approx 0.588$ and $29/62 \approx 0.468$.

- **`A and B | C`, then `A | B and C`.** Both have the same centre of 10 on top, but different wholes: over 38 gives about 0.263, over 17 gives about 0.588. What stands before the bar and what stands after it matters.

- **`A | B`, then `B | A`.** Same top of 20, different wholes. Over 41 gives about 0.488, over 47 gives about 0.426.

- **`A | B`, then `A | not B`.** The shares are $20/41 \approx 0.488$ and $27/59 \approx 0.458$, while $P(A) = 0.47$ sits between them. Knowing whether the student plays football changes the probability of cricket, so $A$ and $B$ are [dependent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/). For independent events, all three numbers would be equal (this needs $P(B)$ above 0 and below 1, so that both conditions are possible).

- **`A and not B and not C`, then `A`.** "Only cricket" is one region, 18 students. "Cricket" is four regions, 47 students.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $A \cap B$ | "A and B": in both |
| $A \cup B$ | "A or B": in at least one |
| $A'$ | "A dash" or "not A": the complement, everything outside $A$ (same as $A^c$) |
| $P(X \mid Y)$ | "probability of X given Y": the chance of $X$ once $Y$ is known to have happened |
| $S$ | "the sample space": all 100 students, the frame |

## What to remember

- The top of the fraction holds the regions in both the event and the condition. The bottom holds all the regions in the condition.
- Definition, top, bottom, divide.
- When the event lies inside the condition, the top is the event itself.
- Difference rule: $P(A \cap B') = P(A) - P(A \cap B)$.
- Three events: add the singles, take away the pairs, add back the centre.
- Counts and formula must agree. When they do not, one of them has a slip.

## Test yourself

1. Predict before tapping: is `exactly one | at least one` above or below $P(\text{exactly one}) = 0.44$, and why? Then tap it.

2. Work out $P(C \mid A' \cap B')$ from the base probabilities, then check with the counts. This case is not one of the 49. Why does it differ from the explorer's $P(A' \cap B' \mid C)$?

3. Find the error: $P(A \cap B' \cap C')$ worked out as $0.47 - 0.20 - 0.19 = 0.08$.

4. From memory, sketch the circles for $P(C' \mid A')$: which regions are filled, where the dashed outline runs. Then work out the share. Then tap `not C | not A` to check.

5. From the base probabilities, find $P(C \mid A \cup B)$. Then tap `C | A or B`.

6. No calculation needed: which is larger, `no sport | not A` or `no sport | not A and not B`? Then tap both.

> **Answers.**
>
> 1. Above. The condition removes only the 20 students with no sport, none of whom plays exactly one sport. The same 44 students are on top, but the whole is smaller: $44/80 = 0.55$.
>
> 2. The top is "only tennis": $0.38 - 0.19 - 0.17 = 0.02$, plus 0.10 for the centre, which was taken away twice, gives 0.12. The bottom is $1 - P(A \cup B)$, which is $1 - 0.68 = 0.32$, the regions with 20 and 12. So $0.12/0.32 = 0.375$. The explorer's case has the same top of 12 but divides by the 38 tennis players instead: $12/38 \approx 0.316$. The two differ because what stands before the bar and what stands after it are swapped.
>
> 3. The 10 students who play all three sports are inside both overlaps ($A \cap B$ and $A \cap C$), so they were taken away twice. Add $P(A \cap B \cap C) = 0.10$ back once: $0.08 + 0.10 = 0.18$, the 18 who play only cricket.
>
> 4. The dashed outline runs around circle $A$ and the frame, marking the condition "not $A$". The filled regions are no sport (20) and only football (14). For the top, $P(A \cup C)$ is $0.47 + 0.38 - 0.19 = 0.66$, so the top is $1 - 0.66 = 0.34$. The bottom is $1 - 0.47 = 0.53$. The share is $0.34/0.53 \approx 0.642$.
>
> 5. The top uses the [distributive law](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/) and then the addition rule: $0.19 + 0.17 - 0.10 = 0.26$. The bottom uses the [addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/): $0.47 + 0.41 - 0.20 = 0.68$. The share is $0.26/0.68 \approx 0.382$. The counts give 26 over 68.
>
> 6. The second is larger. Both have the same 20 on top, because no sport lies inside both conditions. But the second condition also removes the football players that the first left in, giving a smaller whole: $20/53 \approx 0.377$ against $20/32 = 0.625$.

## Figures

```html figure=explorer
<div class="explorer" id="explorer">
<style>#fig-explorer { overflow-x: clip; } @media (max-width: 480px) and (min-height: 560px) { .explorer-view { position: sticky; top: 0; z-index: 1; background: var(--bg); padding-bottom: 8px; border-bottom: 1px solid var(--line); } } @media (max-width: 480px) { .explorer-out { min-height: 4.8em; } } .explorer-reg { fill: none; } .explorer-reg.explorer-top { fill: var(--accent); fill-opacity: 0.2; } .explorer-arc { fill: none; stroke: var(--fg); stroke-width: 1.5; } .explorer-frame { fill: none; stroke: var(--muted); } .explorer-arc.explorer-cond, .explorer-frame.explorer-cond { stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .explorer-on { font-weight: var(--bold-weight); } .explorer-out { margin: 10px 0 0; } .explorer-head { margin: 18px 0 6px; color: var(--muted); } .explorer-grp { border-top: 1px solid var(--line); } .explorer-grp:last-child { border-bottom: 1px solid var(--line); } .explorer-grp > summary { display: flex; align-items: center; min-height: 44px; cursor: pointer; list-style: none; } .explorer-gn { color: var(--accent); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.18em; } .explorer-grp > summary::-webkit-details-marker { display: none; } .explorer-grp > summary:focus-visible, .explorer-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; } .explorer-grp[open] .explorer-gn { text-decoration: none; color: var(--fg); } .explorer-n { color: var(--muted); margin-left: 0.5em; } .explorer-btns { display: flex; flex-wrap: wrap; gap: 8px; padding: 2px 0 12px; } .explorer-btn { flex: 1 1 auto; min-width: 44px; min-height: 44px; padding: 6px 10px; font: inherit; line-height: 1.3; color: var(--fg); background: var(--surface); border: 1px solid var(--muted); border-radius: 6px; cursor: pointer; touch-action: manipulation; } .explorer-btn[aria-pressed="true"] { color: var(--bg); background: var(--fg); border-color: var(--fg); } .explorer-table { width: 100%; margin: 0; } .explorer-table th, .explorer-table td { padding: 6px 8px; } .explorer-table td:nth-child(2) { text-align: right; } .explorer-r1 td:first-child, .explorer-r2 td:first-child { border-left: 2px dashed var(--accent); } .explorer-r2 td { background: color-mix(in srgb, var(--accent) 20%, transparent); } .explorer-r2 td:last-child { font-weight: var(--bold-weight); } .explorer-r0 td { color: var(--muted); } .explorer-sum, .explorer-check { margin: 8px 0 0; } .explorer-steps { list-style: none; margin: 0; padding: 0; } .explorer-steps li { padding: 8px 0; border-top: 1px solid var(--line); } .explorer-steps li:first-child { border-top: 0; padding-top: 0; } .explorer-rule { display: block; color: var(--muted); } .explorer-ml { display: block; padding-left: 1em; } .explorer-tm { white-space: nowrap; }</style>
<div class="explorer-stage">
<div class="explorer-view" id="explorer-view">
<svg viewBox="0 0 300 284" role="img" aria-label="100 students as three overlapping circles in S: A plays cricket, B football, C tennis. The eight regions hold: no sport 20, only cricket 18, only football 14, only tennis 12, cricket and football only 10, cricket and tennis only 9, football and tennis only 7, all three 10. The regions on top of the chosen fraction are filled, and the condition has a dashed outline. Below, the seven base probabilities: P(A) 0.47, P(B) 0.41, P(C) 0.38, P(A and B) 0.20, P(A and C) 0.19, P(B and C) 0.17, P(A and B and C) 0.10.">
  <path class="explorer-reg explorer-top" data-reg="0" fill-rule="evenodd" d="M8 4 H292 V204 H8 Z M94.05 127.64 A56 56 0 1 1 150 30.73 A56 56 0 1 1 205.95 127.64 A56 56 0 1 1 94.05 127.64 Z"/>
  <path class="explorer-reg" data-reg="1" d="M94.05 127.64 A56 56 0 1 1 150 30.73 A56 56 0 0 0 124.05 80.36 A56 56 0 0 0 94.05 127.64 Z"/>
  <path class="explorer-reg" data-reg="2" d="M150 30.73 A56 56 0 0 1 175.95 80.36 A56 56 0 0 1 205.95 127.64 A56 56 0 1 0 150 30.73 Z"/>
  <path class="explorer-reg" data-reg="3" d="M150 30.73 A56 56 0 0 1 175.95 80.36 A56 56 0 0 0 124.05 80.36 A56 56 0 0 1 150 30.73 Z"/>
  <path class="explorer-reg" data-reg="4" d="M150 125.31 A56 56 0 0 1 94.05 127.64 A56 56 0 1 0 205.95 127.64 A56 56 0 0 1 150 125.31 Z"/>
  <path class="explorer-reg" data-reg="5" d="M150 125.31 A56 56 0 0 1 94.05 127.64 A56 56 0 0 1 124.05 80.36 A56 56 0 0 0 150 125.31 Z"/>
  <path class="explorer-reg" data-reg="6" d="M175.95 80.36 A56 56 0 0 1 150 125.31 A56 56 0 0 0 205.95 127.64 A56 56 0 0 0 175.95 80.36 Z"/>
  <path class="explorer-reg" data-reg="7" d="M175.95 80.36 A56 56 0 0 1 150 125.31 A56 56 0 0 1 124.05 80.36 A56 56 0 0 1 175.95 80.36 Z"/>
  <rect class="explorer-frame explorer-cond" id="explorer-frame" x="8" y="4" width="284" height="200" rx="4"/>
  <path class="explorer-arc explorer-cond" data-in="7" data-out="6" d="M175.95 80.36 A56 56 0 0 1 150 125.31"/>
  <path class="explorer-arc explorer-cond" data-in="5" data-out="4" d="M150 125.31 A56 56 0 0 1 94.05 127.64"/>
  <path class="explorer-arc explorer-cond" data-in="1" data-out="0" d="M94.05 127.64 A56 56 0 1 1 150 30.73"/>
  <path class="explorer-arc explorer-cond" data-in="3" data-out="2" d="M150 30.73 A56 56 0 0 1 175.95 80.36"/>
  <path class="explorer-arc" data-in="6" data-out="4" d="M205.95 127.64 A56 56 0 0 1 150 125.31"/>
  <path class="explorer-arc" data-in="7" data-out="5" d="M150 125.31 A56 56 0 0 1 124.05 80.36"/>
  <path class="explorer-arc" data-in="3" data-out="1" d="M124.05 80.36 A56 56 0 0 1 150 30.73"/>
  <path class="explorer-arc" data-in="2" data-out="0" d="M150 30.73 A56 56 0 1 1 205.95 127.64"/>
  <path class="explorer-arc" data-in="5" data-out="1" d="M94.05 127.64 A56 56 0 0 1 124.05 80.36"/>
  <path class="explorer-arc" data-in="7" data-out="3" d="M124.05 80.36 A56 56 0 0 1 175.95 80.36"/>
  <path class="explorer-arc" data-in="6" data-out="2" d="M175.95 80.36 A56 56 0 0 1 205.95 127.64"/>
  <path class="explorer-arc" data-in="4" data-out="0" d="M205.95 127.64 A56 56 0 1 1 94.05 127.64"/>
  <text class="fig-note" data-num="1" x="96.5" y="68" text-anchor="middle">18</text>
  <text class="fig-text" data-num="2" x="203.5" y="68" text-anchor="middle">14</text>
  <text class="fig-text" data-num="4" x="150" y="161" text-anchor="middle">12</text>
  <text class="fig-note" data-num="3" x="150" y="59.5" text-anchor="middle">10</text>
  <text class="fig-note" data-num="5" x="115.5" y="119" text-anchor="middle">9</text>
  <text class="fig-text" data-num="6" x="184.5" y="119" text-anchor="middle">7</text>
  <text class="fig-note" data-num="7" x="150" y="99.5" text-anchor="middle">10</text>
  <text class="fig-text" data-lab="1" x="16" y="20">A cricket</text>
  <text class="fig-text" data-lab="1" x="284" y="20" text-anchor="end">B football</text>
  <text class="fig-text" data-lab="1" x="88" y="173.98" text-anchor="end">C tennis</text>
  <text class="fig-text" data-lab="1" x="16" y="198">S</text>
  <text class="fig-text" data-lab="1" x="284" y="182" text-anchor="end">no sport</text>
  <text class="fig-text explorer-on" data-num="0" x="284" y="198" text-anchor="end">20</text>
  <text class="fig-note" x="8" y="226">P(A) = 0.47</text>
  <text class="fig-note" x="160" y="226">P(A and B) = 0.20</text>
  <text class="fig-note" x="8" y="242">P(B) = 0.41</text>
  <text class="fig-note" x="160" y="242">P(A and C) = 0.19</text>
  <text class="fig-note" x="8" y="258">P(C) = 0.38</text>
  <text class="fig-note" x="160" y="258">P(B and C) = 0.17</text>
  <text class="fig-note" x="8" y="274">P(A and B and C) = 0.10</text>
</svg>
<p class="explorer-out" id="explorer-out" aria-live="polite">P(no sport | not A): no sport, given no cricket. 20 / 53 = 0.377</p>
</div>
<div id="explorer-pick" hidden>
<p class="explorer-head">Pick a case</p>
<details class="explorer-grp" name="explorer-groups"><summary><span class="explorer-gn">Base</span><span class="explorer-n">7 cases</span></summary><div class="explorer-btns">
<button type="button" class="explorer-btn" data-case="0" aria-pressed="false">A</button>
<button type="button" class="explorer-btn" data-case="1" aria-pressed="false">B</button>
<button type="button" class="explorer-btn" data-case="2" aria-pressed="false">C</button>
<button type="button" class="explorer-btn" data-case="3" aria-pressed="false">A and B</button>
<button type="button" class="explorer-btn" data-case="4" aria-pressed="false">A and C</button>
<button type="button" class="explorer-btn" data-case="5" aria-pressed="false">B and C</button>
<button type="button" class="explorer-btn" data-case="6" aria-pressed="false">A and B and C</button>
</div></details>
<details class="explorer-grp" name="explorer-groups"><summary><span class="explorer-gn">Unions</span><span class="explorer-n">4 cases</span></summary><div class="explorer-btns">
<button type="button" class="explorer-btn" data-case="7" aria-pressed="false">A or B</button>
<button type="button" class="explorer-btn" data-case="8" aria-pressed="false">A or C</button>
<button type="button" class="explorer-btn" data-case="9" aria-pressed="false">B or C</button>
<button type="button" class="explorer-btn" data-case="10" aria-pressed="false">A or B or C</button>
</div></details>
<details class="explorer-grp" name="explorer-groups"><summary><span class="explorer-gn">Complements</span><span class="explorer-n">3 cases</span></summary><div class="explorer-btns">
<button type="button" class="explorer-btn" data-case="11" aria-pressed="false">not A</button>
<button type="button" class="explorer-btn" data-case="12" aria-pressed="false">not A and not B</button>
<button type="button" class="explorer-btn" data-case="13" aria-pressed="false">not A or not B</button>
</div></details>
<details class="explorer-grp" name="explorer-groups"><summary><span class="explorer-gn">Mixed</span><span class="explorer-n">6 cases</span></summary><div class="explorer-btns">
<button type="button" class="explorer-btn" data-case="14" aria-pressed="false">A and not B</button>
<button type="button" class="explorer-btn" data-case="15" aria-pressed="false">A and B and not C</button>
<button type="button" class="explorer-btn" data-case="16" aria-pressed="false">A and not B and not C</button>
<button type="button" class="explorer-btn" data-case="17" aria-pressed="false">A and (B or C)</button>
<button type="button" class="explorer-btn" data-case="18" aria-pressed="false">A or (B and C)</button>
<button type="button" class="explorer-btn" data-case="19" aria-pressed="false">(A or B) and not C</button>
</div></details>
<details class="explorer-grp" name="explorer-groups"><summary><span class="explorer-gn">Counting</span><span class="explorer-n">3 cases</span></summary><div class="explorer-btns">
<button type="button" class="explorer-btn" data-case="20" aria-pressed="false">exactly one</button>
<button type="button" class="explorer-btn" data-case="21" aria-pressed="false">exactly two</button>
<button type="button" class="explorer-btn" data-case="22" aria-pressed="false">at least two</button>
</div></details>
<details class="explorer-grp" name="explorer-groups" open><summary><span class="explorer-gn">No sport</span><span class="explorer-n">9 cases</span></summary><div class="explorer-btns">
<button type="button" class="explorer-btn" data-case="23" aria-pressed="false">no sport</button>
<button type="button" class="explorer-btn" data-case="24" aria-pressed="false">at most one</button>
<button type="button" class="explorer-btn" data-case="25" aria-pressed="true">no sport | not A</button>
<button type="button" class="explorer-btn" data-case="26" aria-pressed="false">no sport | not A and not B</button>
<button type="button" class="explorer-btn" data-case="27" aria-pressed="false">no sport | at most one</button>
<button type="button" class="explorer-btn" data-case="28" aria-pressed="false">not C | not A</button>
<button type="button" class="explorer-btn" data-case="29" aria-pressed="false">not A and not B | C</button>
<button type="button" class="explorer-btn" data-case="30" aria-pressed="false">A | at least one</button>
<button type="button" class="explorer-btn" data-case="31" aria-pressed="false">exactly one | at least one</button>
</div></details>
<details class="explorer-grp" name="explorer-groups"><summary><span class="explorer-gn">Given one</span><span class="explorer-n">6 cases</span></summary><div class="explorer-btns">
<button type="button" class="explorer-btn" data-case="32" aria-pressed="false">A | B</button>
<button type="button" class="explorer-btn" data-case="33" aria-pressed="false">B | A</button>
<button type="button" class="explorer-btn" data-case="34" aria-pressed="false">A | C</button>
<button type="button" class="explorer-btn" data-case="35" aria-pressed="false">C | A</button>
<button type="button" class="explorer-btn" data-case="36" aria-pressed="false">B | C</button>
<button type="button" class="explorer-btn" data-case="37" aria-pressed="false">C | B</button>
</div></details>
<details class="explorer-grp" name="explorer-groups"><summary><span class="explorer-gn">With complements</span><span class="explorer-n">6 cases</span></summary><div class="explorer-btns">
<button type="button" class="explorer-btn" data-case="38" aria-pressed="false">not A | B</button>
<button type="button" class="explorer-btn" data-case="39" aria-pressed="false">A | not B</button>
<button type="button" class="explorer-btn" data-case="40" aria-pressed="false">not A | not B</button>
<button type="button" class="explorer-btn" data-case="41" aria-pressed="false">A | B and not C</button>
<button type="button" class="explorer-btn" data-case="42" aria-pressed="false">A and not B | C</button>
<button type="button" class="explorer-btn" data-case="43" aria-pressed="false">A | not B and not C</button>
</div></details>
<details class="explorer-grp" name="explorer-groups"><summary><span class="explorer-gn">Given two</span><span class="explorer-n">5 cases</span></summary><div class="explorer-btns">
<button type="button" class="explorer-btn" data-case="44" aria-pressed="false">A | B and C</button>
<button type="button" class="explorer-btn" data-case="45" aria-pressed="false">A | B or C</button>
<button type="button" class="explorer-btn" data-case="46" aria-pressed="false">A and B | C</button>
<button type="button" class="explorer-btn" data-case="47" aria-pressed="false">A or B | C</button>
<button type="button" class="explorer-btn" data-case="48" aria-pressed="false">C | A or B</button>
</div></details>
</div>
</div>
<p class="explorer-head">The eight regions</p>
<table class="explorer-table"><thead><tr><th>Region</th><th>Count</th><th>Role</th></tr></thead><tbody>
<tr class="explorer-r2" data-row="0"><td>no sport</td><td>20</td><td>top</td></tr>
<tr class="explorer-r0" data-row="1"><td>only A</td><td>18</td><td>left out</td></tr>
<tr class="explorer-r1" data-row="2"><td>only B</td><td>14</td><td>condition only</td></tr>
<tr class="explorer-r1" data-row="4"><td>only C</td><td>12</td><td>condition only</td></tr>
<tr class="explorer-r0" data-row="3"><td>A and B only</td><td>10</td><td>left out</td></tr>
<tr class="explorer-r0" data-row="5"><td>A and C only</td><td>9</td><td>left out</td></tr>
<tr class="explorer-r1" data-row="6"><td>B and C only</td><td>7</td><td>condition only</td></tr>
<tr class="explorer-r0" data-row="7"><td>all three</td><td>10</td><td>left out</td></tr>
</tbody></table>
<p class="explorer-sum" id="explorer-sum">Top: 20. Bottom: top and condition only, 20 + 14 + 12 + 7 = 53. So 20 / 53 = 0.377.</p>
<p class="explorer-head">Worked from the seven base probabilities</p>
<ol class="explorer-steps" id="explorer-steps"><li><span class="explorer-rule">1. Definition of conditional probability.</span><span class="explorer-ml"><span class="explorer-tm">P(no sport | not A) =</span> <span class="explorer-tm">P(no sport and not A)</span> <span class="explorer-tm">/ P(not A)</span></span></li><li><span class="explorer-rule">2. The top: No sport lies inside not A, so the two together are no sport. De Morgan's law: not A and not B and not C is not (A or B or C). So the complement rule gives 1 - P(A or B or C), and the addition rule for three events gives P(A or B or C).</span><span class="explorer-ml"><span class="explorer-tm">no sport and not A =</span> <span class="explorer-tm">no sport</span></span><span class="explorer-ml"><span class="explorer-tm">P(no sport) =</span> <span class="explorer-tm">1</span> <span class="explorer-tm">- P(A)</span> <span class="explorer-tm">- P(B)</span> <span class="explorer-tm">- P(C)</span> <span class="explorer-tm">+ P(A and B)</span> <span class="explorer-tm">+ P(A and C)</span> <span class="explorer-tm">+ P(B and C)</span> <span class="explorer-tm">- P(A and B and C)</span></span><span class="explorer-ml"><span class="explorer-tm">=</span> <span class="explorer-tm">1</span> <span class="explorer-tm">- 0.47</span> <span class="explorer-tm">- 0.41</span> <span class="explorer-tm">- 0.38</span> <span class="explorer-tm">+ 0.20</span> <span class="explorer-tm">+ 0.19</span> <span class="explorer-tm">+ 0.17</span> <span class="explorer-tm">- 0.10</span> <span class="explorer-tm">= 0.20</span></span></li><li><span class="explorer-rule">3. The bottom: Complement rule: 1 less the event.</span><span class="explorer-ml"><span class="explorer-tm">P(not A) =</span> <span class="explorer-tm">1</span> <span class="explorer-tm">- P(A)</span></span><span class="explorer-ml"><span class="explorer-tm">=</span> <span class="explorer-tm">1</span> <span class="explorer-tm">- 0.47</span> <span class="explorer-tm">= 0.53</span></span></li><li><span class="explorer-rule">4. Divide.</span><span class="explorer-ml"><span class="explorer-tm">P(no sport | not A) =</span> <span class="explorer-tm">0.20 / 0.53</span> <span class="explorer-tm">= 0.377</span></span></li></ol>
<p class="explorer-check" id="explorer-check">Check with the counts: 20 / 53 = 0.377, the same as the formula.</p>
<script>
(function () {
// The conditional probability explorer. The markup above already shows the
// first case; this script adds the case buttons and redraws on a tap.
var root = document.getElementById('explorer');
if (!root) return;
// The 100 students: A plays cricket, B football, C tennis.
// A region is named by a mask: 1 for A, 2 for B, 4 for C, added up,
// so 0 is no sport, 3 is A and B only, 7 is all three.
var EX_COUNT = [20, 18, 14, 10, 12, 9, 7, 10];
var EX_REGION = ['no sport', 'only A', 'only B', 'A and B only', 'only C', 'A and C only', 'B and C only', 'all three'];
// The table lists the regions in this order.
var EX_ROWS = [0, 1, 2, 4, 3, 5, 6, 7];
// The seven base probabilities, as counts out of 100.
var EX_BASE = {
  a: 18 + 10 + 9 + 10, b: 14 + 10 + 7 + 10, c: 12 + 9 + 7 + 10,
  ab: 10 + 10, ac: 9 + 10, bc: 7 + 10, abc: 10
};
var EX_NAME = { a: 'P(A)', b: 'P(B)', c: 'P(C)', ab: 'P(A and B)', ac: 'P(A and C)', bc: 'P(B and C)', abc: 'P(A and B and C)' };
// Shared formulas and rules.
var U3 = 'a+b+c-ab-ac-bc+abc', NONE = 'one-a-b-c+ab+ac+bc-abc', X1 = 'a+b+c-2ab-2ac-2bc+3abc', AM1 = 'one-ab-ac-bc+2abc';
var R_ADD = 'Addition rule: add the two, then take away the overlap, which was counted twice.';
var R_ADD3 = 'Addition rule for three events: add the three, take away the three pairs, then add back all three.';
var R_COMP = 'Complement rule: 1 less the event.';
var R_NONE = 'De Morgan\'s law: not A and not B and not C is not (A or B or C). So the complement rule gives 1 - P(A or B or C), and the addition rule for three events gives P(A or B or C).';
var R_LEAST1 = 'Addition rule for three events: at least one sport is A or B or C, so add the three, take away the three pairs, then add back all three.';
// Each case: g its group, l its label, w the case in words, x the regions
// of the event, y the regions of the condition (none: the whole of S).
// With no condition: e is the formula from the base probabilities, r the rule.
// With a condition: t names the top, the event and the condition together,
// ne and tr are its formula and rule; de and br the same for the bottom.
// A formula is signed terms over the base keys, with an optional
// one-digit multiplier; "one" is the probability 1.
var EX_CASES = [
  { g: 'Base', l: 'A', w: 'cricket', x: '1357', e: 'a' },
  { g: 'Base', l: 'B', w: 'football', x: '2367', e: 'b' },
  { g: 'Base', l: 'C', w: 'tennis', x: '4567', e: 'c' },
  { g: 'Base', l: 'A and B', w: 'cricket and football', x: '37', e: 'ab' },
  { g: 'Base', l: 'A and C', w: 'cricket and tennis', x: '57', e: 'ac' },
  { g: 'Base', l: 'B and C', w: 'football and tennis', x: '67', e: 'bc' },
  { g: 'Base', l: 'A and B and C', w: 'all three sports', x: '7', e: 'abc' },
  { g: 'Unions', l: 'A or B', w: 'cricket or football', x: '123567', e: 'a+b-ab', r: R_ADD },
  { g: 'Unions', l: 'A or C', w: 'cricket or tennis', x: '134567', e: 'a+c-ac', r: R_ADD },
  { g: 'Unions', l: 'B or C', w: 'football or tennis', x: '234567', e: 'b+c-bc', r: R_ADD },
  { g: 'Unions', l: 'A or B or C', w: 'at least one sport', x: '1234567', e: U3, r: R_ADD3 },
  { g: 'Complements', l: 'not A', w: 'no cricket', x: '0246', e: 'one-a', r: R_COMP },
  { g: 'Complements', l: 'not A and not B', w: 'neither cricket nor football', x: '04', e: 'one-a-b+ab', r: 'De Morgan\'s law: not A and not B is not (A or B). So the complement rule gives 1 - P(A or B), and the addition rule gives P(A or B).' },
  { g: 'Complements', l: 'not A or not B', w: 'not both cricket and football', x: '012456', e: 'one-ab', r: 'De Morgan\'s law: not A or not B is not (A and B). So the complement rule gives 1 - P(A and B).' },
  { g: 'Mixed', l: 'A and not B', w: 'cricket, no football', x: '15', e: 'a-ab', r: 'Difference rule: all of A, less the part inside B.' },
  { g: 'Mixed', l: 'A and B and not C', w: 'cricket and football, no tennis', x: '3', e: 'ab-abc', r: 'Difference rule: all of A and B, less the part inside C.' },
  { g: 'Mixed', l: 'A and not B and not C', w: 'only cricket', x: '1', e: 'a-ab-ac+abc', r: 'Difference rule: take both overlaps away from A. All three was taken away twice, so add it back once.' },
  { g: 'Mixed', l: 'A and (B or C)', w: 'cricket, and football or tennis', x: '357', e: 'ab+ac-abc', r: 'Distributive law: A and (B or C) is (A and B) or (A and C). Then the addition rule: the two pieces overlap in A and B and C.' },
  { g: 'Mixed', l: 'A or (B and C)', w: 'cricket, or football and tennis', x: '13567', e: 'a+bc-abc', r: 'Addition rule on the two pieces A and (B and C): they overlap in A and B and C.' },
  { g: 'Mixed', l: '(A or B) and not C', w: 'cricket or football, no tennis', x: '123', e: 'a+b-ab-ac-bc+abc', r: 'Difference rule: P(A or B), less the part of A or B inside C. By the distributive law that part is (A and C) or (B and C), and the addition rule gives P(A and C) + P(B and C) - P(A and B and C).' },
  { g: 'Counting', l: 'exactly one', w: 'exactly one sport', x: '124', e: X1, r: 'Add the three events. A pair region is then counted twice and must count 0 times, so take each pair away twice. All three is then counted 3 times and taken away 6 times, so add it back 3 times.' },
  { g: 'Counting', l: 'exactly two', w: 'exactly two sports', x: '356', e: 'ab+ac+bc-3abc', r: 'Add the three pairs. All three is inside each pair, so it is counted three times: take it away three times.' },
  { g: 'Counting', l: 'at least two', w: 'two or three sports', x: '3567', e: 'ab+ac+bc-2abc', r: 'Add the three pairs. All three is counted three times: take it away twice, to keep it once.' },
  { g: 'No sport', l: 'no sport', w: 'no sport at all', x: '0', e: NONE, r: R_NONE },
  { g: 'No sport', l: 'at most one', w: 'no sport or one sport', x: '0124', e: AM1, r: 'Complement rule: at most one is not (at least two). So it is 1 - P(at least two), and P(at least two) = P(A and B) + P(A and C) + P(B and C) - 2 × P(A and B and C).' },
  { g: 'No sport', l: 'no sport | not A', w: 'no sport, given no cricket', x: '0', y: '0246', t: 'no sport', ne: NONE, tr: 'No sport lies inside not A, so the two together are no sport. ' + R_NONE, de: 'one-a', br: R_COMP },
  { g: 'No sport', l: 'no sport | not A and not B', w: 'no sport, given neither cricket nor football', x: '0', y: '04', t: 'no sport', ne: NONE, tr: 'No sport lies inside not A and not B, so the two together are no sport. ' + R_NONE, de: 'one-a-b+ab', br: 'De Morgan\'s law: not A and not B is not (A or B). So the complement rule gives 1 - P(A or B), and the addition rule gives P(A or B).' },
  { g: 'No sport', l: 'no sport | at most one', w: 'no sport, given at most one sport', x: '0', y: '0124', t: 'no sport', ne: NONE, tr: 'No sport lies inside at most one, so the two together are no sport. ' + R_NONE, de: AM1, br: 'Complement rule: at most one is not (at least two), and P(at least two) = P(A and B) + P(A and C) + P(B and C) - 2 × P(A and B and C).' },
  { g: 'No sport', l: 'not C | not A', w: 'no tennis, given no cricket', x: '0123', y: '0246', t: 'not A and not C', ne: 'one-a-c+ac', tr: 'De Morgan\'s law: not A and not C is not (A or C). So the complement rule gives 1 - P(A or C), and the addition rule gives P(A or C).', de: 'one-a', br: R_COMP },
  { g: 'No sport', l: 'not A and not B | C', w: 'neither cricket nor football, given tennis', x: '04', y: '4567', t: 'only C', ne: 'c-ac-bc+abc', tr: 'Difference rule: the part of C outside A and B is only C. Take both overlaps away from C; all three was taken away twice, so add it back once.', de: 'c' },
  { g: 'No sport', l: 'A | at least one', w: 'cricket, given at least one sport', x: '1357', y: '1234567', t: 'A', ne: 'a', tr: 'A lies inside at least one, so the two together are A, a base probability.', de: U3, br: R_LEAST1 },
  { g: 'No sport', l: 'exactly one | at least one', w: 'exactly one sport, given at least one', x: '124', y: '1234567', t: 'exactly one', ne: X1, tr: 'Exactly one lies inside at least one, so the two together are exactly one. Add the three events, take each pair away twice, and add all three back 3 times.', de: U3, br: R_LEAST1 },
  { g: 'Given one', l: 'A | B', w: 'cricket, given football', x: '1357', y: '2367', t: 'A and B', ne: 'ab', de: 'b' },
  { g: 'Given one', l: 'B | A', w: 'football, given cricket', x: '2367', y: '1357', t: 'A and B', ne: 'ab', de: 'a' },
  { g: 'Given one', l: 'A | C', w: 'cricket, given tennis', x: '1357', y: '4567', t: 'A and C', ne: 'ac', de: 'c' },
  { g: 'Given one', l: 'C | A', w: 'tennis, given cricket', x: '4567', y: '1357', t: 'A and C', ne: 'ac', de: 'a' },
  { g: 'Given one', l: 'B | C', w: 'football, given tennis', x: '2367', y: '4567', t: 'B and C', ne: 'bc', de: 'c' },
  { g: 'Given one', l: 'C | B', w: 'tennis, given football', x: '4567', y: '2367', t: 'B and C', ne: 'bc', de: 'b' },
  { g: 'With complements', l: 'not A | B', w: 'no cricket, given football', x: '0246', y: '2367', t: 'not A and B', ne: 'b-ab', tr: 'Difference rule: all of B, less the part inside A.', de: 'b' },
  { g: 'With complements', l: 'A | not B', w: 'cricket, given no football', x: '1357', y: '0145', t: 'A and not B', ne: 'a-ab', tr: 'Difference rule: all of A, less the part inside B.', de: 'one-b', br: R_COMP },
  { g: 'With complements', l: 'not A | not B', w: 'no cricket, given no football', x: '0246', y: '0145', t: 'not A and not B', ne: 'one-a-b+ab', tr: 'De Morgan\'s law: not A and not B is not (A or B). So the complement rule gives 1 - P(A or B), and the addition rule gives P(A or B).', de: 'one-b', br: R_COMP },
  { g: 'With complements', l: 'A | B and not C', w: 'cricket, given football and no tennis', x: '1357', y: '23', t: 'A and B and not C', ne: 'ab-abc', tr: 'Difference rule: all of A and B, less the part inside C.', de: 'b-bc', br: 'Difference rule: all of B, less the part inside C.' },
  { g: 'With complements', l: 'A and not B | C', w: 'cricket and no football, given tennis', x: '15', y: '4567', t: 'A and not B and C', ne: 'ac-abc', tr: 'Difference rule: all of A and C, less the part inside B.', de: 'c' },
  { g: 'With complements', l: 'A | not B and not C', w: 'cricket, given neither football nor tennis', x: '1357', y: '01', t: 'only A', ne: 'a-ab-ac+abc', tr: 'Difference rule: take both overlaps away from A. All three was taken away twice, so add it back once.', de: 'one-b-c+bc', br: 'De Morgan\'s law: not B and not C is not (B or C). So the complement rule gives 1 - P(B or C), and the addition rule gives P(B or C).' },
  { g: 'Given two', l: 'A | B and C', w: 'cricket, given football and tennis', x: '1357', y: '67', t: 'A and B and C', ne: 'abc', de: 'bc' },
  { g: 'Given two', l: 'A | B or C', w: 'cricket, given football or tennis', x: '1357', y: '234567', t: 'A and (B or C)', ne: 'ab+ac-abc', tr: 'Distributive law: A and (B or C) is (A and B) or (A and C). Then the addition rule: the two pieces overlap in A and B and C.', de: 'b+c-bc', br: R_ADD },
  { g: 'Given two', l: 'A and B | C', w: 'cricket and football, given tennis', x: '37', y: '4567', t: 'A and B and C', ne: 'abc', de: 'c' },
  { g: 'Given two', l: 'A or B | C', w: 'cricket or football, given tennis', x: '123567', y: '4567', t: '(A or B) and C', ne: 'ac+bc-abc', tr: 'Distributive law: (A or B) and C is (A and C) or (B and C). Then the addition rule: the two pieces overlap in A and B and C.', de: 'c' },
  { g: 'Given two', l: 'C | A or B', w: 'tennis, given cricket or football', x: '4567', y: '123567', t: '(A or B) and C', ne: 'ac+bc-abc', tr: 'Distributive law: (A or B) and C is (A and C) or (B and C). Then the addition rule: the two pieces overlap in A and B and C.', de: 'a+b-ab', br: R_ADD }
];
// The case shown first, and before any script runs.
var EX_FIRST = 25; // no sport, given no cricket
//
// A formula from the base probabilities: its symbols, its numbers and its
// value as a count out of 100.
function exParse(spec) {
  var re = /([+-]?)(\d?)(abc|ab|ac|bc|a|b|c|one)/g, m, sy = [], nu = [], v = 0, n = 0;
  while ((m = re.exec(spec))) {
    var sg = m[1] === '-' ? -1 : 1, k = +(m[2] || 1), key = m[3], val = key === 'one' ? 100 : EX_BASE[key];
    v += sg * k * val;
    var op = n === 0 ? (sg < 0 ? '- ' : '') : (sg < 0 ? '- ' : '+ ');
    var pre = k > 1 ? k + ' × ' : '';
    sy.push(op + (key === 'one' ? '1' : pre + EX_NAME[key]));
    nu.push(op + (key === 'one' ? '1' : pre + exP(val)));
    n++;
  }
  return { sy: sy, nu: nu, v: v, single: n === 1 && spec !== 'one' };
}
function exP(count) { return (count / 100).toFixed(2); }
function exHas(set, m) { return set.indexOf(String(m)) >= 0; }
// The regions on top (in the event and the condition) and in the bottom.
function exParts(c) {
  var top = [], bottom = [];
  for (var m = 0; m < 8; m++) {
    var inCond = c.y ? exHas(c.y, m) : true;
    if (inCond) { bottom.push(m); if (exHas(c.x, m)) top.push(m); }
  }
  return { top: top, bottom: bottom };
}
function exSum(list) { var s = 0; list.forEach(function (m) { s += EX_COUNT[m]; }); return s; }
function exSumText(list) {
  var parts = list.map(function (m) { return String(EX_COUNT[m]); });
  return parts.length > 1 ? parts.join(' + ') + ' = ' + exSum(list) : parts[0];
}
// The role of a region: 2 on top, 1 in the condition only, 0 left out.
function exRole(c, m) {
  var inCond = c.y ? exHas(c.y, m) : true;
  return inCond ? (exHas(c.x, m) ? 2 : 1) : 0;
}
function exEsc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
// One line of maths; each term stays on one line, the line wraps between terms.
function exLine(first, terms) {
  return '<span class="explorer-ml">' + (first ? '<span class="explorer-tm">' + exEsc(first) + '</span> ' : '') +
    terms.map(function (t) { return '<span class="explorer-tm">' + exEsc(t) + '</span>'; }).join(' ') + '</span>';
}
function exPart(name, f) {
  if (f.single) return exLine('P(' + name + ') =', [exP(f.v)]);
  return exLine('P(' + name + ') =', f.sy) + exLine('=', f.nu.concat(['= ' + exP(f.v)]));
}
function exStep(head, body) {
  return '<li><span class="explorer-rule">' + exEsc(head) + '</span>' + body + '</li>';
}
// Bracket a side of the bar that holds an "or" when it is joined by "and".
function exSide(s) { return / or /.test(s) ? '(' + s + ')' : s; }
// The worked derivation of a case, as HTML.
function exDerive(c) {
  var h = '';
  if (c.y) {
    var bar = c.l.split(' | '), ev = bar[0], cond = bar[1];
    var joint = exSide(ev) + ' and ' + exSide(cond);
    var N = exParse(c.ne), D = exParse(c.de);
    h += exStep('1. Definition of conditional probability.',
      exLine('P(' + c.l + ') =', ['P(' + joint + ')', '/ P(' + cond + ')']));
    var topHead = '2. The top' + (c.tr ? ': ' + c.tr : ': a base probability.');
    var topBody = (joint !== c.t ? exLine(joint + ' =', [c.t]) : '') + exPart(c.t, N);
    h += exStep(topHead, topBody);
    h += exStep('3. The bottom' + (c.br ? ': ' + c.br : ': a base probability.'), exPart(cond, D));
    h += exStep('4. Divide.', exLine('P(' + c.l + ') =', [exP(N.v) + ' / ' + exP(D.v), '= ' + (N.v / D.v).toFixed(3)]));
  } else {
    var E = exParse(c.e);
    if (E.single) h += exStep('A base probability, given.', exLine('P(' + c.l + ') =', [exP(E.v)]));
    else {
      h += exStep('1. ' + c.r, exLine('P(' + c.l + ') =', E.sy));
      h += exStep('2. Put in the base probabilities.', exLine('=', E.nu.concat(['= ' + exP(E.v)])));
    }
  }
  return h;
}
// The value of a case from its formulas, as a fraction of counts.
function exFormula(c) {
  if (c.y) return [exParse(c.ne).v, exParse(c.de).v];
  return [exParse(c.e).v, 100];
}
// The check against the counts, in words.
function exCheck(c) {
  var p = exParts(c), t = exSum(p.top), b = exSum(p.bottom), f = exFormula(c);
  var same = f[0] * b === t * f[1];
  var v = c.y ? (t / b).toFixed(3) : (t / b).toFixed(2);
  return 'Check with the counts: ' + t + ' / ' + b + ' = ' + v + (same ? ', the same as the formula.' : ', which does not match.');
}
// The line under the table: the top and the bottom added up.
function exSumLine(c) {
  var p = exParts(c), t = exSum(p.top), b = exSum(p.bottom);
  var v = c.y ? (t / b).toFixed(3) : (t / b).toFixed(2);
  return 'Top: ' + exSumText(p.top) + '. Bottom: ' + (c.y ? 'top and condition only, ' + exSumText(p.bottom) : 'all 100 students') +
    '. So ' + t + ' / ' + b + ' = ' + v + '.';
}
// The line under the circles.
function exReadout(c) {
  var p = exParts(c), t = exSum(p.top), b = exSum(p.bottom);
  var v = c.y ? (t / b).toFixed(3) : (t / b).toFixed(2);
  return 'P(' + c.l + '): ' + c.w + '. ' + t + ' / ' + b + ' = ' + v;
}
var EX_ROLE_WORD = ['left out', 'condition only', 'top'];
function exShow(i) {
  var c = EX_CASES[i];
  function inCond(m) { return c.y ? c.y.indexOf(String(m)) >= 0 : true; }
  root.querySelectorAll('[data-reg]').forEach(function (el) {
    el.classList.toggle('explorer-top', exRole(c, +el.getAttribute('data-reg')) === 2);
  });
  root.querySelectorAll('[data-in]').forEach(function (el) {
    el.classList.toggle('explorer-cond', inCond(+el.getAttribute('data-in')) !== inCond(+el.getAttribute('data-out')));
  });
  document.getElementById('explorer-frame').classList.toggle('explorer-cond', inCond(0));
  root.querySelectorAll('[data-num]').forEach(function (el) {
    var r = exRole(c, +el.getAttribute('data-num'));
    el.setAttribute('class', r === 2 ? 'fig-text explorer-on' : r === 1 ? 'fig-text' : 'fig-note');
  });
  // The names sit on the no-sport region: full contrast when it is filled.
  root.querySelectorAll('[data-lab]').forEach(function (el) {
    el.setAttribute('class', exRole(c, 0) === 2 ? 'fig-text' : 'fig-note');
  });
  root.querySelectorAll('[data-row]').forEach(function (el) {
    var r = exRole(c, +el.getAttribute('data-row'));
    el.className = 'explorer-r' + r;
    el.lastElementChild.textContent = EX_ROLE_WORD[r];
  });
  document.getElementById('explorer-out').textContent = exReadout(c);
  document.getElementById('explorer-sum').textContent = exSumLine(c);
  document.getElementById('explorer-steps').innerHTML = exDerive(c);
  document.getElementById('explorer-check').textContent = exCheck(c);
  root.querySelectorAll('.explorer-btn').forEach(function (b) {
    b.setAttribute('aria-pressed', String(+b.getAttribute('data-case') === i));
  });
}
// On a phone held upright, the circles and the line under them stay at the
// top while the buttons scroll beneath them. On a wider or shorter screen they do not,
// so a tap brings them back into view; if they can already be seen, nothing moves.
var view = document.getElementById('explorer-view');
function exReveal() {
  var r = view.getBoundingClientRect();
  if (r.top < 0 || r.bottom > window.innerHeight) view.scrollIntoView({ block: 'start' });
}
root.querySelectorAll('.explorer-btn').forEach(function (b) {
  b.addEventListener('click', function () { exShow(+b.getAttribute('data-case')); exReveal(); });
});
// Opening a group closes the one before, which can move the page. Bring the
// heading just opened to just under the circles (or the top of a short screen).
// Only after a tap on the heading: a group open as the page loads also fires
// toggle, and the page must not move then.
root.querySelectorAll('.explorer-grp').forEach(function (g) {
  var tapped = false;
  g.firstElementChild.addEventListener('click', function () { tapped = true; });
  g.addEventListener('toggle', function () {
    if (!g.open || !tapped) return;
    tapped = false;
    var cover = getComputedStyle(view).position === 'sticky' ? view.offsetHeight : 0;
    var top = g.firstElementChild.getBoundingClientRect().top;
    if (top < cover || top > window.innerHeight - 88) window.scrollBy(0, top - cover - 8);
  });
});
document.getElementById('explorer-pick').hidden = false;
})();
</script>
</div>
```
