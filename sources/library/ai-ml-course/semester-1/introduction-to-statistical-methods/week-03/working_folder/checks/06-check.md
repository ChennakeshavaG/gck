# Check: 06-the-law-of-total-probability.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-the-law-of-total-probability.md`
Sources: `slides.md` slides 22 to 27, `transcript.md` 01:24:21 to 01:44:10, `topic-map.md` section 06.
Also read: week 4 `01-bayes-theorem-and-its-proof.md`, week 3 posts 05 and 07 (trees), week 2 posts 04, 05, 07, week 1 post 02.

Every number was recomputed (see "Recomputed" at the end). All of them are right. The faults are in framing, one ML example, one caption, and agreement with week 4.

## Must fix

1. **The spam-filter opening weights by the wrong shares (A, line 7).** A false-positive rate is "good mail sent to spam" out of *good* mail from that source. The overall rate is each source's rate weighted by its share of the **good** mail. "Each source's share of the mail" (all mail) gives a wrong number whenever sources differ in their spam share. A reader who knows the confusion matrix from the Machine Learning posts will spot this.
   Fix: "along with each source's share of the good mail".

2. **The post and week 4 disagree about what the law needs (A/F, lines 136 to 140, 149, 197, against week-04/01 lines 85, 94 to 98, 177).** This post says the law holds whenever the $A_i$ are mutually exclusive and **cover $B$**. Its conditions list and "What to remember" give "cover $B$" as the condition. Week 4, which is final, says the law of total probability **needs the $E_i$ to be exhaustive**: its table gives "union of the $E_i$: all of $S$" for total probability. Week 4 presents "contains $A$" as the condition that changes for Bayes. A reader moving from 06 to week 4 meets the same idea credited to different results. The maths in 06 is correct (the sum identity holds under cover), so this is a framing fix.
   Fix: keep the law's condition as exhaustive in the conditions list (line 140) and in line 197. Present the cover case as "the sum still equals $P(B)$ when the $A_i$ only cover $B$, the weaker condition Bayes' theorem uses in week 4". Line 149's last sentence already says this.

