# Blind test: week 2 post 09, after the redraw (commit 14f3f80)

Run with `.claude/skills/visuals/templates/blind-test-brief.md` and 96 questions drawn from `09-knowledge-points.md` (every gap and dropped row, every fourth other row, and the extra questions). K186 refers to K122, which was left out of the list by mistake.

I read only the post. I did not run git, did not open `sources/` or `.claude/`, and edited nothing. I ignored aria-labels in pass 1. I did not run the demos; I used only the prose that describes them.

**Totals over 96 questions:**
- 25 answered from figures and captions alone.
- 70 needed the prose.
- 1 was not answerable: K186, because K122 is missing from the brief.

### Answers

| Q | Answer | Source | Quote that carries it | Note |
|---|---|---|---|---|
| K1 | Many more columns; far fewer rows than columns (also mostly zeros) | figures alone | traits panels "Many columns / 20,000 columns", "Size / far fewer rows", with "teaching" drawn beside "200 by 20,000" | Only the Size panel draws the contrast with a teaching table. Prose: "Real data often differs from them in one or more of four ways." |
| K5 | Its number of columns | needs prose | "A table's number of columns is its dimensionality" | The axes caption ("a point in a space of p dimensions") comes close but never uses the word. |
| K9 | A stretch of DNA holding the instructions for one product of the cell, usually a protein | needs prose | "A gene is a stretch of DNA that holds the instructions for one product of the cell, usually a protein" | The dna panel 1 brackets ("gene 1", "gene 2") show only "a stretch of DNA". |
| K13 | 200 rows, 20,000 columns | figures alone | wide: "200 patients by 20,000 genes"; traits caption "200 rows by 20,000 columns" | |
| K17 | As colour or size | needs prose | "A fourth feature can be shown as colour or size" | |
| K18 | A few columns at a time | needs prose | "is done a few columns at a time" | |
| K22 | Remove redundant columns, or use dimensionality reduction | needs prose | "Fewer columns help." / "can be removed" / "Dimensionality reduction turns many columns into a few new ones" | |
| K23 | It can be worked out from the others | needs prose | "one that can be worked out from the others" | |
| K24 | Keep one, drop the other | needs prose | "of two genes whose levels always rise and fall together, one is enough" | |
| K25 | It builds a few new columns that keep most of the information, rather than dropping existing ones | needs prose | "turns many columns into a few new ones that keep most of the information" | The contrast is left to the reader. |
| K29 | 57 | figures alone | sparse: "60 items, one column each", "1: bought", "0: not bought" | Arithmetic. Prose: "each row has 56 to 58 zeros". |
| K32 | 5% (3 of 60) | figures alone | sparse: "60 items, one column each"; caption "about 5 percent" | Arithmetic. The post never states the 3-item case. |
| K34 | Bought or not bought is itself a yes/no fact | needs prose | "In a basket table the 1s and 0s are the data itself. Other data becomes 1s and 0s only by a choice" | The figure label "1: bought" supports it. |
| K38 | Yes: binarised gene data, or a document-term matrix | needs prose | "gene data marked this way is both high-dimensional and sparse"; "the matrix is high-dimensional and sparse" | |
| K41 | Where presence is what counts | needs prose | "it is done only where presence is what counts" | binarise "7.4 and 4.6 both become 1" shows what is lost. |
| K43 | No: it is a count of zero cells | needs prose | "read off the table, so no expert has to judge it" | |
| K46 | Knowledge of the field or a careful analysis | needs prose | "judging relevance needs knowledge of the field or a careful analysis" | |
| K48 | It counts shared zeros, so almost any two baskets look alike | needs prose | "Simple matching also counts the zeros two rows share, which makes almost any two baskets look alike" | |
| K50 | A map from index to value | needs prose | "as a Java program might keep a mostly empty array as a map from index to value" | |
| K51 | 30 million (each with its row and column) | needs prose | "30 billion cells but only 30 million 1s" | |
| K54 | How fine the detail in data is | needs prose | "Resolution is how fine the detail in data is" | traits "scale sets detail" is too vague on its own. |
| K57 | How large an area one value covers | needs prose | "how large an area one value of a map covers" | |
| K59 | The daily cycle | figures alone | temps "Every hour", "over 3 days", "the daily cycle" | |
| K62 | No, it is still there over many hours | needs prose | "Over many hours the same readings still show the daily cycle" | The figure alone suggests the opposite (see figure problems). |
| K64 | Too coarse loses a pattern; too fine buries it in noise | figures alone | temps "Every second ... mostly sensor noise"; "Monthly average ... the seasons" (no daily wave visible); traits "coarse"/"fine" | Prose states it as a rule: "Too coarse a resolution loses a pattern, too fine a one can bury it in noise". |
| K66 | Too coarse | needs prose | "In medical images the usual problem is detail that is too coarse." | |
| K67 | A set of cross-section images of the body | needs prose | "A CT scan is a set of cross-section images of the body" | |
| K70 | Fine enough to show the smallest thing that counts | needs prose | "such scans are made fine enough to show the smallest thing that counts" | The demo description gives 32×32 clear, 8×8 averaged, 4×4 gone, for a made-up scan. |
| K74 | No | needs prose | "A sharp image can still be noisy" | |
| K76 | 262,144 | needs prose | "a 512 by 512 image is a row of 262,144 values" | |
| K77 | 4 | needs prose | "doubling the resolution in each direction makes four times as many" | |
| K79 | Comparing all pairs grows as n²/2; some methods suit only small data, others need a lot | needs prose | "takes about $n^2/2$ comparisons" | |
| K80 | About 50 million | needs prose | "$n^2/2$ comparisons" | Worked from the formula; the post's examples are 1,000 rows and ten million rows. |
| K81 | Too much data for pairwise methods; too little for methods that need a great deal | needs prose | "Some methods suit only small data, and others need a great deal of it." | |
| K82 | Rows against columns | needs prose | "Rows against columns is the harder problem." | |
| K84 | Far fewer rows than columns, n ≪ p | needs prose | "This is the **small $n$, large $p$** problem." | The figures show the shape but never give the name. |
| K85 | Each patient is costly to enrol but cheap to measure in detail | needs prose | "It is common where each case is costly to collect and cheap to measure in detail" | |
| K87 | 9,900 positive and 100 negative records | needs prose | "such as 9,900 positive and 100 negative records" | |
| K89 | The weights w1, w2, w3 | needs prose | "training chooses the weights $w_1$, $w_2$ and $w_3$" | |
| K90 | A: 0·1+1·0+2·2 = 4; B: 0·0+1·1+2·1 = 3 | figures alone | weights: A "1, 0, 2", y "4", column "0, 1, 2" gives "4"; B gives "3"; worked line "C: 0·1 + 1·1 + 2·0 = 1" | |
| K91 | Two rows give two conditions for three unknowns | needs prose | "two rows give two conditions for three unknown weights" | The figure shows that it happens, not why. |
| K92 | No | figures alone | weights caption "they disagree on the new patient C: 4 against 1." | |
| K93 | Many implementations pass two tests; only more tests tell them apart | needs prose | "It is like a test suite of two tests: many implementations pass both" | |
| K95 | Fitting all training rows yet being wrong on the next one | needs prose | "a model can fit all 200 patients and still be wrong about the next one, which is overfitting" | The chance figure illustrates it but never names it. |
| K99 | No | needs prose | "The curse affects any data as columns are added, even with many rows" | |
| K100 | When n ≪ p | needs prose | "it is felt most when $n \ll p$" | |
| K104 | No training row says what happens there, so the model guesses | needs prose | "The model has to guess there, because no training row says what happens." | |
| K105 | Distance-based methods: clustering, k-NN | needs prose | "such as clustering and k-nearest neighbours" | |
| K106 | By the rows closest to it | needs prose | "labels a new row by the rows closest to it" | |
| K110 | 1/12 | needs prose | "Its variance, the average squared distance from its own average, is $1/12$." | |
| K111 | Average squared distance from its own average | needs prose | same sentence | |
| K112 | 1/6 | needs prose | "$1/12 + 1/12 = 1/6$" | |
| K113 | A sum of many random squared terms varies little compared with its size | needs prose | "A sum of many random terms varies little compared with its size" | |
| K114 | About 10 (√(600/6)) | needs prose | "almost every distance is close to $\sqrt{p/6}$" | Worked from the formula. |
| K115 | Little: the nearest row is almost as far as the farthest | figures alone | bunching caption "the nearest row ends up almost as far away as the farthest"; ratio "0.90" | Prose: "being nearest says little about being alike". |
| K119 | Only which strip (number of features) it belongs to; nothing about distance | figures alone | strip labels "1 feature" ... "1,000 features"; caption "on one axis for all four strips" | |
| K120 | Its columns are related, so rows lie near fewer dimensions and form groups | needs prose | "Its columns are related, so its rows lie near a space of far fewer dimensions and form groups" | |
| K124 | Purchases/transactions, documents, networks, places and times, DNA sequences | figures alone | captions basket "each purchase as a list", terms "Four short documents", network "Four people and their links", placetime "where a call was made, and when a figure was recorded", dna "From a patient's DNA" | The count is ambiguous: see the not-answerable list. |
| K128 | One purchase | figures alone | basket "a row per purchase" (rows T1 to T4); sparse caption "Ten transactions" (rows T1 to T10) | The link is made through the T labels. Prose: "one row per transaction (one purchase)". |
| K129 | 0,0,0,0,1,0,0,1 | figures alone | basket row T4 from "bread, jam" | |
| K132 | Look at that customer's rows | needs prose | "or for one customer's habits in that customer's rows" | The figure's bracket "A" over T1 and T2 hints at it. |
| K134 | Where quantities count | needs prose | "where quantities count, a cell can hold the count instead" | |
| K135 | Yes | figures alone | sparse caption "about 5 percent" (60-item shop) | Prose: "With all the items of a real shop as columns, this is the sparse table from earlier." |
| K136 | Count words: row per document, column per word | figures alone | terms caption "turned into a table of word counts"; arrow "count each word" | |
| K137 | A collection of documents | needs prose | "A collection of documents, called a corpus" | |
| K141 | Rows: documents; columns: terms; cells: counts | needs prose | "Each distinct token, called a term, becomes a column ... The result is a **document-term matrix**." | The terms figure shows the layout but never uses the name. |
| K145 | In later subjects | needs prose | "Text with its word order kept comes in later subjects of the course." | The subject is not named. |
| K146 | Things and links between them: people who know each other; web pages and links | needs prose | "people and who knows whom, or web pages and the links between them" | The figure gives one example only. |
| K150 | The count of links per person | figures alone | network "links" column; caption "The count of links shows at once that A knows everyone" | |
| K153 | Yes | needs prose | "that table is just as sparse" | |
| K155 | Data recording where something happened (latitude, longitude) | needs prose | "records where something happened, usually as a latitude and a longitude" | placetime gives the idea ("nearby calls are alike") but not the term. |
| K157 | Numeric | needs prose | "These are two numeric columns like any others" | |
| K160 | The same measurements taken at successive times | needs prose | "A **time series** is the same measurements taken at successive times" | |
| K164 | Time series | needs prose | "a patient's heart rate read every second ... are time series too" | |
| K168 | A, C, G, T (adenine, cytosine, guanine, thymine) | needs prose | "called bases (adenine, cytosine, guanine and thymine, written A, C, G and T)" | The figure shows the four letters but not the word "base". |
| K171 | A full copy of a person's DNA | needs prose | "a full copy of a person's DNA" | |
| K173 | Count pieces per gene, scale by the sample total, one row per patient with one column per gene | figures alone | dna "2. Count pieces", "scaled by the sample's total", "3. The table" | That the pieces are RNA is only in the prose (and the aria-label). |
| K177 | 0.007 | figures alone | dna "7 pieces" to "0.007" | |
| K178 | So samples read to different depths can be compared | needs prose | "so that samples read to different depths can be compared" | |
| K182 | Same as K64 | figures alone | as K64 | |
| K186 | none | not answerable | none | K122 is not defined in the brief. |
| K190 (TY4) | Many models fit all 50 and disagree on new patients; only a score on held-out patients shows it works | needs prose | "A score on the training rows says almost nothing, because many models score perfectly there, so the model is scored on rows kept out of training" | |
| K191 (TY5) | Heart rate: time series; protein: sequence data | needs prose | heart-rate sentence; "**Sequence data** is an ordered list of symbols with no times attached" | |
| M1 | Yes | needs prose | "Over many hours the same readings still show the daily cycle" | The figure alone points the wrong way. |
| M2 | No: the error is about half a degree or less, the daily swing about 8° | figures alone | temps caption "its scale bar is half a degree, theirs 10 degrees" | Easy to miss: without the scale bars the two lines look the same height. |
| M3 | No, beyond placing the dot on its strip | figures alone | bunching strip labels; caption "on one axis" | Prose on the demo: "the height of a dot means nothing". |
| M4 | No, farther apart | figures alone | bunching "0.00 to 0.98" vs "12.26 to 13.57" | |
| M5 | No: 2 is the average; boxes hold 1 to 3 | figures alone | boxes "2 per box, on average"; the drawn dots | |
| M6 | About 5%; supermarket 0.1% | needs prose | sparse caption "about 5 percent"; "fills one cell in a thousand" | |
| M7 | No: others would match by chance | needs prose | "Among 20,000 genes, about 300 would then match perfectly with no link to the disease" | An inference; the post never says it directly. |
| M8 | 850 | figures alone | dna "850 pieces" under gene 1 | "RNA" only in prose: "RNA sequencing reads millions of short pieces". |
| N1 | 1,048,576 columns; yes, small n, large p; 4,194,304 at 2,048 | needs prose | "With one feature per pixel ... a 512 by 512 image is a row of 262,144 values, and doubling ... makes four times as many"; "small $n$, large $p$" | n is about p/21. The post gives no threshold for "much smaller"; the TY1 answer tests rows against columns. |
| N2 | Row per member, column per title, 1 if borrowed; sparse; Jaccard | needs prose | "Each purchase becomes its own row ... each item a column, holding 1"; "this is the sparse table"; "Rows are compared with Jaccard similarity" | By analogy with baskets and with TY1. |
| N3 | Time series; 15-minute or hourly readings show the daily pattern, monthly averages show the seasons; rows not independent | needs prose | temps "Every hour ... the daily cycle", "Monthly average ... the seasons"; "Rows close in place or time tend to be alike, so they are not independent" | The resolution part comes from the figure. |
| N4 | Sequence data | needs prose | "an ordered list of symbols with no times attached" | |
| N5 | 10^10 boxes; at most 10^-7 (0.00001%) filled | figures alone | boxes caption "Each added feature multiplies the number of boxes by 10" | Prose: "With $p$ features there are $10^p$ boxes". |

