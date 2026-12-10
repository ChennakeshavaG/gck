# Check of topic-map.md: ISM lecture 2 (2026-10-31)

Checked by reading the whole of `transcript.md` (00:00:03 to 02:00:17) against
`topic-map.md`, with the "Step 2: the topic map" and "Questions asked in the lecture"
sections of the `ln` skill as the standard, `terms.md`, the week 1 map and its check, and
the ML posts the map links to (`ml/week-02/07-data-and-iid`, `ml/week-03/04-finding-outliers`).
`slides.md` does not exist yet, so slides 15, 16, 17, 18, 37, 45, 48, 49 and 50 were read from
the pictures. No existing file was changed.

Result: 18 findings marked "must fix" (1 to 18), 28 marked "suggestion" (19 to 46). Every number the map states
is right except one (finding 10). See "Numbers recomputed" at the end.

## Must fix

### Coverage and time ranges

1. **01:26:14 to 01:26:49 is claimed by two posts.** Post 05 claims "01:19:42 to 01:28:38"
   and post 07 claims "01:26:14 to 01:26:49" (independence put off, and the student's
   remark at 01:26:47). Wording for post 05's first line: "Transcript 01:12:50 to
   01:17:17, 01:19:42 to 01:26:14, and 01:26:49 to 01:28:38. Slides 31 to 36, with 26 and
   29 looked back at."

2. **01:02:49 to 01:04:35 is claimed by two posts.** Post 01 takes "the question at
   01:02:49" (variance for 200 values, answered until 01:03:58), and post 04's range
   "01:02:38 to 01:12:50" contains it. Post 04's first heading (slide 23) starts at
   01:04:35. Wording for post 04: "Transcript 01:02:38 to 01:02:49 (the Session 2 deck
   opens) and 01:04:35 to 01:12:50, and the questions at 01:17:17 to 01:19:42 (a sample
   space with one element; the King Lear example). Slides 22 to 30." Wording for post 01:
   "and the question at 01:02:49 to 01:04:35 (variance for 200 values)".

3. **00:35:18 to 00:37:10 is in post 03's range, but its content is post 02's.** In that
   stretch the instructor starts slide 16, finds $n = 8$ and the $Q_1$ position $\frac94$
   ("4.5", then "2.5", then the class's 2.25, 00:35:28 to 00:36:44). Post 02 carries this as a
   correction ("the $Q_1$ position $9/4$ was said as 4.5, then 2.5, and is 2.25"), yet its
   range starts at 00:37:10. Only the reading of slide 16's printed lines (fences 5 and
   25) belongs to post 03. Wording for post 02: "Transcript 00:20:32 to 00:32:12 (five point
   summary, median position, quartile positions, IQR and QD), 00:35:18 to 00:45:18 (slide
   16: eight values, quartiles by interpolation), and 00:48:15 to 00:50:25 (why 12.25 and
   not 12.5)." Wording for post 03: "Transcript 00:32:12 to 00:35:18 (the plot, the fences,
   the question on 1.5), 00:45:18 to 00:48:15 ..., and 00:50:25 to 01:02:38 ... Post 03
   also reads slide 16's printed fences (00:35:28) for its correction."

4. **The task for the next class is in two places, and Course notes gives it the wrong
   time.** The task (find independent events that are mutually exclusive, and independent
   events that are not) is set at 01:58:14, inside post 07, and post 07's headings end
   with "the task set for the next class". Course notes says "01:59:35 to 02:00:17: the task
   set for the next class, and the close". From 01:59:35 there is only the close
   (independent events continue next time; the instructor has another class). Wording for
   Course notes: "01:59:35 to 02:00:17: the close; independent events continue in the next
   class. The task set at 01:58:14 is in post 07; the week page repeats it in one line."

### Content inside the stretches that the Headings do not carry

