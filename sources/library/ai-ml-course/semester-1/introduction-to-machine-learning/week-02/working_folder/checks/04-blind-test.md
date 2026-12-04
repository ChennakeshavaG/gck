# Blind test: week 2 post 04, after the picture-first rewrite

Blind test report: week-02/04-batch-mini-batch-and-online-learning.md

I read only the post. I ran the demo's `compute()` logic inline in node (no file saved) to check the bmo-run figure's numbers. I did not use it to answer any question.

**Result:** 96 questions in all.
- 40 answered from figures and captions alone (F).
- 55 needed the prose (P).
- 1 not answerable (N): K37.

Source key: F = figures and captions alone, P = needs the prose, N = not answerable. Line numbers refer to the post file.

| Q | Answer | Src | Quote that carries it | Note |
|---|---|---|---|---|
| K1 | New data keeps arriving after training: emails, card payments, share prices | P | L7 "in most systems new data keeps arriving afterwards: new emails, new card payments, new share prices" | |
| K2 | When and how often the model is updated after the first training | F | bmo-timelines: "no updates" / "update each period" / "update per record"; caption "Each accent bar is an update of the model" | |
| K3 | Train on all the data, offline, then freeze and launch; no updates | F | bmo-offline "each reads all 50 GB", "frozen model", "learns nothing"; bmo-timelines "batch / no updates" | |
| K4 | After launch, an update at the end of each period with that period's records | F | bmo-timelines "update each period"; bmo-reads caption "a mini-batch update reads only the latest week" | |
| K5 | An update after every new record | F | bmo-timelines "online / update per record" | |
| K6 | This post's sort (when the model learns from new data), and Three kinds of learning (what the data holds: answers, no answers, rewards) | P | L14 "This is one way of sorting learning methods. It is independent of the sorting in Three kinds of learning, by what the data holds: answers, no answers or rewards" | What this post sorts by is only implied by L7 |
| K7 | Yes. The two sorts are independent | P | L14 "So most supervised models can be trained in any of the three ways" | |
| K8 | Instance-based and model-based learning | P | L14 "...gives a third way" | |
| K9 | All of it | F | bmo-offline "each reads all 50 GB"; L18 "all the training data at once" | |
| K10 | No, only the training set | P | L18 "all of the training set, after the data is split into training, validation and test sets" | |
| K11 | The first model is rarely best, so hyperparameters are changed and it is retrained | P | L20 "The first model is rarely the best, so a person changes the hyperparameters..." | The figure shows 20 runs but not why |
| K12 | All the training data | F | bmo-offline "each reads all 50 GB" | |
| K13 | 60 hours | F | bmo-offline "20 runs of 3 h = 60 h" | |
| K14 | Another full run | P | L27 "every later change to it, even a small one, means another full run" | |
| K15 | Away from the live system, before launch; because it is so costly | P | L27 "Because it is so costly, batch training is done offline: away from the live system..." | The figure only labels "offline" / "in production" |
| K16 | Its learned numbers no longer change | F | bmo-offline "frozen model... learns nothing"; L27 "learned numbers no longer change" | |
| K17 | No | F | bmo-offline "answers new records", "learns nothing" | |
| K18 | Retrain on old and new data together | F | bmo-reads "batch / retrained weekly, reads all" | L27 adds "from scratch... checked, and swapped in" |
| K19 | Everything so far, old and new | F | bmo-reads caption "A batch model retrained every week reads everything so far, old and new" | Carried over from weekly to nightly; L27 says "every night" |
| K20 | Digits look the same year to year, so the pattern does not drift | P | L29 "a 7 written next year looks like a 7 written last year" | |
| K21 | A frozen model misses recent moves; retraining on everything at each move costs too much | P | L29 "knows nothing of what has happened since, and retraining on everything at each move... costs too much" | |
| K22 | When the pattern changes | F | bmo-changes "2 pattern moves / update the model" | L33 adds "data flows in all the time" |
| K23 | Gather the records of one period, update with only those, start again | F | bmo-timelines bars at period ends; bmo-reads caption "reads only the latest week" | L33 says the same |
| K24 | No fixed number. The designer picks the period from drift speed and data volume | P | L33 "The designer chooses the period from how fast the pattern changes and how much data it brings, so no fixed number of records makes a mini-batch" | |
| K25 | Batch retraining: everything so far. Mini-batch update: only the latest period | F | bmo-reads caption | |
| K26 | Incremental learning. One record changes the model a little | P | L40 "also called incremental learning, changes the model a little with each record" | |
| K27 | The parameters, the numbers learned in training | P | L40 "Both kinds of update change the model's parameters" | Figures show only the cut-off or boundary moving (bmo-run, bmo-newclass) |
| K28 | When the updates happen: per period or per record | F | bmo-timelines "update each period" vs "update per record" | L40 "They differ only in when the updates happen" |
| K29 | Same train box for all three. Batch: no bars. Mini-batch: a bar at each period end. Online: a bar after each record | F | bmo-timelines | |
| K30 | Batch: a job that reads the whole table. Mini-batch: a scheduled job for new records only. Online: a stream processor | P | L42 | |
| K31 | A first model trained on historical data | F | bmo-timelines caption "All three start from a first model trained on historical data (train)" | |
| K32 | Starting blank, its first answers would be guesses, which a fraud system cannot afford | P | L44 | |
| K33 | What comes after the first run | F (inferred) | bmo-timelines caption: all start from the same "train" | L44 states it outright |
| K34 | Update schedule, and pieces inside one training run. Later weeks use the second | P | L48 "Later weeks... use 'mini-batch' in a second sense, inside one training run" | bmo-pieces caption shows that a second sense exists |
| K35 | A small piece of the training records in one pass; an adjustment after each piece | F | bmo-pieces "pieces of 4 / 5 adjustments", caption "Each accent bar is an adjustment" | "often 32" is in the prose only |
| K36 | Per pass: whole batch once, mini-batch after each piece, online after each record | F | bmo-pieces "1 adjustment" / "5 adjustments" / "20 adjustments" | Nothing names "one at a time" as online in the training sense |
| K37 | Not in the post | N | none | Gap |
| K38 | A period of time means the update sense; a count of records means the training sense | P | L55 | |
| K39 | 10, and 100 | F | bmo-pieces rule (20 in pieces of 4 = 5; one at a time = 20) | |
| K40 | After launch vs during training; one period's records vs a piece of training data; however many arrived vs chosen in advance (often 32); once per period vs after every piece | P | L57-62 table | |
| K41 | New records on the same pattern, the pattern itself, the columns | F | bmo-changes "1 same pattern", "2 pattern moves", "3 new column" | |
| K42 | No; keep the model | F | bmo-changes "1 same pattern / keep the model" | L73 "only refine a model that already works" |
| K43 | The pattern moving (concept drift) | F (inferred) | bmo-changes "2 pattern moves / update the model" | L73 names it outright |
| K44 | No. It needs a new model | P | L73 "A new or missing column needs a new model, whatever the schedule" | The figure draws only a new column |
| K45 | A change over time in the relation between features and answer | P | L73 | The term appears in no figure |
| K46 | The true divide moves but the model keeps its old cut-off, so records between the two are misclassified | F | bmo-changes strip 2: dashed line moved, model mark unchanged, "3 records wrong" | |
| K47 | The market reacts, so learned patterns hold less well | P | L75 | |
| K48 | No. Only the pattern in the market data changes | P | L75 "the statement is not a feature... only the pattern in the market data changes" | |
| K49 | Spammers and fraudsters change methods once caught | P | L75 | |
| K50 | That new records come from the same distribution as training records | P | L75 | See the link mismatch below |
| K51 | Batch for rarely changing data; updates often for transactions | P | L77 "Data that rarely changes, such as the facts in a textbook, suits batch learning, and transaction data often needs updates" | The phrase "reference data" never appears |
| K52 | No; occasional batch retraining is enough | P | L77 "Transactions arrive every second, yet if their pattern holds, a batch model trained again now and then is enough" | |
| K53 | One feature x from 0 to 100. Upper class when x is above the true cut-off. The cut-off drifts | P | L81 | |
| K54 | Batch never changes. Mini-batch refits to the period's records. Online steps toward each record it gets wrong | P | L83 | bmo-run shows the shapes but not the method |
| K55 | Share of that day's records it gets right | P | L83 | |
| K56 | Online flat near 100%. Mini-batch saw-tooth between about 90 and 100%. Batch falls steadily to about 60% | F | bmo-run caption "falls further every day for the batch model and drops between updates for the mini-batch model", "online... within one unit", "1 percent" per unit | |
| K57 | Deeper | P | L403 "With 30 days the drops grow deeper, and with 7 they shrink" | |
| K58 | All stay near 100% | P | L403 | |
| K59 | Late answers; the cost of an update (computing, checking) | P | L403 | |
| K60 | No | P | L407 "Most problems can be handled with any of the three approaches"; L443 "both can be right" | |
| K61 | Faster drift means updating more often | P | L411 table | |
| K62 | No; hourly updates have no new answers to learn from | F (inferred) | bmo-labels caption "An update made today can learn only from the filled parts" | L416 states it outright |
| K63 | Computing and checking | P | L413 "Cost of an update: computing, checking" | |
| K64 | Missed fraud, spam | P | L414 | |
| K65 | Online: fast drift, and the answer (next price) arrives moments later | P | L428 | |
| K66 | Mini-batch daily or so, or scheduled batch retraining. Labels come from users marking spam | P | L429 | |
| K67 | Mostly mini-batch. The viewing is fed in as input; the model is not changed | P | L430 | |
| K68 | Mini-batch at least; online where a missed fraud costs enough | P | L431 | |
| K69 | No. Films slow (batch or mini-batch); shares fast (mini-batch or online) | P | L432 | |
| K70 | Separate questions meet in it: drift, rarity, late answers, cost, false alarms | P | L436 "because separate questions meet in it" | |
| K71 | Drift | P | L436 "Drift is the reason to update often" | |
| K72 | 20 | P | L436 | |
| K73 | When the customer reports a fraud, days or weeks later; genuine only after time passes with no complaint | P | L443 | bmo-labels shows only that answers fill in over the days |
| K74 | No; its answer is not known yet | F | bmo-labels: the "today" column is empty; caption "can learn only from the filled parts" | |
| K75 | Yes; each trains on its own data and weighs its own costs | P | L443 | |
| K76 | A genuine payment flagged as fraud | P | L445 | |
| K77 | Low | P | L445 | |
| K78 | No | P | L445 "decides how many payments are flagged, not how often the model learns" | |
| K79 | No. Updates only move boundaries between existing classes | F | bmo-newclass caption | |
| K80 | They move the boundary; they cannot add a class | F | bmo-newclass caption | |
| K81 | Label its examples as fraud (B); an update moves the boundary | F | bmo-newclass panel 1 "new fraud, as B", "the boundary moves" | L454 adds "once labelled examples arrive" |
| K82 | Labelled examples of C and a new three-class model | F | bmo-newclass panel 2 "a new model, 3 classes", "C new kind" | |
| K83 | Anomaly detection flags it; a person reviews; confirmed frauds become the labels | P | L454 | |
| TY1 | Batch; handwriting does not drift | P | L29, L476 | |
| TY2 | Concept drift; retrain on recent data, then update regularly | F | bmo-changes "2 pattern moves / update the model" (columns unchanged); bmo-run batch falling | The term is in L73 |
| TY3 | No; it needs a new model | F | bmo-changes "3 new column" with "device", "the model has no input for it", "build a new model" | |
| TY4 | Sunday: update sense. 64: training sense | F (inferred) | bmo-timelines "update each period" vs bmo-pieces "pieces of 4" | L55 gives the rule |
| X1 | No | P | L33 "no fixed number of records makes a mini-batch"; table "However many arrived" | bmo-timelines works against this (see below) |
| X2 | No, only that week | F | bmo-reads "weekly, reads one week" | |
| X3 | No | P | L77 | |
| X4 | No | P | L403 (two things that favour slower schedules), L407 | |
| X5 | No | P | L445 | |
| X6 | No | F | bmo-pieces caption "Training repeats the pass many times" | |
| X7 | Pattern moves (concept drift); update the model | F | bmo-changes strip 2 | The term is in L73 |
| X8 | 20 | F | bmo-pieces rule | |
| X9 | No; that is batch retraining | F | bmo-reads caption "A batch model retrained every week reads everything so far" | L27 "from scratch" |

