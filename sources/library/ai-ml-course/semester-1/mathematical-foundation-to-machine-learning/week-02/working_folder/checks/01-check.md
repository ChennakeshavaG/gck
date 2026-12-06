# Check: week-02/01-from-operations-to-groups.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups.md`
Sources: R2 transcript 01:15:43 to 01:45:45 (`week-02/working_folder/transcript.md`, parts 4 to 6), notes pages 1 and 2, topic map section 01. No slide deck for this range.

## What was verified and is correct

- Every number in prose, TeX, figures and answers recomputed: 11 + 5 = 16, 11 - 5 = 6, 5 - 11 = -6, 2 - 2 = 0; (2+3)+4 = 2+(3+4) = 9; (8-3)-2 = 3, 8-(3-2) = 7; -10+2 = 2+(-10) = -8; 5-3 = 2, 3-5 = -2; -3+5 = 2; -7+0 = -7; 2+(-2) = 0; (-6)·3 = -18; -7·1 = -7; 2·(1/2) = 1; 4·(1/4) = 1; the {1, -1} table. All right.
- Figure coordinates: `closure` (x = 100 + 10v): 16, 6, -6, 0 at 260, 160, 40, 100; N band starts at 0.6, so 1 is inside and 0 outside. `inverse` (x = 150 + 26v): -3, -2, 0, 2, 3 at 72, 98, 150, 202, 228; N0 band starts at -0.15. `pixels`: column 2 is 9, 4, 0, 0, 1 in the grid and in the drawn vector, and the outline sits on column 2. `zmul`: the "?" box is centred on the "?" glyph (11px mono). `grid`: every tick and failing cell matches the exercises.
- All eight figures (pixels, closure, assoc, swap, zplus, zmul, inverse, grid) belong to this post's topic and numbers; each is named once in the prose. None comes from another post.
- The map's corrections are all applied: N without 0 and N0 with it; associativity as grouping (L67); identity 1 for multiplication; identity fixed by set and operation (L89); identity and inverse two-sided (L83, L99); "any two real numbers" read as elements of N0 (L146); 0 its own inverse in N0, one missing inverse enough (L153, figure `inverse`); in (Z, ·) 1 and -1 self-inverse, 0 none, 2 enough (L166).
- Kept questions are woven in: restating the task (L127), the operation is always named (L47), the dot means multiplication (L47). Exam remarks stay out, as they should.
- Links: all four targets exist (ML week-01/01, ML week-01/05, week-02/02, week-01/03). "$\exists$ (week 1, post 04)" is right: it is defined there.
- Rules: no em or en dashes (the minus signs are U+2212), no mention of lecture, instructor, class, slides or exam, no names, no hard-coded colour or font; `stroke-width` numbers as in the approved posts. Plain-writing check: only the three questions in Test yourself.

## Wrong or loose facts

1. **L7 and L20: the addition rules of a vector space are an abelian group, and they are not "half".** L7 says "the first half of them is a group"; L20 says "The rules for adding alone are the rules of a group." The vector space needs $(V, +)$ to be an abelian group (transcript 01:46:07), and post 02 (its L7 and L26) counts five of the eight rules from groups. Fix L7: "and five of them make an abelian group"; L20: "The rules for adding alone are the rules of an abelian group."
2. **L261, Test yourself answer 6: closure under scaling is not a group rule.** The answer says closure "is applied twice, once to adding two vectors and once to multiplying a vector by a number". Scaling combines a real number with a vector, so it is not an operation on the set of vectors, and no group rule covers it (post 02 treats it as the outer operation). Fix: "Closure, for adding two vectors: the set is the collection of vectors. Staying in the set under scaling is a second closure rule, for the outer operation of post 02."
3. **L61 and L74: "which pair" lets the reader pair non-neighbours.** L61 "it does not matter which pair is combined first"; L74 "$2 + 3 + 4$ means the same whichever pair is added first". Adding 2 and 4 first needs commutativity too; associativity only regroups neighbouring operands in a fixed order. This is the very confusion the map corrects (01:25:16 note). Fix: "which neighbouring pair" in both places.
4. **L196, Java: `inverse` can return a wrong value.** `return -a;` wraps for `Long.MIN_VALUE` (gives `Long.MIN_VALUE` back), against the comment at L191 that results "stay true integers". Fix: `return Math.negateExact(a);`.
5. **L174, `grid` caption: "A failing cell shows the element that is missing from the set."** The (N, +) inverse cell shows "no e", which is not an element. Fix: "A failing cell shows the element missing from the set, or "no e" where there is no identity to aim for."
6. **L11: "0 to 255, the scale usual for colour pictures".** 0 to 255 is just as usual for stored black and white pictures (one byte a pixel); the source says it of colour (01:16:04), but the sentence reads as if greyscale used 0 to 1. Fix: "Stored pictures use 0 to 1 or 0 to 255, in black and white as in colour".
7. **L51: "used throughout computer science"** overstates the source, "essential in several areas of computer science, especially cryptography" (01:24:13). Fix: "used in several areas of computer science, most of all cryptography, and in computer graphics."