5. **Post 01: the instructor's answer to "variance or standard deviation in theory" is
   missing.** At 00:19:02 he answers with the Euclidean distance: squared differences
   summed, then a square root, $d(x, y) = \sqrt{\sum (x_i - y_i)^2}$; and a deviation of 4
   shows up as 16 once squared. The map keeps the question and has a correction ("more
   accurate"), but no heading carries the answer, and Euclidean distance is a course term
   (`ml/week-01/06-unsupervised-learning`). Add to post 01's Headings, after "the standard
   deviation as its square root": "why the root: the instructor's answer through the
   Euclidean distance (square, add, then root), and a deviation of 4 seen as 16 once
   squared"; and to Links: "`ml/week-01/06-unsupervised-learning` (Euclidean distance)".

6. **Post 02: the rule for equal neighbours is missing.** At 00:43:54 the instructor
   states a general point: when the two values either side of a position are equal, the
   median or quartile is that value, whatever the fraction (example: with 12 in both the
   2nd and 3rd places, $Q_1 = 12$); a student restates it. Practice problem Q.1 relies on it
   ($x_{(19)} = x_{(20)} = 57.8$, $x_{(58)} = x_{(59)} = 70.4$). Add to post 02's Headings,
   after the general rule: "when both neighbours are equal, the quartile is that value,
   whatever the fraction (00:43:54)".

7. **Post 03: practice problem Q.1 "in full" leaves out part (a) and (b).** The problem
   asks for the mean, standard deviation, variance and IQR, a box plot, and a comment on
   outliers (00:51:59). Slide 18 gives mean 64.89 dBA, standard deviation 7.80 dBA,
   variance 60.88 (dBA)$^2$, IQR 12.60 dBA and a box plot; the instructor says the mean is
   the sum over 77 and the rest is computed as already taught. The Headings carry only the
   quartiles and fences. Wording: "practice problem Q.1, noise levels of 77 office workers,
   in full: the tasks (a) to (c); mean 64.89, sample standard deviation 7.80 and sample
   variance 60.88 (dBA)$^2$ from slide 18, checked from the 77 values (sum 4996.3); positions
   19.5 and 58.5, $Q_1 = 57.8$, $Q_3 = 70.4$, $\text{IQR} = 12.6$; fences 38.9 and 89.3;
   minimum 55.3 and maximum 83.0 inside, no outliers; slide 18's box plot."

8. **Post 04: two examples the instructor gave himself are missing.** (a) At 01:04:53: a
   coin biased so that it always lands heads is not a random experiment, because the
   outcome is known. This is the idea the one-element sample space question (01:17:17)
   comes back to. (b) At 01:07:03 to 01:08:21: the event "getting 7 and 8" on one die
   cannot happen, so it is the null event, and the class gives its probability as 0. Add to
   post 04's Headings: after "a random experiment": "a coin that always lands heads is not
   one (01:04:53)"; after "the empty event": "the event 'a 7 or an 8' on one die is the null
   event, probability 0 (01:08:06)".

9. **Posts 05 and 06: explanations and an exam remark that the Headings do not carry.**
   - Post 05, 01:21:16: why an axiomatic definition is needed at all: events are sets, so a
     definition in terms of sets lets the results of set theory be used; an axiomatic
     approach assumes rules first and builds on them. And 01:27:24: the recap, with the
     remark that mathematics has several schools (the axiomatic one, and a "school of
     intuition"), and that axioms cannot be arbitrary: they must rest on what is true. Add
     to post 05's Headings: "why an axiomatic definition: events are sets, so set results
     apply (01:21:16); axioms are chosen to match what is true, not at will (01:27:24)".
   - Post 06, 01:34:59: why the four probabilities for "sum above 8" may simply be added:
     the events $X = 9, 10, 11, 12$ are mutually exclusive, so axiom 3 applies. 01:39:40: "at
     least one" means the union (a student said intersection). 01:45:32: the exam remark
     that a question may use wording such as "just as likely to be defective" without
     explaining it, and it means the two probabilities are equal. Add to post 06's
     Headings: in example 2, "why adding is allowed: the sums are mutually exclusive
     events (axiom 3)"; in example 3, "'at least one' is the union, not the intersection";
     in example 5, "the exam remark on wording: 'just as likely' means equal
     probabilities".

### Corrections

10. **Post 03's correction "slide 17 prints 76 values for a sample of 77" is wrong.** Read
    from `slides/slide-17.png`, the first row is 55.3 three times, 55.9 four times and 56.1
    six times: 13 values, not 12. The rows hold 13, 13, 13, 13, 13 and 12 values, 77 in all.
    From the 77 printed values: sum 4996.3, mean 64.887, sample variance 60.882, sample
    standard deviation 7.803, $x_{(19)} = x_{(20)} = 57.8$, $x_{(58)} = x_{(59)} = 70.4$, all
    matching slide 18. The transcript's note at 00:55:43 has the same miscount, so the
    writer must not take it from there either. Delete "slide 17 prints 76 values for a
    sample of 77 (a sixth 56.1 makes 77 and matches the slide's mean and standard
    deviation)" from post 03's corrections, and add under it: "slide 17 holds all 77 values
    (rows of 13, 13, 13, 13, 13 and 12); the transcript note at 00:55:43 that says 76 is a
    miscount".

11. **Post 03's correction "the 3 IQR fences were not explained in class" is wrong.** At
    00:45:22 to 00:46:23, answering "why 1.5", the instructor goes back to slide 15 and says
    that multiplying the IQR by 3 instead gives the limits for major outliers. He left
    them out only at 00:33:37, when he first explained the plot. The map's own heading "the
    wider fences at 3 IQR for major outliers" depends on that answer. Replace with: "the 3
    IQR fences were skipped when the plot was first explained (00:33:37) and explained in
    the answer on 1.5 (00:45:48)".

12. **Post 03: the whisker on slide 15 disagrees with the Library, and the map does not
    say so.** Slide 15 runs the whiskers out to Min and Max, past both pairs of fences, and
    the map's heading copies it ("the whiskers to the minimum and maximum"). `terms.md`
    (box plot, whisker, fence row) and `ml/week-03/04-finding-outliers` define the whisker
    as reaching the furthest value inside the fences, with values beyond drawn one by one.
    The transcript notes this at 00:33:37. Change the heading to "the whiskers: out to the
    furthest values inside the fences, and to the minimum and maximum only when there are
    no outliers" and add to Corrections: "slide 15 draws the whiskers to Min and Max beyond
    the fences; in the usual convention, and in `ml/week-03/04-finding-outliers`, a whisker
    stops at the furthest value inside the fences and any value beyond is drawn on its
    own."

13. **Post 07: three slide problems are not carried.** (a) Slide 49's first Venn picture
    under "Mutually Exclusive Event", labelled "A subset B", shows two overlapping ovals,
    while the caption under it says the events do not overlap (and "A subset B" is a third,
    different case). (b) Slide 50's red ink $A \cap B = \varnothing$, $P(A \cap B) = 0$,
    $= P(A)P(B)$ belongs to the answer to the student at 01:58:59, not to Example 7, whose
    events share $(2, 2)$. (c) Example 7 was on screen from 01:58:08 but not worked in class;
    its working comes from the slide. Add to post 07's corrections: "slide 49's first
    mutually exclusive Venn picture, labelled 'A subset B', draws the two events
    overlapping; redraw it with the circles apart. The ink on slide 50 ($A \cap B =
    \varnothing$) belongs to the answer at 01:58:59, not to Example 7, whose events share
    $(2, 2)$. Example 7 was not worked aloud; its working is the slide's." Also change the
    heading to "example 7 (from the slide, not worked in class)".

14. **Post 05: the correction on classical and empirical probability is not quite right,
    one slip is missing, and an added line contradicts itself.**
    - "They agree only in the long run" holds only when the outcomes really are equally
      likely. The law of large numbers takes the empirical fraction to the true
      probability; the classical count equals the true probability only for a fair coin
      or die. That is the very point of the map's loaded-die example.
    - The instructor also says "these are all true probabilities, defined in different
      terms" (01:20:50), and in the recap (01:27:24) he pairs "the true probability" with
      the classical approach. Neither is in the map. The classmate's answer he accepts
      (true probability is theoretical, empirical is experimental) is close but not exact
      (I disagree here with the transcript note at 01:20:50, which calls it "the correct
      one"): the true probability is the actual chance of the event, which a model or
      count may or may not give.
    - "Added beyond the lecture: one fair-die example where classical counting fails (a
      loaded die)" names a fair die and a loaded die at once.
    Wording for post 05's Corrections: "classical and empirical were called 'one and the
    same' (01:12:50, 01:19:58), and 'these are all true probabilities' (01:20:50): the
    classical count assumes equally likely outcomes and needs no trials; the empirical
    value is a frequency from trials run; the law of large numbers takes the empirical
    value to the true probability, the event's actual chance, and the classical count
    equals that only when the outcomes really are equally likely." Wording for Added: "one
    loaded-die example, where counting faces gives the wrong answer and only the empirical
    or axiomatic view works." Change the kept question to "what true probability is (the
    classmate's answer, theoretical against experimental, made exact)".

15. **Post 01: the reason given for Learning Check (b) is half right.** The map says the
    slide's True holds because "a sample rarely holds the population's extremes, which is
    also why $n - 1$ is used". The first part is the intuition (and the textbook's own).
    The $n - 1$ itself comes from something else: deviations are measured from the
    sample's own mean $\bar{x}$, which sits closer to the sample's values than $\mu$ does,
    so $\sum (x_i - \bar{x})^2$ is on average $(n - 1)\sigma^2$, not $n\sigma^2$ (the
    transcript note at 00:12:51 gives this). "Systematically" also holds only on average:
    one sample can spread more than the population, which is the instructor's own caution
    at 00:17:20. Wording: "Learning Check (b) ... the post gives the slide's answer, True on
    average: a sample seldom holds the population's extremes, and its deviations are
    measured from its own mean, which makes them smaller on average; dividing by $n - 1$
    instead of $n$ makes up exactly for the second. The instructor's caution holds for a
    single sample, which can spread more than the population."

16. **Post 01: a missing correction at 00:02:42.** Listing the four measures of
    variability, the instructor describes the quartile deviation as "the first quartile and
    the third quartile are computed and their difference is taken". That difference is the
    interquartile range; the quartile deviation is half of it, as he says himself at
    00:29:40. The transcript has no note here. Add to post 01's Corrections: "at 00:02:42
    the quartile deviation was described as $Q_3 - Q_1$; that is the interquartile range,
    and the quartile deviation is half of it (post 02)."

### Terms

17. **Range, and the deviation from the mean, were defined in week 1, so post 01 reminds
    them.** The week 1 map defines "measure of variability (dispersion, spread), range" in
    week 1 post 05, with the two groups' ranges 6 and 14 worked there ("Added beyond") and
    drawn as range bars. It defines "deviation from the mean" in week 1 post 02, which is
    slide 05's "deviation score". The week 2 table puts "range" and "deviation score" as
    defined in 01, so each would be defined twice. Wording for the rows:
    "| measure of variability, range (both from week 1 post 05) | reminded in 01 |" and
    "| deviation score (the slide's name for week 1 post 02's deviation from the mean), sum
    of squares (SS) | 01 (SS is new) |". Add week 1 post 05's range bars to post 01's
    Links, so the post builds on that figure rather than redrawing it.

18. **Probability is not new to the Library.** The map says "Probability has no post yet
    anywhere in the Library. Posts 04 to 07 are its first." But
    `ml/week-02/07-data-and-iid` already explains independent events with the product rule
    $P(A \text{ and } B) = P(A) \times P(B)$, on a 6 by 6 grid of two dice (its figure
    `iid-dice`), uses "event" and $P(A)$, and explains the law of large numbers. `terms.md`
    has only "IID" and "distribution" from that post, so the gap is in `terms.md` too.
    Wording for "What the Library already holds": "Probability has no full post yet.
    `ml/week-02/07-data-and-iid` used events, $P(A)$, independence with the product rule
    (two dice, as a 6 by 6 grid) and the law of large numbers, informally, to explain IID.
    Posts 04 to 07 give them properly, and posts 05 and 07 say so and link back." Rows:
    "| law of large numbers (first used in `ml/week-02/07`), true probability | 05 |" and
    "| independent events (first used in `ml/week-02/07`), dependent events | 07 |". Add
    `ml/week-02/07-data-and-iid` to post 05's Links (law of large numbers) and to post 06's
    Visuals (its two-dice grid is the same 36 cells). At handover, `terms.md` gets rows for
    both.

## Suggestions

### Coverage and slides

19. **Calculators: the time is off.** Course notes says "around 01:02"; the question is
    at 01:01:20.

20. **"Explain the quartiles a little more" (00:32:12) is listed under post 02 but falls
    in post 03's range,** and the instructor answers with the box plot on slide 15 (min,
    $Q_1$, median, $Q_3$, max, the box as the IQR). It reads better as the opening of post
    03, or post 02 should say it takes it from 03's stretch.

21. **Remarks on what comes later belong on the week page.** The unbiased estimate will be
    studied later (00:12:51); the King Lear kind of example comes in later classes
    (01:19:18); independent events in depth next class (01:42:23, 01:51:53); what MFML and
    ISM teach are the calculations behind library functions, done by Python in practice
    (01:03:58). Course notes could list them in one line each.

22. **The claim at 01:00:18 that outliers also appear in "the mathematics foundation"
    course.** MFML so far is linear algebra; outliers are in the ML course
    (`ml/week-03/04-finding-outliers`). The post should not repeat the claim; it can say
    the ML course has the same rule.

23. **Slide 2 and slide 9 carry ideas the map does not use.** Slide 2 gives two purposes of
    a measure of variability (to describe the distribution, and to say how well the
    centre represents it), beside two bell curves. Slide 9 says the goal of inferential
    statistics is to judge a population from a sample, and that a sample computed like a
    population gives a biased estimate. Both fit post 01's first and last headings.

24. **Post 06's range ends at 01:51:53, the same second the instructor says example 5's
    three events are mutually exclusive.** Say that line is post 06's, so post 07 starts at
    "he moves to independent events".

### Content inside the stretches

25. **Post 01, smaller items.** The four measures as the instructor lists them (range,
    variance, standard deviation, quartile deviation, 00:02:42); his remark that a large
    range signals something wrong in the data (00:05:14); that the slide's data are taken as
    a sample because it divides by $n - 1$ (00:09:09); that covariance is also divided by
    $n - 1$ for a sample (00:12:51). And state the mean absolute deviation the map adds:
    $\frac{12}{5} = 2.4$ for the five scores.

26. **Post 01 is probably the longest post.** Recap, range, deviation, variance, standard
    deviation, two groups worked in full, population and sample, Learning Check, slide 12
    and four questions, built picture first. If it runs past 2,500 words, a natural cut is
    after group 2: "range, variance and standard deviation" and "population or sample: $N$
    or $n - 1$, and the Learning Check".

27. **Post 02: the textbook remark is in the lecture, not beyond it.** At 00:37:10 the
    instructor says people work quartiles in two ways and he follows the textbook. Move it
    from "Added beyond the lecture" into the Headings, with the lecture 1 reference kept.

28. **Post 02, for the owner's question about the ML post's rule.** It is answered:
    `ml/week-03/04-finding-outliers` takes the median of each half in its worked example,
    and its note names the $(n + 1)/4$ rule and the default of NumPy and `QUARTILE.INC`.
    On slide 14's nine values the halves rule gives the same 12.5 and 17.5; NumPy's default
    (position $1 + p(n - 1)$) gives $Q_1 = 13$, $Q_3 = 17$, IQR 4. On slide 16's eight values
    the halves rule gives 12.5 and 17, and NumPy gives 12.75 and 17. Post 02 can show one
    of these side by side.

29. **Post 02: the class's wrong guesses at the median formula** ($\frac{n-1}{2}$ and
    $n + \frac{n+1}{2}$, 00:22:28 and 00:23:24) are a misconception worth one line: check a
    formula on 9 values, where the answer must be 5.

30. **Post 02: small items from slide 14.** Its other name for the IQR, the mid-spread; and
    state QD = 2.5 for slide 14's values beside IQR = 5.

31. **Post 03: the instructor's answer on 1.5 has more in it.** A larger multiplier moves
    the fences out, so fewer values are flagged ("include more of my data", after he
    first says decrease); 3 gives major outliers; he also says one could use 4, which is not
    a standard choice (00:45:22 to 00:46:23). The post should give the direction plainly and
    call 4 an illustration.

32. **Post 03: slide 15 is not drawn to scale.** Its 1.5 IQR marks sit about a third of a
    box width from the box, where they should be one and a half box widths out. The map's
    redrawn number line should be to scale.

33. **Post 03: the 2.7 standard deviations and "7 in 1,000" are already in
    `ml/week-03/04-finding-outliers`.** Link to it rather than add it as new. (Checked:
    $0.6745 + 1.5 \times 1.349 = 2.698$, and outside $\pm 2.698\sigma$ lies about 0.70% of
    a normal distribution.)

34. **Post 03: the follow-up at 01:01:40.** The student checks that "lower fence" by
    default always means $Q_1 - 1.5\,\text{IQR}$ and the instructor says yes. Keep it with
    the question on the name, and add mild and extreme outlier to the terms (finding 44).

35. **Post 03: "normalise" in the answer at 00:50:39.** The instructor lists identifying
    outliers, normalising and reducing noise as pre-processing steps. Link
    `ml/week-03/02-data-pre-processing-the-whole-picture`, and note in one clause that the
    ML course uses "normalization" for min-max scaling (week 1 check, finding 2).

36. **Post 03 is also long:** the plot, two pairs of fences, slide 16, Q.1 with 77 values
    in full, Q.2 worked as a self-test, and Q.5. Q.2's worked answer could sit closed under
    Answers, and Q.5 be one line.

37. **Post 04, smaller items.** The coin's sample space $\{H, T\}$ (01:06:00); the slides'
    other random experiments (a card from a deck, three phone calls classed voice or data,
    students listening, a waveform over a channel); the class's mutually exclusive pair odd
    and even, and the instructor's pairs that are not ($\{1, 2, 3, 4\}$ with $\{4, 5, 6\}$, and
    with $\{3, 4, 5, 6\}$, 01:12:08).