## Not answerable

- **K37** (what else mini-batches make possible, and on what condition). The post never gives a second benefit or its condition, for example training on data too large to hold in memory, or computing several records at once on suitable hardware. Line 48 says only "the model is adjusted a little after each piece". This is a gap.

## Partial gaps (answered, but something is missing)

- **K51:** the term "reference data" is never used.
- **K36:** nothing links "one at a time" (bmo-pieces) to online learning in the training sense.
- **K27:** only the prose says that updates change the parameters.

## Number check

These are all correct:
- 20 x 3 = 60 h.
- 1,000,000 / 50,000 = 20.
- bmo-timelines: 16 records, 3 mini-batch updates at equal periods, 16 online updates each just after its record.
- bmo-offline: 20 equal blocks.
- bmo-reads: every bar's ends sit on the week ticks.
- bmo-pieces: 20 dots, 5 boxes of 4, adjustments 1, 5 and 20.
- bmo-changes: on a 0 to 100 scale the cut-offs sit at 40 and 62, with exactly 3 records (at 46, 53 and 58) between them.
- bmo-newclass: every point is on the correct side of each boundary.

bmo-run matches the demo code exactly: seed 3, 400 records a day, drift 0.35 a day, 14-day period.
- The batch accuracy path is identical, ending at 60.3%.
- Mini-batch steps fall on days 14, 28 ... 112, at 42.0, 46.4, 51.8, 57.2, 61.7, 66.8, 71.6, 76.3.
- The online model's largest gap is 0.81, so "within one unit" holds.
- Mini-batch never drops below 90.0%; online never below 99.0%.

