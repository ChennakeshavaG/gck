# Check: 04-naive-bayes-for-text.md

Checked 2026-12-13 against `topic-map.md` (section 04, Shared terms, Questions for the owner),
`slides.md` (slides 20 to 27), `transcript.md` (00:16:45 to 00:17:53, 00:57:24 to 01:34:35),
the writer brief, and posts 02 and 03 of the week. Read at 320 wide in the browser. `npm test`
not run, as asked.

## What was recomputed, and holds

Every number in the post is right. Recomputed with exact fractions in
`/private/tmp/claude-502/s/722101792578/scratchpad/w5-check04/calc.py`:

- Word counts: Sports 3 + 3 + 5 = 11, Not Sports 4 + 5 = 9; "a" 2 and 1. Vocabulary 14, the
  same 14 words as the figure and slide 25; Sports alone has 8 different words (line 124).
- Unsmoothed table (line 104): 2/11, 1/9; 1/11, 0/9; 0/11, 1/9; 2/11, 0/9. Smoothed: 3/25,
  2/23; 2/25, 1/23; 1/25, 2/23; 3/25, 1/23 (figures `oneword` and `tables`).
- Numerators: Sports 2.7648e-5, Not Sports 0.5718e-5; posterior 0.8286, so 0.83 and 0.17.
  Written out 0.0000276 (four zeros) and 0.00000572 (five): right.
- Priors 11/20 and 9/20: 2.534e-5 and 0.643e-5, still Sports (table at line 184).
- Sum of the smoothed Sports shares is (11 + 14)/25 = 1 (line 140); the "goal" case
  (N_c + 1)/N_c is right.
- Unseen word: 1/25 against 1/23, favours Not Sports, the class with fewer words: right.
- Counterexample (line 197): 1/2 > 49/100 unsmoothed, 2/12 = 0.167 < 50/110 = 0.455
  smoothed. Right, and pulls toward 1/T as stated.
- Test yourself 1: Sports 27/78125 = 3.46e-4, Not Sports 12/60835 = 1.97e-4, posterior 0.637.
  Right.
- Example 5 (Test yourself 3): Positive 14 words, Negative 6, vocabulary 10; 6.03e-7 against
  1.22e-5, Negative posterior 0.953. Right.
- Java snippet: compiled and run (JDK on this machine) on the five sentences: prints -10.50
  and -12.07, the natural logs of the two numerators. It compiles as written, lower-cases, and
  skips unseen words, matching the prose.
- Bar lengths in `bars`: 152.1 : 31.4 and 140.9 : 29.1 match 2.7648 : 0.5718 and 0.829 :
  0.171. Underline and number positions in `count` and `vocab` match the rendered text
  (Recursive Mono, 6.6 units a character, checked in the browser).
- `double` minimum 4.9e-324 is right; with factors near 1/25, about 230 words underflow, so
  "a few hundred words" holds.