38. **Post 04: wording of the null event example.** The set $\{7, 8\}$ is not a subset of
    $S = \{1, \dots, 6\}$; the event "a 7 or an 8" is the set of outcomes of $S$ that are 7 or
    8, which is $\varnothing$. Say it that way.

39. **Post 05, smaller items.** Slide 32 calls the empirical approach the second kind of
    "objective probability"; the instructor says its formula matters less than the law of
    large numbers (01:15:20); five tosses of a fair coin may all be heads (01:16:25), which
    is the coin demo's starting point. "Why the overlap is subtracted" was not explained in
    class (he only showed it reduces to axiom 3), so it belongs under "Added beyond".
    Add one line that axiom 3 extends to any number of mutually exclusive events by
    applying it again; post 06 needs this for four sums and for four outcomes adding to 1.

40. **Post 06: the letter $S$ means three things.** It is the sample space (posts 04, 05,
    and $P(S) = 1$), then "passes statistics" in example 3, then "too small" in example 5,
    where $P(S) + P(L) + P(M) = 1$ looks like an axiom misread. The post should keep the
    slide's letters but say so, or rename (for example $St$ and $Ma$); the owner's call.

41. **Post 06, smaller items.**
    - "The slide for (b) lists its fractions in the opposite order" is example 2(b), slide
      41, not example 1(b). Say "example 2(b)".
    - Example 4 reads "45% of them invest in the stock market", which could be read as 45%
      of the annuity investors (both would then be $0.75 \times 0.45 = 0.3375$). The slide's
      answer takes 45% of all investors. One line in the post.
    - Slide 48 writes $P(X \ge 2010) = P(L)$ though $L$ was "longer than 2010"; harmless for
      a continuous length, worth a clause (the transcript note at 01:51:53 says so).
    - Why 36: the instructor pairs each face of the first die with all six of the second
      (01:32:29, ink on slide 40). The grid visual shows it; say it.
    - The deck goes from example 5 to example 7 (slide 50); example 6 was not shown. Post
      07 can call it "the slide's example 7" so no reader looks for a sixth.
    - Example 5(b) was said aloud as "1 minus 0.005"; only the 0.995 was not. "Not finished
      aloud" is a little strong for 5(b).

