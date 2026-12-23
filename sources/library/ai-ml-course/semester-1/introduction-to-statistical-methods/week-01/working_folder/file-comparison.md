# Files compared with the posts: ISM week 1

Compared with posts 01 to 06 of week 1 and posts 01 to 03 of week 2 as they stood on
2026-12-23. Later weeks' posts (3 to 5) were searched before anything was called missing.

## Files read

- `slides-annotated.pdf`, 95 pages, the Session 1 deck with ink. Pages 1 to 44 are week 1's
  lecture. Pages 45 to 95 (spread, quartiles, box plots, practice) were taught in lecture 2,
  so most items below belong in week 2's posts.

## Missing

- **P67, coefficient of skewness (ink). `must`.** Sk = (mean - mode) / SD. Positive: tail to
  the right. Negative: tail to the left. Zero: the three measures agree. By the empirical
  relation Mode = 3 Median - 2 Mean it is also 3(mean - median) / SD. Week-01/05 names the
  sample skewness and its cubed deviations, and never gives this formula. Worked case, the
  server failures: mean 63/13 = 4.846, mode 3, sample SD 6.619, so Sk = 1.846/6.619 = 0.279, right-skewed. Caution: group 2 (mean = median =
  mode = 5) gives 0 though it is not symmetric. Put it in week-02/01, after the standard
  deviation, with a link from week-01/05.
- **P43, coefficient of variation. `must`.** Listed as the fifth measure of dispersion.
  CV = SD / mean x 100 percent. It has no unit, so it compares spreads of data in different
  units or with different means. Needs a ratio scale and a mean that is not 0. Group 1:
  2.345 / 5 = 46.9 percent. Group 2: 4.093 / 5 = 81.9 percent. Week-01/02 has only the words
  "the standard deviation divided by the mean". Put it in week-02/01.
- **P45, P48 to P52, degrees of freedom. `must`.** The number of values free to vary once a
  condition holds. a + b = 80: choose a = 55 and b must be 25, so 2 - 1 = 1. a + b + c = 100:
  choose 45 and 35 and the third must be 20, so 3 - 1 = 2. With n = 10 and mean 25 the total
  is 250; nine values are free and the tenth is fixed, so 9. The deviations from the sample
  mean add to 0, which is one condition, so the sample variance has n - 1 degrees of freedom.
  Week-02/01 explains n - 1 by bias and never uses the term. Add it beside that explanation.
- P9, P13, P16, P17, proportion. `small`. For qualitative data the summary is a proportion: a
  ratio whose top is part of its bottom. 7 defective chips of 70 is 0.1; 9 survivors of 12 is
  0.75. The ink pairs nominal with mode or proportion, and ordinal with median. A pain score
  of 0, 1, 2, 3 is ordinal though written in digits. Week-01/01 or 03.
- P8, P10. `small`. A variable changes from person to person, place to place or time to time;
  a derived variable is worked out from basic ones. Week-01/01.
- P45, P47. `small`. Other names: mean squared deviation (MSD) for the variance, root mean
  square deviation (RMSD) for the standard deviation. Week-02/01.
- P76, P77, P87. `small`. For normal data IQR = 1.349 SD (quartiles 0.6745 SD either side of the
  mean), fences 2.698 SD either side, 99.3 percent inside. Share of bad values each measure
  survives: SD none, IQR 25 percent, median 50 percent. Week-02/03 has only the 2.7 and the
  7 in 1,000.
- P83. `small`. Cautions: with fewer than about 20 values quartiles are unstable; heavy skew
  flags good values (take logs first); a box plot hides two peaks; fences on one column miss
  a row that is odd only in combination. Week-02/03.

## Differs

- **P78 to P82, quartile rule. The one sentence to change.** Week-02/02 says "This subject
  follows the position rule of its textbook". The deck uses that rule on P74 and the median
  of halves in its latency example. Both can appear, so say so and work the example:
  12, 15, 18, 19, 21, 22, 24, 25, 27, 29, 31, 65.
  - Halves (the deck's answer): Q1 18.5, Q2 23, Q3 28, IQR 9.5, fences 4.25 and 42.25, upper
    outer fence 56.5. 65 is an extreme outlier; whiskers 12 and 31.
  - Position rule: Q1 18.25, Q3 28.5, IQR 10.25, fences 2.875 and 43.875, upper outer fence
    59.25. Same verdict.
- P81 ink: upper fence 42.5. Wrong; it is 42.25, as P82 has it.
- P44 ink: range as minimum minus maximum (2 - 8, 1 - 15). Wrong order; the posts' 6 and 14
  are right.
- P75: takes minimum and maximum of the five numbers inside the fences. P73 and the post use
  all the data; the post is right. Whisker ends are the values inside the fences.
- P84, P85: whiskers to the minimum and maximum. P77, P82 and the post stop them at the
  furthest value inside the fences; the post is right.
- P86: eight values with fences 5 and 25. The post's 5.125 and 24.125 are right.
- P37: median for every scale. P13's ink and the post agree that nominal data has none.
- P14: puts interval and ratio only under continuous, and calls discrete "finite". The post
  already corrects both.
- P9: calls 924 females per 1,000 males a proportion. It is a ratio; the proportion of
  females would be 924/1924 = 0.480. Do not copy the 924 without a source.
- P34: "two weeks" with 13 values. The post says 13 days, which is right.

No wrong statement was found in week 1's posts.

## Settled questions

- "The lecturer shared no slides" is out of date: this deck is the source.
- No repeated value: P27 calls the mode ill-defined. "No mode" can stay.
- The list of server failures has 13 values, as the post says.
- The median cannot be found for nominal data: P13's ink agrees with the post.

## Still open

- The question at 1:38:09, which cannot be made out.
- Handout items 3.1.1 and 3.1.2, the number of quizzes and assignments, and the lectures that
  hold time series. P5 lists quizzes 10 and assignments 10 percent, which with 30 and 40 make
  90, so the week page's 2 x 5 + 2 x 10 + 30 + 40 = 100 is the consistent reading.
- The "added beyond the class" list. The deck neither supports nor contradicts it.

## Extra practice

- P93 Q3, battery life 300, 180, 85, 170, 380, 460, 260, 35, 380, 120, 110, 240: position rule
  35, 112.5, 210, 360, 460 (halves: Q1 115, Q3 340). No outliers.
- P93 Q4, twenty scores 82, 45, 64, 80, 82, 74, 79, 80, 80, 78, 80, 80, 48, 73, 80, 79, 81, 70,
  78, 73: 45, 73, 79, 80, 82, IQR 7, fences 62.5 and 90.5. 45 and 48 are below the outer fence
  52, so both are extreme. The two rules agree. Good for left skew too.
- P22, P25, heights 165, 170, 162, 158, 155: mean 162, deviations 3, 8, 0, -4, -7. With 130, 170
  and 180 added: mean 161.25, median 163.5 (sort first), mode 170.
- P29, the same with 130 changed to 180: two modes, 170 and 180.
- P92 Q2 and P94 Q5 are already worked in week-02/03.
