# Blind test: week 2 post 08, after the picture-first rewrite

Blind test report: week-02/08-types-of-attribute.md

I read only the post. Pass 1 covered the 14 figure blocks (SVG shapes and visible text, aria-labels ignored) and the 14 captions. Pass 2 covered the prose and the answers box. Nothing was edited.

**Summary**
- 96 questions in all; K59 and K71 only set the scene.
- 44 answered from the figures and captions alone: 34 K questions, TY2 and TY3, and 8 X questions.
- 52 needed the prose: 48 K questions, TY1 and TY4, X4 and X9.
- None is fully unanswerable. K17 is thin: the post says what the 3 is not, but never what it is.
- Every number in the post and its figures checks out. The only quirk is mixed rounding in the kelvin figure.

In the Where column: **fig** = figures and captions alone; **prose** = needs the prose; **none** = not answerable.

| Q | Answer | Where | Quote that carries it | Note |
|---|---|---|---|---|
| K1 | A property recorded for every row (a column); other name: feature | prose | "Each column is an attribute: one property recorded for every row" ... "under its other name, feature" | The types tree has "Attribute" as its root but never says what one is |
| K2 | The kind of value it holds: names of groups, ranks, amounts | prose | "An attribute holds the names of groups, ranks or amounts, and that kind of value is its type." | The types tree shows only two of the three ("names a group", "an amount") |
| K3 | Order, subtracting or dividing, which average, distance between rows | prose | "The type decides whether two values can be put in order, subtracted or divided, which average means something, and how the distance between two rows is measured." | |
| K4 | No. Zip codes are digits, but their mean means nothing | fig | zipcode: mean "560017.5" labelled "means nothing" beside "an amount"; caption "The mean zip code, 560017.5, outlined, means nothing." | |
| K5 | The algorithm sees only numbers and does arithmetic on them | prose | "A learning algorithm sees only numbers and does arithmetic on them, so a person has to know each column's type" | |
| K6 | Attribute > Categorical (Nominal, Ordinal) and Quantitative (Discrete/Continuous; Interval/Ratio). Described by its values and by its zero | fig | types: "by its values" Discrete, Continuous; "by its zero" Interval, Ratio; caption "described twice: as discrete or continuous by the values it can take, and as interval or ratio by what its zero means" | Binary is not in the tree |
| K7 | Values name a group; other name: qualitative | prose | types: "Categorical / names a group" (the definition only); "(also called qualitative)" | The other name is only in the prose |
| K8 | It only names a group (in codes, 3 is brown) | fig | codes: "brown = 3"; caption "the codes are only names"; prose: "a number then only names the group" | |
| K9 | Same or different | fig | order: "Nominal: eye colour ... same or different"; levels: "Nominal ... same or different" | |
| K10 | No; nominal | fig | order: "Nominal: eye colour"; caption "Eye colours have no line to be placed on." | |
| K11 | Nominal: the digits are names, and a larger code says nothing about the place | prose | "so are ID numbers and zip codes, although they are written in digits: a larger zip code says nothing about the place." | The zipcode figure never names the type |
| K12 | For the same reason: its digits are names, not amounts | prose | "A database designer stores a zip code as text for the same reason." | Thin: the reason has to be carried over from the sentence before |
| K13 | Values in order, with gaps that are not measured; S, M, L, XL | fig | order: "Ordinal: shirt size", S M L XL on a line, "gaps not measured"; caption "Shirt sizes have an order, but the gaps between them are not measured" | |
| K14 | Grades A/B/C; height as short/medium/tall; taste rating 1 to 10 | prose | "Grades (A, B, C), height recorded as short, medium or tall, and potato chips rated for taste from 1 to 10 are ordinal too" | The figures give only two: bank "Service rating ... ordinal" and "Card type ... ordinal" |
| K15 | No; not necessarily | prose | "a taste rating of 8 is not twice as good as a 4"; order caption "the step from S to M need not equal the step from L to XL." | The second half comes from the caption |
| K16 | Whether "greater than" and "less than" mean something | fig | levels: Nominal "same or different", Ordinal "+ more or less"; prose states it outright: "ask whether "greater than" and "less than" mean something" | Pass 1 gets this by inference |
| K17 | XL is declared three places after S; the 3 is not a size gap | prose | "// 3, which is not a size"; "Java compares any two constants by the order they were declared in" | Thin: the post never says what ordinal() returns, so it says what 3 is not, not what it is |
| K18 | Only the person who declared it (or who knows the table) | prose | "only the person who declared the enums knows, and the same holds for the columns of a table." | |
| K19 | Numbers that measure an amount; arithmetic on them means something | prose | types "an amount"; "Arithmetic on these numbers can mean something, which separates them from categorical values written in digits." | The zipcode figure shows this, but nothing in the figures says zip codes are categorical |
| K20 | By the values it can take: discrete or continuous | fig | types: "by its values" comes first; caption "as discrete or continuous by the values it can take" | |
| K21 | Separate values with nothing between them; children, tickets sold; no | fig | values: "Discrete: number of children", marks at 0 to 5, "no family has 2.5"; caption "separate values with nothing between them"; grid: "children", "tickets sold" | |
| K22 | Yes | prose | "It needs no largest value: the visits a customer makes in a month, 0, 1, 2 and so on, are discrete." | The values figure's line stops at 5 |
| K23 | As integers | prose | "Discrete values are usually stored as integers." | |
| K24 | Any value in a range; height, weight, temperature (and elapsed time) | fig | values: "Continuous: height in cm", the whole line marked; caption "every value along the line"; grid Continuous row: "temperature in °C", "height", "weight", "elapsed time" | |
| K25 | Yes: the rounding comes from the measuring | prose | values: "172.4 stored as 172" sits in the continuous panel (the yes); "because the rounding comes from the measuring" (the why) | |
| K26 | Floating point, a double | prose | "usually stored as floating-point numbers, a double in Java" | |
| K27 | Yes; categorical is always discrete, so the split only matters for quantitative | prose | "A categorical attribute is always discrete ... So the split into discrete and continuous is drawn under quantitative attributes only, where both kinds occur." | |
| K28 | By what its zero means; whether one value can be twice another | fig | types "by its zero"; levels "Ratio + twice as much"; zero caption "the bar for 100 is twice the bar for 50"; prose: "That decides whether one value can be called twice another." | |
| K29 | Its zero is an agreed point; differences mean something, ratios do not | fig | grid "Interval / agreed zero"; levels "Interval + how much more" ("twice as much" only at Ratio); kelvin caption "a different ratio on each scale" | |
| K30 | It is where water freezes, partway along; colder values lie below it | fig | zero: "0 °C: water freezes", "colder", -20 and -10 to the left; caption "zero is a point partway along, and colder temperatures go below it." | |
| K31 | No; 20 °C is 10 degrees warmer | prose | kelvin caption "the bars ... are almost the same length" (the no); "Differences are real amounts, since 10 °C to 20 °C is 10 degrees" | |
| K32 | At absolute zero; 273.15 K | fig | kelvin: "0 K", "absolute zero", "0 °C = 273 K" | The figure rounds to 273; the prose gives 273.15 |
| K33 | 1.035 | fig | kelvin table: "K 283.15 293.15 1.035" | |
| K34 | A ratio that changes with the scale is not a fact about the temperatures | prose | "a ratio that changes from scale to scale is not a fact about the temperatures." | "Fahrenheit" is never named; °F appears only in the kelvin table |
| K35 | Almost the same length | fig | kelvin caption: "the bars for 10 °C and 20 °C are almost the same length." | |
| K36 | No; interval | prose | "The 30th of a month is not twice the 15th, because both are points in time counted from an agreed start." | The grid shows "calendar year", not dates |
| K37 | An IQ of 0 would not mean no intelligence | prose | "because an IQ of 0 would not mean no intelligence." | |
| K38 | A true zero (none of the thing); ratios mean something | fig | zero: "Ratio: rupees", "0 rupees: no money"; grid "true zero"; levels "+ twice as much" | |
| K39 | Rupees, children, tickets sold, height, weight, elapsed time; yes | fig | grid Ratio column; zero caption "the bar for 100 is twice the bar for 50" | |
| K40 | Yes: 5,000 and 10,000 paise | prose | "in paise, 50 and 100 rupees are 5,000 and 10,000, and one is still half the other." | |
| K41 | Zero means none, and "twice as much" makes sense | fig | grid "true zero", zero "0 rupees: no money", levels "+ twice as much"; prose: "The quick test is that zero means none and "twice as much" makes sense." | Pass 1 gets this by inference |
| K42 | Ratio (elapsed time); yes | prose | "the time between two dates is elapsed time, so 30 days is twice 15 days, and a rise of 20 degrees is twice a rise of 10." | |
| K43 | Calendar year; height, weight or elapsed time | fig | grid cells | |
| K44 | Nominal: same or different; Ordinal: + more or less; Interval: + how much more; Ratio: + twice as much | fig | levels rows | |
| K45 | Median from ordinal; mean from interval | fig | levels: "+ median" at Ordinal, "+ mean" at Interval | |
| K46 | The most common value; eye colour allows only same or different | prose | "For eye colour the only sensible summary is the most common colour, the mode." | The levels figure names the mode but never defines it |
| K47 | M | prose | "of five customers who wear S, M, M, L and XL, the median size is M." | |
| K48 | It needs differences that are real amounts; 15 °C | prose | "needs differences that are real amounts, so it starts at the interval level: the mean of 10 °C and 20 °C is 15 °C." | |
| K49 | Exactly two values, usually 0 and 1 | prose | "A binary attribute has exactly two values, usually stored as 0 and 1" | |
| K50 | As categorical, like a two-value nominal; boolean | prose | "usually treated as categorical, like a nominal attribute with two values; in Java it would be a boolean." | |
| K51 | What a shared value says about two rows | fig | share: "both 1" alike/alike; "both 0" alike / "not alike" | |
| K52 | A match on either value counts as likeness | fig | share caption: "two rows that share either value are alike" | |
| K53 | Both values are common, and either match counts | fig | share: "Symmetric / gender / half are 1"; caption "both values are common, and two rows that share either value are alike" | |
| K54 | Both values are common | fig | share caption "both values are common"; twobanks caption "Where about half do ... symmetric" | |
| K55 | Only matches on one value count; that value is coded 1, usually the rarer | prose | "only matches on one value count. By convention that value is coded 1; it is usually the rarer one" | The share figure gives only "1 is rare" |
| K56 | No: almost every basket lacks caviar | fig | share: "caviar bought", "1 is rare", "both 0 ... not alike"; caption "When the 1 is rare, two rows that share a 0 are not alike because of it." | |
| K57 | No | prose | "Two people who both tested negative for a rare disease are not alike because of it either." | |
| K58 | Rows that share it have something in common; no | prose | "rows that share it have something in common. That says nothing about 1 being greater than 0." | |
| K60 | m11 = 1, m10 = 2, m01 = 1, m00 = 4; m10 means A has it and B does not | prose | baskets: "both 1", "A only 2", "B only 1", "neither 4"; "the first digit is basket A's value and the second is basket B's." | The counts are in the figure; the m names only in the prose |
| K61 | 5/8 = 0.625 | fig | baskets: "simple matching: 5 / 8 = 0.625" | |
| K62 | 1/4 = 0.25: one of the four items in either basket is in both | fig | baskets: "Jaccard: 1 / 4 = 0.25"; caption "Jaccard only the first four" | The prose gives the definition |
| K63 | 0.9985 and 0.25; the new items all fall in "neither", which only simple matching counts | fig | bigshop labels; caption "Simple matching climbs to almost 1; Jaccard stays at 0.25"; baskets caption "simple matching all eight, the outlined neither group included" | |
| K64 | Simple matching for symmetric; Jaccard for asymmetric | prose | "Simple matching suits symmetric attributes ... Asymmetric attributes need a measure that leaves out shared zeros, such as Jaccard similarity." | |
| K65 | Sparse; in "What real data looks like" (post 09) | prose | "What real data looks like calls such data sparse" | |
| K66 | Order: is one value more than the other; symmetry: are two rows that share a value alike because of it | prose | "Order asks whether one value is more than the other; symmetry asks whether two rows that share a value are alike because of it." | |
| K67 | No | prose | "A pass or fail result has an order, and when both results are common it is symmetric" | |
| K68 | No | prose | "an asymmetric binary attribute is not a kind of ordinal attribute." | |
| K69 | One row per thing, one column per property; object data | prose | "is relational data, also called object data" | |
| K70 | An entity | prose | "Each row is an entity" | |
| K72 | None: it names the row | fig | bank: "Customer / none: names the row" | Conflicts with the prose on ID numbers (figure issue 1) |
| K73 | Discrete (whole numbers) and ordinal (ordered, steps not equal) | prose | bank "discrete; ordinal"; "takes whole numbers, so it is discrete. It is ordinal like the taste rating ... nothing says the step from 5 to 6 equals the step from 8 to 9." | |
| K74 | That the steps are equal | prose | "an average assumes that the steps are equal." | |
| K75 | Tier ordinal; network nominal | prose | bank "Card type / ordinal"; "the card network, such as Visa or RuPay, would be nominal." | |
| K76 | Zero is not none, and 8 is not twice 4 | prose | "A score of 0 would not mean no creditworthiness, and 8 is not twice as creditworthy as 4" | |
| K77 | Binary; nominal, or fairly ordinal; asymmetric if few. Order and symmetry are separate properties | prose | "can be treated as nominal ... calling it ordinal is fair too ... the two labels describe the separate properties of order and symmetry." | |
| K78 | Asymmetric when few hold several accounts (3 of 20); symmetric when about half do (10 of 20) | fig | twobanks: "asymmetric / yes: 3 of 20", "symmetric / yes: 10 of 20"; caption | |
| K79 | Yes | fig | twobanks: the same column is labelled asymmetric in Bank 1 and symmetric in Bank 2 | |
| K80 | Regression; classification | prose | "a categorical label, such as priority customer, makes it classification, and a quantitative one, such as credit score, makes it regression." | |
| K81 | Algorithms do arithmetic on the numbers, and that arithmetic must mean something | prose | "so each type needs its own preparation for the arithmetic to mean something." | |
| K82 | Interval and ratio: there a difference is an amount | prose | "That works for interval and ratio attributes, where a difference is an amount." | |
| K83 | Blue is nearer black (1) than brown (2) | fig | codes: "distance 1", "distance 2"; caption "puts blue nearer to black than to brown" | |
| K84 | No, a later week | prose | "A later week shows how columns like these are turned into numbers" | |
| TY1 | Zip: nominal; rooms: discrete, ratio; 100 m time: continuous, ratio; satisfaction: ordinal; year of birth: discrete, interval | prose | zip codes (line 32); "counts ... are ratio"; "the time taken to run a race, are ratio" plus grid "elapsed time" in the continuous row; "short, medium or tall"; grid "calendar year". Answer 1 agrees | |
| TY2 | The codes are names (nominal), so their average means nothing; use the mode | fig | codes caption "the codes are only names"; levels "Nominal ... mode". Answer 2 agrees | |
| TY3 | No; 288.15 K vs 303.15 K is about 1.05; today was 15 degrees warmer | fig | kelvin method and caption; levels "Interval + how much more". Prose line 73 says it outright | |
| TY4 | m11 = 1, m10 = 1, m01 = 1, m00 = 47; simple matching 0.96; Jaccard about 0.33; Jaccard describes them | prose | the baskets method gives the numbers; the choice needs "Asymmetric attributes need ... Jaccard similarity". Answer 4 agrees | |
| X1 | No, not if they are zip codes | fig | zipcode: "560017.5 ... means nothing"; prose "The type cannot be read off the stored values" | |
| X2 | Yes (calendar year) | fig | grid caption "Every combination of the two ways occurs." | |
| X3 | Yes | fig | levels caption "Each level allows everything the level above it allows" | The ratio row's "same" reads oddly |
| X4 | No | prose | "That says nothing about 1 being greater than 0." | |
| X5 | Not necessarily | fig | order: "gaps not measured", "?" in each gap; caption | The even spacing is countered by the "?" marks |
| X6 | No | fig | kelvin: °F "1.36" against K "1.035"; caption "a different ratio on each scale" | °F is never explained |
| X7 | Interval (agreed zero) | fig | grid "Interval / agreed zero"; prose "a zero that is an agreed point on the scale" | |
| X8 | Nominal | fig | order: eye colour "same or different" (by analogy) | |
| X9 | Not alike; asymmetric; compare with Jaccard | prose | share "both 0 ... not alike" (the first half); Jaccard needs line 136 | |
| X10 | Discrete, ratio (a count) | fig | grid Discrete/Ratio "children", "tickets sold"; prose "counts ... are ratio" | |