42. **Post 07, smaller items.** The instructor's warning that students confuse mutually
    exclusive with independent (01:53:08), and his point that independence is decided by
    the formula, not by reasoning about the events (01:54:11). The ink on slide 37 is
    readable apart from a few strokes in the bottom left ("A B - 2"); change "faint ink on
    slide 37 could not be read" to "a few strokes at the bottom left of slide 37 fit
    neither example". Give the task's answers under Answers: an independent and mutually
    exclusive pair needs an event of probability 0 (the empty event with any event); the
    map's own even and $\{1, 2\}$ pair answers the second half. And one clause that a Venn
    picture cannot show independence: overlap is needed when both probabilities are
    positive, but only the size of the overlap decides it.

### Terms

43. **"Independent" and "dependent" now have a third meaning in the course.** `terms.md`
    has "dependent, independent variable" (`ml/week-03/09`) and "linearly independent,
    dependent" (`mfml/week-02/04`). Post 07 should say in one clause that independent events
    are a third sense, as week 1 did for "symmetric".

44. **Terms used but missing from the table.**
    - Euclidean distance (ml), reminded in 01 (finding 5).
    - unbiased estimate, named in 01 and taught later; `terms.md`'s "biased sample" is a
      different idea, worth one clause.
    - mean absolute deviation, named in 01.
    - mild outlier, extreme outlier (beside major outlier and inner and outer fences), 03.
    - Venn diagram, 04 (used in 04 to 07).
    - data pre-processing (ml), reminded in 03.
    - distribution (ml), if post 04 links to `ml/week-02/07` for it.
    - real limits (slide 03), if post 01 keeps the correction.

