# Check: 03-data-features-and-labels.md

Post: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels.md`
Checked 2026-12-19 against topic-map.md (section 03), transcript.md 01:17:39 to 01:27:57,
02:13:16 and 02:16:24 to 02:18:28, slides.md 29, 30, 38, 39, 40, and the other four posts
of the week. `figure-check.py` was also run on the post. All 13 links resolve.

Line numbers are the post's.

## A. Facts

1. **Lines 46 and 50, and Test yourself 1: $d = 3$ against "a matrix of $N$ by $d$
   numbers".** Line 46 says $X$ is a matrix of numbers with $d = 3$ columns. Line 50 then
   says location must be encoded as one 0 or 1 column per kind of area. With Urban,
   Suburban and Rural that gives three columns, so the $X$ a model actually reads has
   5 columns, not 3. The same applies to answer 1 ($d = 4$ with city still a word). Both
   counts are right as counts of recorded features, but the post never says so, and a
   careful reader will notice that the numeric matrix and $d$ disagree.
   Fix: add one sentence after line 50, "Encoding changes the count: location becomes
   three 0 or 1 columns, so the matrix a model reads has 5 columns", and in answer 1 add
   "(more once city is encoded, one column per city)".

2. **Line 103: "a supervised model estimates the chance of each label once the features
   are known, $P(y \mid x)$".** This holds for a classifier that gives probabilities
   (logistic regression, a network ending in a sigmoid or softmax). It is loose for
   supervised learning as a whole: a regression model such as linear regression usually
   estimates the average $y$ for given features, not a chance per value, and some
   classifiers output only a class. The slide (39) says it of all supervised learning,
   and the writer's rewording is an improvement, but it still claims too much.
   Fix: "A classifier that gives probabilities estimates the chance of each label once
   the features are known, $P(y \mid x)$ ...; a regression model usually estimates the
   average label for those features."

3. **Line 61: tokens are "usually words".** For the networks of this course (RNNs,
   transformers) text is usually cut into pieces of words (subword tokens), so "usually
   words" is dated. It matches the ML post the line links to, so it is minor.
   Fix: "usually words or pieces of words".

4. Checked and correct, no change needed:
   - The writer's corrections: the ID column is not a feature (line 38) is right, and
     agrees with the ML post `week-01/01-what-machine-learning-is` ("only names the
     row"); the slide and the transcript (02:13:16) list ID among the features. A count
     is regression (line 114, answer 3e) is right: counts are amounts and are modelled
     by regression (Poisson regression among others), and slide 40 says "how many".
     Fields and columns (line 27): every Java object keeps all its fields with their
     declared types, and a record's fields are also final; correct.
   - Java snippet (lines 22 to 24): valid Java 16 or later; `350_000` is a valid `int`.
   - $224 \times 224 = 50{,}176$ and $\times 3 = 150{,}528$ (line 72). Answer 2:
     $32 \times 32 \times 3 = 3{,}072$, $28 \times 28 = 784$.
   - "I love to learn deep learning" is six tokens (line 61, figure `features`).
   - Answer 1: 12,000 rows, features age, income, loan amount, city, target repaid,
     binary. Answer 3: (a) multi-class, (b) multi-label, (c) regression, (d) binary,
     (e) regression. All right.
   - Figure `houses`: the four rows match slide 30's first four rows; the features
     bracket (x 67 to 237) covers Bedrooms to Sq ft and leaves out ID; the tinted target
     covers Price; $N = 4$, $d = 3$ match line 46.
   - Figure `features`: the 4 by 4 grid (rows 1110, 0010, 0100, 0100) is a 7, and the
     flattened row of 16 cells repeats it in order.
   - Figure `pixels`: the values 225 and over sit at (1,1), (1,2), (1,3), (2,3), (3,2),
     (4,2), which is the same 7, as line 70 says.
   - Figure `outputs`: scale 200K to 700K over x 20 to 280 is 0.52 units per 1K, so
     347.5K sits at $20 + 147.5 \times 0.52 = 96.7$, as drawn; 11 ticks at 50K steps.
     Binary 1 of 2, multi-class 1 of 4, multi-label 3 of 4, as the caption says.
   - Line 133: tagging, parsing, speech recognition, text to speech and translation are
     five tasks, "the last five".

## B. Missing

Clean. Every point of the transcript ranges and of slides 29, 30, 38, 39 and 40 is in the
post: schema and entity, the student table, instance, the object and constraint analogy,
"not only tabular data", tokens, pixels, 224 by 224, inputs to training to output, the
need for numbers, bias in the data, $\mathcal{D} = \{X, t\}$, dimensionality, the three
kinds of learning with the slide's examples (GAN for synthetic data), slide 39's diagram
and the supervisor idea, continuous against discrete, and slide 40's task list. The
topic map's additions (three colour channels, multi-label in one line) are both there.
The topic map lists no kept question for this post.

## C. Order of terms

Clean. Every term is explained where it first appears or has a reminder and link
(token, conditional probability, encoding, clustering, GAN, agent and reward, the
recurrent networks and transformers linked to post 02).

## D. The reader

1. **Line 7: "Most names for the parts of a data set come from the Machine Learning
   subject and get a short reminder here. The new part is what a feature is in text and
   in images."** This is talk about the post itself, which the writer brief rules out.
   Fix: drop the two sentences, or fold the point into the first sentence ("...; in text
   and images a feature is a word or a pixel").

2. **Figure `outputs`, the ring at 347.5K.** The number appears nowhere in the prose, so
   a reader may look for where it came from. Fix: say in the caption "a predicted price,
   347.5K", or use a round value.

3. Length: 2,645 words of prose against the brief's 2,000 to 2,500. Mild; line 94 (one
   paragraph on unsupervised learning, GAN and reinforcement learning) is the easiest
   place to trim.

## E. Site rules

Clean. Three front matter fields; no hex colour or font size in any figure (only
`fill-opacity` and `stroke-width`, as in post 01); no drawing with characters; no tall
formula in a sentence; no text block; no mention of the lecture, instructor, class or
slides; no names; every link uses a week's file name or an existing earlier post.

## G. Visuals

1. **Figure `pixels`: the 7 cannot be seen.** Every cell has the same surface fill; only
   the six bright values are set in full-contrast text. Line 70 says "the bright pixels
   ... draw a 7", but the reader has to read sixteen numbers to find it. Fix: tint the
   cells of 225 and over (accent fill at low opacity, or `var(--fg)` at an opacity from
   the value) so the 7 shows at a glance.

2. **Figures `features` and `pixels` draw the same 7 with opposite shading.** In
   `features` the 7 is dark squares (`var(--fg)` at 0.75), which in light theme reads as
   dark pixels, while line 63 says 255 is white and `pixels` makes the 7 from the high
   values. A reader comparing the two may think the high numbers are the dark squares.
   Fix: give both figures one convention (for example accent tint for "bright"), or say
   in the `features` caption that the dark squares are the bright pixels.

3. Figure `features`: the labels "house: 3 features" (17 characters) and "sentence: 6
   tokens" (18) are over the 16-character aim. Fix: "house: 3" / "sentence: 6", with the
   noun in the caption, or "6 tokens" alone.

4. Figure `pixels`: three-digit numbers (about 20 units) in 29-unit cells leave about
   4.5 units each side, under the 6-unit room the visuals skill asks for. Fix: cells of
   32 units (the grid still fits in 130 units).

5. `figure-check.py` counts 16 word labels in `houses` and 17 in `outputs`, over the
   house limit of 14. In `houses` most are cell values of a drawn table, and in
   `outputs` all are single words, which the skill allows to bend. Not a fix, noted.

Each other idea is shown before it is told, and every figure keeps to one idea. All
figures are 300 wide, so labels render at 11.2 px at 375 and 9.2 px at 320, with no
sideways scroll.

## F. Overlap

1. **Figure `supervised` repeats post 04's figure `pipeline`.** Both show training data
   going into training, a model coming out, and a new input turned into an output. 04's
   adds the loss function. Fix: keep one; since slide 39 belongs to this post, either
   keep `supervised` here and have 04 start from its loss box, or drop `supervised` and
   link to 04's figure. Owner's call.

2. **A typical table's width disagrees with post 05.** Here: "tens to hundreds" columns
   (line 77, line 140). Post 05 line 20: "200 to 500 columns", and its figure: "about 300
   columns". Fix: use one figure in both posts ("tens to hundreds" is the topic map's).

3. **What a feature is in text differs from post 05.** Here each word (token) of a
   sentence is a feature, so the count changes with the sentence (line 61). Post 05
   line 20 says "each distinct word is one", which is the vocabulary (document-term)
   view. Both exist, but side by side they read as a contradiction. Fix: align post 05
   to this post's wording, or add one line here naming both views.

4. Line 82 ("which pixels together make the tail of a cat ...") repeats post 05 line 29
   almost word for word. Short, and it links there; acceptable.

## Unsure

- Whether GAN belongs under unsupervised learning: slide 38 puts it there and it is the
  usual grouping, but some books call generative modelling its own kind. Left as is.
- "This course", "a later course" and "next semester" (lines 7, 61, 94, 133) describe
  the course plan, not its administration; I took them as allowed, as post 01 does the
  same.
- The figure `houses` redraws 4 of slide 30's 8 rows; I took that as fine, since the
  numbers ($N = 4$) follow the figure.
- Line 46 says the ML subject "counts columns with $p$". Several ML posts do, but the
  ML cost function post counts rows with $n$ and the regression hypothesis runs to
  $\theta_n$. The line is true as far as it goes.