### Not answerable, and gaps

- **K186:** "as K122", but K122 is not in the brief's list.
- **K124:** each form has a figure, but the post never settles that there are five.
  - Line 14 lists four ("lists, text, networks or long strings of letters") and leaves out places and times.
  - The placetime caption says "Two kinds of data", so a reader can count six.
- Partial gaps. My own knowledge would add these, but the post does not:
  - **K145:** names no subject for word order, only "later subjects".
  - **K157:** says only "numeric". If the course expects an attribute type from post 08 (interval or ratio), it is not there.
  - **M7:** the post never says outright that dropping gene 6 would not help. Right after the chance figure, "Fewer columns help" could even suggest that it would.

### Figures that suggest something wrong

1. **temps.** The three panels change two things at once: how often the reading is taken, and how long the window is (5 minutes, 3 days, 2 years).
   - The top panel shows no daily cycle because of the 5-minute window, not because readings are taken every second.
   - From the figures alone, a reader concludes that per-second data loses the cycle, which is wrong for K62 and M1. Only the prose fixes this.
   - Also, if the reader misses the scale bars, the noise looks as large as the daily swing (M2). The caption warns about this.
2. **dna and wide.** The numbers contradict the stated scaling.
   - 850 pieces becoming 0.85 by "divided by the sample's total" implies a total of 1,000 pieces, but the prose says "millions of short pieces" are read.
   - P1's levels (0.85 for gene 1, 1.20 for gene 3 in wide, 0.41 for gene 20,000 in dna) add up to more than 1. That cannot happen for shares of one total.
   - The binarise figure uses yet another scale for "level" (healthy tissue about 1, tumour up to 7.4).