45. **Two rows that should point to what the reader has seen.** "five point summary": `ml/week-03/04-finding-outliers`
    already names the five-number summary, so mark it "(named in ml)". "sum of squares
    (SS)": the reader has the sum of squared errors (SSE, `ml/week-01/06`); one clause on
    how they differ (deviations from the mean, against distances to a centroid or errors of
    a fit).

### Order and split

46. **Order is sound.** Nothing is used before the post that explains it, apart from the
    quartile deviation named in post 01's list of measures (defined in 02, fine as a
    named-ahead term) and axiom 3 for more than two events (finding 39). Posts 04 and 07 are
    the smallest (about 10 and 8 minutes of lecture), but post 04 is definition-heavy with
    a demo and post 07 gains example 7, the comparison table and an independent pair, so
    both should reach about 2,000 words. Posts 01 and 03 are the ones at risk of running
    long (findings 26 and 36). The owner's question on post 06 stands.

## Questions: all accounted for

Every `[Q]` in the transcript was matched to the map. All statistics and probability
questions are kept under a post that covers their time, except the placement noted in
finding 20 (00:32:12) and the double claim in finding 2 (01:02:49). 01:00:42 repeats the
question at 00:58:50 and needs no line of its own. Calculators (01:01:20) is in Course notes.
The two unheard ones (00:14:09, 01:00:59) are under Left out.