**Not answerable**
- None is fully unanswerable.
- K17 is partial. The post says the 3 "is not a size", but never says that ordinal() returns a constant's position in the declaration. A reader who does not know Java cannot say that 3 means "XL is declared three places after S".

**Gaps I could fill from my own knowledge but the post does not**
- K17: what ordinal() returns, as above.
- K34 and X6: the word "Fahrenheit" never appears. "°F" shows up only in the kelvin table, with no explanation of the scale or a note that it is also interval.
- K12: the post gives only "for the same reason". It does not add the practical point that text keeps leading zeros. This is minor and not required.

**Figures that suggest something wrong or unclear**
1. **bank vs prose (a real inconsistency).** The bank figure types the Customer column as "none: names the row". The prose at line 32 says "so are ID numbers and zip codes" nominal. A reader cannot tell whether an ID column is nominal or has no type.
2. **types tree vs bank.** The tree puts discrete and continuous under Quantitative only. The bank figure then labels Service rating "discrete; ordinal", with ordinal a categorical leaf, and Answer 1 calls zip code "nominal (and discrete)". Only the prose at line 62 reconciles them. A pass-1 reader sees a contradiction. Binary attributes are not in the tree at all.
3. **kelvin: unexplained colour.** The coloured tips of the two bars past the dashed "0 °C = 273 K" line (10 and 20 units, 7 and 14 px) have no visible label, and the caption does not mention them. Their meaning, that the differences are real and one is twice the other, is only in the aria-label. The figure also mixes rounding: its labels say 273, 283 and 293 K, while its table and the prose use 273.15, 283.15 and 293.15.
4. **share and twobanks: a rule read off examples.** Both captions present rarity as the test of asymmetry ("When the 1 is rare ...", "Where few customers ... asymmetric"). The prose calls rarity only "the usual sign" and defines asymmetry by which matches count.
5. **bank, Priority customer.** It is labelled "asymmetric if few", but the three rows drawn show 2 yes of 3, which is not few.
6. **levels, ratio row.** The average column says "same", which is cryptic. "No new average" appears only in the aria-label and in Answer 6.
7. **values, discrete panel.** The number line stops at 5, which can suggest a largest value. The prose (K22) says none is needed.
8. **share figure, no legend.** No visible text says a filled square is 1, though it can be read from the "both 1" and "both 0" rows. The bank and twobanks figures do state it.
9. **bank, Card type.** The values are one string, "Platinum, Gold, Gold", centred under C2 rather than one value per column.
10. **order figure (handled well).** S, M, L, XL are evenly spaced, but the "?" in each gap and "gaps not measured" stop a reader from taking the spacing as equal steps.