## Missing content

8. **Exercise 1, inverse: the second example is missing.** The source gives two: for 2 add -2, for -3 add 3 (01:37:12; notes page 2, "2, -2 and -3, 3"). The `zplus` row 4 and the prose show only 2. Fix: add "$-3 + 3 = 0$" to L134 or to the row's note.
9. **Exercise 3: the general inverse $1/a$ is not stated.** The source's answer is $a \cdot \frac1a = 1$, with 2 as the instance (01:45:33 to 01:45:45; notes page 2). The post has only $2 \cdot b = 1$. Fix, in the L166 answer: "In general the partner of $a$ would be $\tfrac1a$; for 2 that is $\tfrac12$, ..."
10. **Closure: $2 + 2 = 4 \in \mathbb{N}$ beside $2 - 2 = 0$** (01:22:17) is left out; only $2 - 2$ appears (L38, panel 3). Small: add "2 + 2 = 4 stays in, " to the caption.

## The reader and the maths approach

11. **Answers shown before the reader tries.** L140 ends "This is the check that fails in the next exercise", and then L144 asks the reader to find the failing rule of exercise 2. L47 states that $(\mathbb{Z}, +)$ is a group and $(\mathbb{Z}, \cdot)$ is not, before exercises 1 and 3. Fix: delete the last sentence of L140; at L47 write "can give another answer, as exercises 1 and 3 show" without saying which.
12. **Prompts answered in the next line.** L78 is answered at once by L80, L144 by L146. Fix: put each answer in an `**Answers.**` aside, or move the answering sentence after a figure.
13. **Too many new symbols in one section** (brief rule 8, at most two). "A binary operation, and closure" brings in $\otimes$, $\in$, $\notin$, $\Rightarrow$, $\mathbb{N}$ and $\mathbb{N}_0$. Fix: introduce $\mathbb{N}_0$ at exercise 2 (L144), where it is first used, and $\notin$ with the $-6$ example only.

## The rest

14. **L18: "feature" is explained again with no link at that spot.** terms.md defines it in ML week-01/01; the link at L7 is attached to "a data set is a matrix". Fix: move the link to "Each column is a feature" in L18.
15. **Length:** figure-check counts 2,577 words of prose against the brief's 1,500 to 2,500. Informational; the Java section (L179 to L220) is the easiest place to trim.
16. **`pixels`, L313 against L327:** the value 1 in column 2 is muted (`fig-note`) in the grid but full contrast in the drawn vector, while 4 is full contrast in both. Fix: make L313 `fig-text`.
17. **figure-check "?" lines:** six figures have five to eight full-contrast labels (keep `fig-text` for what carries the point); the `closure` panel 2 title "2  11 − 5 and 5 − 11" is 20 characters (aim 16). Minor.

Counts: wrong or loose facts 7, missing content 3, reader and maths approach 3, other 4. Figures belonging to another post: none.