## Numbers recomputed

All right unless marked.

- Post 01: range $7 - 2 = 5$; with 25, $25 - 2 = 23$; $\frac{30}{5} = 6$; deviations
  $-5, -1, 1, 2, 3$, sum 0; group 1 $SS = 44$, $\sqrt{44/8} = \sqrt{5.5} = 2.345$; group 2
  $SS = 134$, $\sqrt{134/8} = \sqrt{16.75} = 4.093$, the 15 gives $10^2 = 100$; ranges 6 and
  14; $\sqrt{44}/8 = 6.633/8 = 0.829$; real limits $7.5 - 1.5 = 6$; Learning Check (a)
  $24/3 = 8$.
- Post 02: positions $\frac{10}{4} = 2.5$ and $\frac{30}{4} = 7.5$, $Q_1 = 12.5$,
  $Q_3 = 17.5$, IQR 5, QD 2.5; eight values: $\frac94 = 2.25$, $Q_1 = 12 + 0.25 = 12.25$,
  $\frac{27}{4} = 6.75$, $Q_3 = 17$, IQR 4.75; $\frac{25}{4} = 6.25$; 12 and 14 give 12.5;
  positions $\frac{k(n+1)}{4}$ end in 0, .25, .5 or .75.
- Post 03: $1.5 \times 4.75 = 7.125$, fences 5.125 and 24.125; slide 16's 5 and 25 from
  $12.5 \mp 7.5$ and $17.5 + 7.5$; Q.1 positions 19.5 and 58.5, $Q_1 = 57.8$, $Q_3 = 70.4$,
  IQR 12.6, $1.5 \times 12.6 = 18.9$, fences 38.9 and 89.3; range 27.7; variance 60.88.
  **Wrong: "slide 17 prints 76 values"; it prints 77 (finding 10).**