3. **dna, step 2.** An accidental size meaning.
   - The 850 bar is exactly as wide as the gene 1 bracket (96 units), and the lines under the bars repeat the gene spans.
   - So the bar reads as "filling the gene", that is, relative to gene length, rather than as a count.
4. **placetime.**
   - The shape legend is only implied. "voice" and "text" sit beside the two groups, so they read as names of the regions. That triangle means voice and square means text is said only in the aria-label, so the odd square and the odd triangle go unexplained.
   - The profit axis starts at about 20 percent, not 0, and has no ticks. The labelled values make up for this.
5. **boxes.** "80 empty" is a rule read off one drawing in which all 20 rows fall in different boxes (and in 1D every box is filled). Random rows would often share boxes. The 3D label "980 or more empty" hedges correctly; the 2D label does not.
6. **traits, Resolution panel.** The point depends on one small, slightly darker cell in the fine grid, about 5 px at 335 wide. No visible text says a spot shows in fine and not in coarse; that is only in the aria-label. "scale sets detail" is the only label.
7. **chance.** Gene 8 matches 5 of the 6 patients, which would support M7, but nothing points it out. The figure itself is correct.

I checked all arithmetic in the post and figures and found it correct: the weights, the bunching positions and ratios, the 28/600 count, the term counts, the network degrees, 2^6, 20,000/64, n²/2, 512², and the TY answers. The only numeric problem is the dna and wide inconsistency in item 2.

The post is `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like.md`.