All 20 kept questions of the map are answered: 00:16:45 (line 250), 01:08:01 and 01:08:53
(lines 65 to 74), 01:09:57 (lines 76 and 102), 01:11:12 (line 76), 01:19:25, 01:20:26, 01:21:23
(lines 193 to 204), 01:26:25 (figure `vocab`, line 115), 01:27:18 and 01:27:50 (line 122;
the "why add below" half at line 137), 01:28:48 (line 88, 122), 01:29:47 (line 122), 01:29:52
and 01:30:13 (line 126), 01:30:28 (line 182), 01:31:19 and 01:32:00 (line 193), 01:32:07
(line 178), 01:33:29 (Test yourself 3). Every correction in the map is carried, and the smaller
items (slide 20's two lines, slide 23 in one line, the k/alpha clash) are in.

At 320 wide: no page-level sideways scroll, no display formula overflows, the three tables
fit (280 of 280), the widest inline formula is 222 px. Links: all exist except week 3's
`07-the-law-of-total-probability`, whose file name matches the writer brief (expected).

## Must fix

1. **"term" means two things in the post (D, C).** Line 16 defines a **term** as a word of
   the document, in bold. Line 74 then says "Its first term is the Sports numerator ... the
   first term over the sum ... the second term over the same sum", using "term" for a part of
   the sum $P(d)$. Post 03, read just before, also calls the numerators the "normal term"
   and "spam term". A reader who has just learnt term = word will stumble here. Fix: in line
   74 write "Its first part is the Sports numerator and its second the Not Sports numerator.
   $P(S \mid d)$ is the first part over the sum, and $P(\text{NS} \mid d)$ the second part
   over the same sum".

2. **An exam hint in other words (E, line 193).** "A worked problem usually says whether to
   smooth" is the remark at 01:19:25 ("in the examination the question will say") with
   "exam" swapped for "worked problem". The brief bars exam hints, and the sentence tells
   this reader nothing about Naive Bayes; as a general claim about worked problems it is also
   unsupported. Fix: delete the sentence; the sentences either side already say what to do
   (plain shares are fine with no zero; real classifiers smooth every count).

## Suggestions

3. **The map's line "with the lecture's tables smoothing did not change the answer" is
   rightly left out.** It would be false here: in the sports example smoothing turned "no
   decision" into Sports, and in post 03 it turned normal into spam. Only "Dear Friend" kept
   its class, and post 03 (line 368) already says so. The post's sentence "In the sports
   example smoothing was needed, since without it there was no decision" (line 204) is the
   accurate version. Nothing to change; optionally add "and Dear Friend kept its class
   ([post 03])" if the owner wants the map's point made.

4. **Letters for the classes against the owner's decision (Shared terms, Q7).** The decision
   is: the slide's letters in long fractions, words in the boxed formulas. The boxed formulas
   at lines 51, 58 to 61 and 69 to 70 use $S$ and $\text{NS}$, and $S$ meant spam in post 03
   one page earlier (and the sample space in week 2). Fix: write $\text{Sports}$ and
   $\text{Not Sports}$ in those three displays (they are already split one factor per line,
   so they should still fit at 320; check), keep $S$/$\text{NS}$ in the long products at
   line 156 and the inline text.

5. **Class marks swapped against post 02 (week consistency).** Post 02 draws normal as a
   triangle and spam as a square. This post draws Sports as a triangle and Not Sports as a
   square, while line 22 pairs Sports with spam ("as with spam and not spam"). By role the
   marks are reversed. Fix: square for Sports and triangle for Not Sports in figures `data`,
   `count`, `vocab` and `bars`, or leave as is if the convention is "first-listed class is a
   triangle" (then say nothing; the labels carry the meaning).

6. **Decision rule letters differ from post 02.** Post 02 writes $\hat{Y} = \arg\max_{y_k}$;
   line 175 writes $\hat{c} = \arg\max_c$ (the slide's letter here, so fine). Add four words
   after the formula: "the same rule as $\hat{Y}$ in post 02, with $c$ for the class".

7. **The Java snippet is three times the approved size.** Map question 3 (approved): "the
   Java snippet at about ten lines". It is 33 lines, and at 320 wide its block scrolls
   sideways (547 px of code in 278). Fix: drop the `train` method and the comments that
   repeat the prose, keep `score` with the counts passed in, or shorten the long declaration
   line `Map<String, Map<String, Integer>> count = new HashMap<>();`.

8. **The prose runs long.** About 2,750 words outside figures and code (tables and inline
   maths included), against the brief's 2,000 to 2,500. Candidates to cut: the snippet (7),
   the species paragraph (9), and line 163's second sentence ("Before looking at the bars,
   guess ...") which repeats the guessing prompt already used twice.

9. **The species paragraph is misplaced (line 252).** Two species classified by colour,
   height, legs and smell sits under "Where Naive Bayes stands today", where it reads as a
   non sequitur. Fix: move it to the end of "The decision" after "Problems of this kind all
   use the same two pieces", or fold it into that sentence.

10. **"document-term matrix" with no reminder (C, line 26).** It is used without a word of
    what it is; the link to `ml/week-02/09` sits ten lines higher on "term". Fix: "one row of
    the document-term matrix (one row per document, one column per word, each cell a count;
    [What real data looks like](...))".

11. **The formula is introduced as new though post 03 already wrote it (F, lines 80 to 91).**
    Post 03 line 131 gives $P(\text{word } i \mid c) = \frac{N_{ic} + 1}{N_c + T}$ and says the
    column still adds to 1. Line 143 here links back only at the end. Fix: open the section
    with "The smoothed share of [post 03] is written for text as ...", and cut line 137 to the
    sum, since post 03 gave the "still adds to 1" reason in words.

12. **"Problems of this kind all use the same two pieces" (line 178).** An absolute for what
    is usual (week 1 and 2 lesson). Fix: "Problems of this kind use the same two pieces".

## Sections in one line each

- A. Facts: clean; every number, the snippet and the figures check out.
- B. Missing: clean; all 20 kept questions, corrections and smaller items are in.
- C. Order of terms: finding 10 (and 1).
- D. The reader: finding 1; otherwise clear, no talking down, the HashSet / COUNT(DISTINCT)
  analogy is used once and helps.
- E. Site rules: finding 2. Four front matter fields, tokens only, no character drawing, no
  names, no dashes seen.
- F. Overlap: finding 11, small; the "smooth every count in practice" sentence repeats post
  03 line 368 in one sentence, acceptable.

## Unsure

- Line 102 explains the class's answer "four" for $N_c$ as counting the new sentence. That is
  a likely reading of the slip at 01:16:20, not one the transcript states.
- Whether the owner reads "A worked problem usually says whether to smooth" as an exam hint
  (finding 2); I think it is one, since it exists only because of the exam remark.
- Whether the week's convention for class marks is by order or by role (finding 5).
- The word count includes table cells and inline maths, so the real prose is a little under
  2,750.

## Fixes applied

Applied 2026-12-13. Each finding was checked against `transcript.md`, `topic-map.md` and posts 02 and 03 before the change.

1. Applied. "term" for a part of the sum is now "part": "Its first part is the Sports numerator ... the first part over the sum ... the second part over the same sum".
2. Applied. "A worked problem usually says whether to smooth" is deleted. Confirmed against 01:19:25: it was the exam remark in other words.
3. Nothing changed, as the finding says. The optional clause about "Dear Friend" was not added: post 03 already says it kept its class, and this post is over length.
4. Applied. The three displays now use the words: $P(\text{Sports} \mid d)$, $P(d \mid \text{Sports})$ and the sum for $P(d)$ with $\text{Not Sports}$. In words they overflowed at 320 (327, 296 and 350 px in 252), so each now puts its left side on a line of its own, with the factors below; all fit at 320. The sentence before them also uses the words, and "Write $S$ for Sports and $\text{NS}$ for Not Sports" moved to just before the first inline use of the letters. The long products, the prior table and the inline text keep $S$ and $\text{NS}$.
5. Applied, by role. Post 02 draws normal as a triangle and spam as a square; Sports is paired with spam, so Sports is now a square and Not Sports a triangle in figures `data`, `count`, `vocab` and `bars` (same sizes and centres as before). Captions and aria-labels name no shapes, so they did not change.
6. Applied: "It is the same rule as $\hat{Y}$ in that post, with $c$ for the class." after the explanation of $\hat{c}$ (the post linked just above).
7. Applied. The snippet is now one method, `score`, with the counts passed in (13 lines, two of them comments); the `train` method, the field declarations and the comments that repeated the prose are gone. One sentence after it says one pass over the training sentences fills a `HashMap` of counts per class and the `HashSet` vocabulary. Compiled and run on the five sentences: still prints -10.50 and -12.07. The longest line is 59 characters, so the block still scrolls inside itself at 320 (505 px in 278); the page does not.
8. Applied the three cuts named: the snippet (7), the species paragraph folded into one sentence (9), and the guess prompt before the bars. By my count (outside figures, code and display maths; tables and inline maths included) the prose was 2,613 words before the fixes and is 2,624 after: the cuts about offset the words that findings 4, 6, 10 and 11 add. The real prose, without table cells and inline maths, is a little under that. Cutting further would mean removing content the map keeps.
9. Applied. The species sentence now ends "The decision", after "Problems of this kind use the same two pieces"; the paragraph under "Where Naive Bayes stands today" is gone.
10. Applied as suggested: "one row of the document-term matrix (one row per document, one column per word, each cell a count; [What real data looks like](...))".
11. Applied. The section now opens "Each factor $P(t_i \mid c)$ is the smoothed share of [A zero count, and Laplace smoothing](...), written for text: ...". Line 137 is cut to "The $T$ below balances the 1 added above: for Sports the 14 counts add to 11, and" the sum. That short clause is kept because it answers the kept question at 01:27:50 (why something is added below). The closing line on $T = 4$ stays with its link.
12. Applied: "Problems of this kind use the same two pieces".

Checks after the fixes: figure-check has no "!" lines; plain-writing check flags only the questions of "Test yourself"; no em or en dashes; figure-geometry finds no problems at 375 and 320, light and dark; no display formula overflows at 320 and the page has no sideways scroll; `npm test` 26 of 27 pass, the one failure being links to week 3 posts not yet written (expected).