- Post 05: $\frac36$, $\frac46$.
- Post 06: example 1 sums 1.00, 1.02, 1.00 (with $-0.06$), $\frac{15}{16}$, and (e)
  $\frac{45 + 12 + 24 + 16}{72} = \frac{97}{72}$; two dice $\frac{4+3+2+1}{36} = \frac{10}{36}$
  twice, $1 - \frac{6 + 2}{36} = \frac{28}{36} = \frac79$, the long sum without $P(12)$ is
  $\frac{27}{36}$; the 36 counts add to 36; example 3 $\frac{30 + 20 - 36}{45} = \frac{14}{45}$;
  example 4 $1.20 - 0.85 = 0.35$; example 5 $2x = 0.01$, $x = 0.005$, $0.995$.
- Post 07: $\frac56 \cdot \frac12 = \frac{5}{12}$ against $\frac26 = \frac{4}{12}$;
  $\frac46 \cdot \frac36 = \frac13$ against $\frac16$; example 7 $\frac{3}{36} \cdot
  \frac{9}{36} = \frac{1}{48}$ against $\frac{1}{36}$; even with $\{1, 2\}$:
  $\frac12 \cdot \frac13 = \frac16 = P\{2\}$, independent.

## Unsure

- Finding 15 is a judgment on how strictly to word the reason; the slide's True and the
  textbook's intuition stand either way.
- Finding 14: I disagree with the transcript note that the classmate's answer at 01:20:50
  is fully correct; another checker might accept it as close enough.
- Finding 22: the instructor may have meant the ML course; the recording says
  "foundation".
- Finding 41, example 4: the slide's reading (45% of all investors) is the textbook's
  intended one; the other reading is only a risk for the reader.