**Numbers checked (all agree)**
- **zipcode:** (560001 + 560034) / 2 = 560017.5; (300 + 600) / 2 = 450.
- **values:** ticks 44 px apart; 2.5 sits at x = 150 and 172.4 at x = 145.6.
- **zero:** both scales 4.333 px per °C and 2.1667 px per rupee; bars 108.33 and 216.67, so 100 is twice 50.
- **kelvin, bars and line:** 0.7 px per K; bars 198.2 and 205.2; dashed line at 239.2 (273.15 K); coloured tips 7 and 14 px.
- **kelvin, table:** 68/50 = 1.36; 293.15/283.15 = 1.035; 50 °F = 10 °C and 68 °F = 20 °C.
- **share:** 10 of 20 filled and 1 of 20 filled.
- **baskets:** groups 1, 2, 1, 4; 5/8 = 0.625; 1/4 = 0.25.
- **bigshop:** 1,996 neither; (1 + 1996) / 2000 = 0.9985; bars 81.25, 32.5 and 129.81 on a 130 px scale.
- **twobanks:** 3 of 20 and 10 of 20.
- **codes:** 90 px per unit; distances 1 and 2.
- **Java:** XL.ordinal() - S.ordinal() = 3; both compareTo results are negative.
- **paise:** 5,000 and 10,000.
- **median and mean:** the median of S, M, M, L, XL is M; the mean of 10 and 20 °C is 15 °C.
- **Answer 3:** 303.15/288.15 is about 1.052, and 15 degrees warmer is right.
- **Answer 4:** m00 = 47; 48/50 = 0.96; 1/3 is about 0.33.

Post read: /Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute.md