3. **The mix caption reads as 30 squares when the figure fills 24 (A, line 17 and the figure's aria-label).** The regular block is 8 squares wide and 10 rows high, with 3 rows filled, which gives 24. "3 rows of 10 for regular" reads as three rows of ten squares, which is 30. Plus is 7 wide (6 rows, 42) and premium 5 wide (5 rows, 25). The aria-label has the same wording: "3, 6 and 5 rows of 10".
   Fix: "3 of its 10 rows for regular, 6 of 10 for plus, 5 of 10 for premium", in the caption and in the aria-label.

4. **Week 4 quotes a first line this post does not contain (F, line 88 and reason 1 at line 103, against week-04/01 line 113).** Week 4 says "That proof started from $B = B \cap S$". This post starts from $B = S \cap B$. Week 4's step 2 also states the distributive law as $A \cap (E_1 \cup E_2)$, with the event on the left. This post's step 3 states it as $(X \cup Y) \cap Z$, with the event on the right. Both forms are correct. A reader comparing the two proofs line by line will still see different first lines. Slide 26 also writes $B = B \cap S$.
   Fix: write line 88 as $B = B \cap S$ and line 89 as $B \cap (A_1 \cup \dots \cup A_k)$. State the distributive law in step 3 as $Z \cap (X \cup Y) = (Z \cap X) \cup (Z \cap Y)$. Write the pieces as $B \cap A_i$, or add one clause that $B \cap A_i$ and $A_i \cap B$ are the same set.

5. **"Leaf" is used but never explained (C, lines 157, 160, 170, 182, 207, 216, and the station figure's "leaf" header).** Post 05, which this post names as the first tree, never uses the word: it says "path" and "a path's chance".
   Fix: at line 153 add "the end of a path is a **leaf**, and it holds the product of the branches along the path".

6. **"An event and its complement are the smallest partition" is false (A, line 45).** $\{S\}$ alone is a partition with one piece. If $A$ is empty, $A$ and $A^c$ is a partition with an empty piece.
   Fix: "An event and its complement, $A$ and $A^c$, are the simplest partition into two pieces."

## Suggestions

1. **The proof does not state the condition of the multiplication rule where it uses it (A/D, line 49 and step 5 at line 107).** $P(B \mid A_i)$ needs $P(A_i) > 0$. Week 4 puts "each with $P(E_i) > 0$" in its statement. This post mentions the condition only at line 134.
   Fix: add "(each $A_i$ with $P(A_i) > 0$)" to the statement at line 49, or to step 5.

2. **The quoted rate sentence is not the post's own wording (D, line 166 against line 11).** Line 166 quotes "Of those using regular, only 30 percent fill their tanks". The problem at line 11 says "30 percent", without "only".
   Fix: add "only" at line 11, or drop it from the quote.

3. **The link to post 07 is missing (B).** The topic map's Links list ends with post 07. The binary channel is the next use of the law, with a two-piece partition $A$, $\bar A$.
   Fix: one clause after the gas station, such as "[A noisy binary channel](/library/.../week-03/07-the-binary-channel/) uses the law with two pieces."

4. **Part of the 01:33:06 answer is not carried (B, line 132).** The answer said first that $B$ need not be mutually exclusive with the $A_i$, and then that it need not be exhaustive with them. The post carries only the second part.
   Fix: line 132, "It need not be mutually exclusive with the $A_i$, or exhaustive together with them; both conditions are about the $A_i$ only."

5. **Union, intersection and the empty set are explained after two formulas use them (C, lines 34 and 40, glossed at 43).**
   Fix: move the sentence at line 43 ("Here $\cup$ is union ...") to before the first formula at line 31, or add a short gloss at line 31.

6. **The cache-shard analogy (line 75) is correct and helps this reader.** A shard's hit rate is a conditional probability, and its share of requests is $P(A_i)$. It does not mislead. It would also teach the conditions if it said why the shards form a partition.
   Fix: "each request goes to exactly one shard, so the shards are a partition of the requests, and the overall hit rate is ...".

7. **The cover figure's caption reads as an intersection (A/D, line 146).** "When B lies inside A1 and A2" reads as $A_1 \cap A_2$.
   Fix: "inside A1 or A2" (inside their union).

8. **The tree is drawn differently from posts 05 and 07 (F/E).** The differences:
   - The start is labelled "S" here (the map asked for this), and is unlabelled in 05 and 07.
   - The gas station's second-stage branches are straight diagonals. Post 07 draws its second stage as elbows (slant, then horizontal), as this post does for its first stage.
   - The sum line is left-aligned at x=8 here. Post 07 aligns it right, at x=292.
   - Post 07 draws "all four leaves: 1" on the figure. Here "all six leaves add to 1" is only in the caption and aria-label.
   - Node names: here "A1 regular" is one fig-text line. Post 07 puts the name above the letter ("1 sent" / "A").
   - Post 05 uses circled nodes, an accent path, and the header "path" where 06 and 07 say "leaf".
   - The general tree writes the leaf as $P(A_i)\,P(B \mid A_i)$, while the law is written $P(B \mid A_i)\,P(A_i)$. The caption explains the order, so this is acceptable.

   Fix: match post 07 in the station tree (elbow second stage, right-aligned sum, and a line "all six leaves: 1"). Labelling the start S can stay; consider adding it to 07 as well.

9. **Nine figures: the best merge is law into proof.** The law figure is the same picture as proof panels 2 and 3, including the empty $A_k$ piece. It could go, with line 132 pointing to proof panel 3. The loss is small: there would be no picture beside the statement. The middle bar of "mixes" repeats "mix" in area form, but the two do different jobs (one is for counting, the other compares three mixes), so keep both. The other figures each carry a point no other figure shows: partition, apart, cover, tree and station. A different alternative: drop the general tree and let the station tree carry the symbols. That loses the symbolic map to the formula, so I would keep it.

10. **The wording differs from the linked post (D, line 73).** Line 73 says "The mean of a table of counts", and week 1's post calls it a "frequency table".
    Fix: "The mean of a frequency table".

## Sections in one line each

- A, Facts: every number is right. The faults are Must fix 1, 3 and 6, and Suggestions 1 and 7.
- B, Missing: all six kept questions are answered. The corrections to carry are all carried, and the three-event example shows that the condition is on every pair. Only Suggestions 3 and 4 remain.
- C, Order of terms: "leaf" (Must fix 5), and union and intersection glossed late (Suggestion 5).
- D, The reader: clear. The analogy is sound.
- E, Site rules: four fields at most (three used). Tokens only, no hex colour or font-size, no `text` blocks, and no mention of the lecture, the instructor or the slides. Every link uses a file name from the writer brief, and every linked file exists.
- F, Overlap: none at length. The "second adult" sum is referred to and not repeated.

## Recomputed

- Mix figure: 200 cells. Regular is 8 by 10 = 80, with 24 filled. Plus is 7 by 10 = 70, with 42 filled. Premium is 5 by 10 = 50, with 25 filled. Total filled 91, and 91/200 = 0.455. Block widths 8 : 7 : 5 = 40 : 35 : 25.
- Tree: the first branches are 0.4 + 0.35 + 0.25 = 1. The leaves are 0.12, 0.28, 0.21, 0.14, 0.125 and 0.125, which add to 1. The B leaves add to 0.455 and the not-B leaves to 0.545.
- Mixes: widths 94.4 + 82.6 + 59 = 236 (0.4, 0.35 and 0.25 of 236). Fill heights 15, 30 and 25 out of 50. The level lines sit at y = 59 (0.3), 167.25 (0.455) and 276 (0.6), each correct. The answer stays between 0.3 and 0.6 because a weighted average with weights adding to 1 lies between the smallest and the largest rate.
- Plain average: 1.4/3 ≈ 0.467.
- Partition figure: the loops enclose {1,2}, {3,4}, {5,6} / {1,2}, {3,4} with 5 and 6 filled / {1,2,3} and {3,4,5,6} with 3 filled. These match the prose and the caption.
- The three events {1,2}, {2,3}, {1,3} have an empty triple intersection, and every pair shares a face.
- Cover figure: with B = {1,3}, the sum is 1/2 x 2/6 + 1/2 x 2/6 = 2/6 = P(B). With B = {1,5}, it is 1/6 + 0, short of 2/6.
- Law figure: B spans x 40 to 232. It crosses strips 1 to 4 and misses Ak (235.2 to 292), as line 132 says.
- Proof: five panels for five lines. The distributive law is stated the right way round (intersection over union), and the example $(a+b)c$ matches its side. Axiom 3 is the addition axiom in week-02/05, extended to $k$ events there. Step 5 rearranges the definition correctly. Its condition is not stated (Suggestion 1).
- Test yourself:
  - Q1: 0.005 + 0.006 + 0.010 = 0.021, between 0.01 and 0.05.
  - Q3: (a) partition. (b) exhaustive, and odd and prime share 3 and 5. (c) mutually exclusive, and 6 is missing.
  - Q4: 1/3 x 3/6 = 1/6 against P(B) = 2/6, so the 6 is lost.
  - Q5: dependent.
  - Q6: matches the tree.

## Unsure

- Line 164 infers "exhaustive" from shares adding to 100 percent. Strictly, that shows the union has probability 1, which is enough here. I did not flag it.
- Must fix 4 asks for some rewording for a mismatch that does not affect the maths. If the owner prefers, a one-clause note that $S \cap B = B \cap S$ would do.
- I did not look at the page in a browser. Text widths were estimated from 11px mono at about 6.6 units a character, and none overflowed.

## Fixes applied

Every finding was checked against slides 22 to 27, transcript 01:24:21 to 01:44:10, topic-map section 06 and week-04/01 before any change. None was wrong.

### Must fix

1. Applied. Line 7 now says "each source's share of the good mail". Recomputed on a made-up pair of sources (50 good mails at 0.1, 90 good at 0.2): the true overall rate is 23/140, about 0.164; weighting by share of good mail gives the same, weighting by share of all mail gives 0.15. No numbers were added to the post.
2. Applied, following week 4. The conditions list now gives the $A_i$ as mutually exclusive and exhaustive, and "What to remember" says the conditions are on the $A_i$: mutually exclusive and exhaustive. A new short section, "A weaker condition that also gives the sum", says once that the proof uses exhaustive only in step 2, so the sum also equals $P(B)$ when the $A_i$ are mutually exclusive and contain $B$, and that week 4's Bayes' theorem asks only for that and uses this form in its proof. The cover figure moved into that section. "the law can fail" and "the law holds whenever ... cover $B$" are gone.
3. Applied to the caption and the aria-label: "3 of its 10 rows for regular, 6 of 10 for plus, 5 of 10 for premium".
4. Applied. The proof now reads $B = B \cap S$, $B \cap (A_1 \cup \dots \cup A_k)$, $(B \cap A_1) \cup \dots \cup (B \cap A_k)$, and the sums use $P(B \cap A_i)$. Step 3 states the law as $Z \cap (X \cup Y) = (Z \cap X) \cup (Z \cap Y)$, beside $c\,(a + b) = ca + cb$, and adds that $B \cap A_i$ is the same set as $A_i \cap B$. Reason 1, steps 4 and 5, the proof figure's panel 1 ("B and S is just B") and its aria-label, and the proof bullet in "What to remember" match.
5. Applied: the tree section now says a path runs from the start through one branch of each stage, and the end of a path is a **leaf**, holding the product of the branches along it.
6. Applied: "the simplest partition into two pieces".

### Suggestions

1. Applied in step 5: "which needs $P(A_1) > 0$".
2. Applied: "only" added to the problem statement, as slide 25 has it.
3. Applied: one sentence after the "not B" leaves links post 07, with its two pieces, a 0 sent or a 1 sent.
4. Applied as worded.
5. Applied: the gloss of union, intersection and the empty set now comes before the first formula.
6. Applied as worded.
7. Applied, with "every face of B is in A1 or A2" in the caption and the aria-label, which reads as the union and cannot be read as "inside one of them".
8. Declined. This post's trees are the convention that post 05's fixer is now following; changing them to match post 07 would move that target.
9. Declined. Dropping the law figure leaves the statement with no picture beside it, against the picture-first rule; the checker also calls the loss small rather than a fault.
10. Applied: "The mean of a frequency table".

### Checks

- figure-check: no "!" lines. The "?" lines on label length were there before. The section "What is assumed about B" now has no figure, since the cover figure moved to the new section.
- plain-writing check: four hits, all questions in Test yourself.
- Firefox (Default container, localhost only), 375 by 812 and 320 by 700, light and dark: figure-geometry found no problems; no sideways scroll; no display formula overflows.
- `npm test`: 27 of 27 pass.
- Prose about 2,360 words without formulas and figure code.