The prose claims about the demo also hold:
- With no drift, the lowest any model reaches is 99.75%.
- The mini-batch model's lowest point is 94.8% with 7-day updates, 90.0% with 14, and 79.7% with 30.

These disagree:
1. **bmo-labels:** 30 columns are labelled "30 days ago" to "today". Thirty columns ending today start 29 days ago, so this is off by one. The aria-label repeats it.
2. **L75 and Test yourself 5:** the text says the IID assumption was "met in week 1", but the link goes to `week-02/07-data-and-iid/`, a later post in week 2. Either the week or the link is wrong. I did not open other posts to check which.
3. **bmo-run caption:** "falls further every day for the batch model". The drawn line (the demo data) rises on some days, for example day 3 and day 12. Only the trend falls.
4. **bmo-run, tiny:** the true-cut-off line is drawn one day ahead of the online rings, about 0.35 units. It cannot be seen.

## Figures that suggest something wrong

- **bmo-timelines:** every mini-batch period holds exactly 5 records (5, 5, 5, then 1 after the last update). Equal counts suggest a mini-batch is a fixed number of records, which is the X1 mistake the prose rules out. Making the counts uneven (for example 3, 7, 4) would fix it.
- **bmo-run:** the online model is drawn only as rings, evenly spaced every 12 days. Next to the mini-batch steps they can read as online update moments every 12 days. Nothing visible says they are samples of a model that changes after every record ("drawn as rings" is only in the aria-label).
- **bmo-changes:** these are small:
  - The accent-outlined squares in strip 2 are not explained in the caption, though the "3 records wrong" bracket carries them.
  - The strips have no scale, so 40 and 62 appear only in the aria-label.
  - Only a new column is drawn, while the prose also covers a missing one.
- **bmo-offline:** the kept run is always the last one. That is consistent with "trains again until the result is good enough", so it is not wrong, but a reader may take it that the last run is always the one kept.

All other arrows are labelled ("launch") or have no arrowhead.
