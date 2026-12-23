# Facts for "Batch, mini-batch and online learning"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". The 50 GB runs, the 20 records, the drifting cut-off, the share of known answers by day: made-up. The kinds of learning, thresholds and false positives are already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- supervised, unsupervised, reinforcement: methods sorted by what the data holds: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/
- instance-based and model-based, one more way of sorting methods: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- training, validation and test sets, hyperparameters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- the loop that retrains a spam filter, false positives and cut-offs, anomaly detection: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- why a spam filter is always a little behind new tricks: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/
- feature extraction, the threshold (cut-off on one feature): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- first mention of the assumption that new rows come from the same distribution: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- that assumption explained, IID: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- mini-batches inside one training run, worked through with numbers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/

## What problem this solves. Figure `bmo-timelines`
- a model is trained on the data available at one moment. in most systems new data keeps arriving afterwards: emails, card payments, share prices
- three ways to handle the new data:
  - **batch learning**: trained once on all the data available, then left unchanged
  - **mini-batch learning**: updated at regular intervals, with the data gathered since the last update
  - **online learning**: updated with each new record as it arrives
- `bmo-timelines`: the same 15 new records (grey dots, uneven moments) handled three ways. accent bar = one update. batch: 0 updates. mini-batch: 3, one at the end of each period. online: 15
  - periods equal in time, holding however many records arrived: 3, then 7, then 4 (the 15th arrives after the last period)
  - all three rows start with a box, train: a first model, trained on historical data
- one way of sorting learning methods. independent of the sorting by what the data holds: answers, no answers, rewards (link). most supervised models can be trained in any of the three ways
- one more way of sorting: instance-based against model-based (link)
- which fits a problem: depends mostly on how fast the pattern in its data changes

## Batch learning: train once, then freeze. Figure `bmo-offline`
- trained on all the training data at once. "all" = all of the training set, after the split into training, validation and test sets (link)
- first model rarely the best. a person changes the **hyperparameters** (settings chosen before training, link), trains again, until the result is good enough. each run reads all the training data again
- question for the reader, before `bmo-offline`: 50 GB of data, 3 hours a run, twenty runs. how long?
- `bmo-offline`: $20 \times 3 = 60$ hours of computing, every run over all 50 GB. the last run, good enough, is frozen and launched. in production it answers new records, learns nothing
- because of the cost: done **offline** = away from the live system, before the model is put to use
- **frozen** model: its learned numbers no longer change
- any later change to a batch model, even one small setting: another full run
- to take in new data: train again from scratch on old and new data together, check, swap the new model in. the spam filter loop (link) does this every night or every week
- suits: a pattern that stays the same over time. example: reading handwritten digits. a 7 written next year looks like a 7 written last year
- does not suit: fast-changing data such as share prices. a model frozen last month knows nothing of what happened since. full retraining at each move of the market costs too much

## Updating after launch. Figure `bmo-reads`
- when data keeps flowing in and its patterns change: the model has to go on learning after launch
- mini-batch: collect records for a period (a day, a week, a fortnight), update the model with that batch, start collecting again
  - the designer chooses the period, from how fast the pattern changes and how much data a period brings
  - no fixed number of records makes a mini-batch in this sense
- question for the reader, before `bmo-reads`: a model is updated every week. how much data does the fourth update read?
- `bmo-reads`: bar = the data one run reads. weeks 1 to 4 after the historical data
  - batch model retrained weekly: reads everything so far. fourth run: the historical data and all four weeks
  - mini-batch update: reads only the latest week. fourth update: week 4 alone
- so: batch training repeated every week is still batch learning. mini-batch learning = each update reads only the new records
- online learning = also **incremental learning**: the model changes a little with each record, learning never stops
- mini-batch and online updates both change the model's **parameters**, the numbers it learned in training. here they differ only in when the updates happen
- comparison with data pipelines, for this reader:
  - batch: a job that reads the whole table on each run
  - mini-batch: a scheduled job that picks up only the records added since its last run
  - online: a stream processor whose running state is the model
- the three names describe what comes after the first training run. the first run: usually batch training on historical data, for all three
- an online model could start blank, but its first answers would be guesses. a fraud system cannot afford that. so the fraud model is trained on past payments first

## Two meanings of "mini-batch". Figure `bmo-pieces`
- a second sense, used in later weeks where models are trained step by step (link: week 4): inside one training run, the training data is cut into small pieces, often of 32 records. the model is adjusted a little after each piece
- 32: a common default, not a rule
- question for the reader, before `bmo-pieces`: 20 training records, one pass. how many adjustments if fed whole? in pieces of 4? one at a time?
- `bmo-pieces`: dots = 20 records, accent bar = one adjustment. whole: 1. pieces of 4: $20 / 4 = 5$. one at a time: 20. first row = batch learning in this second sense, last row = online learning in it. training repeats the pass many times
- telling them apart: a period of time ("every week") points to the first sense. a number of records ("32 per batch") to the second

| | Update schedule | Inside one training run |
| --- | --- | --- |
| When | After launch | During training |
| A batch is | The records of one period | A small piece of the training data |
| Its size | However many arrived | Chosen in advance, often 32 |
| The model changes | Once per period | After every piece |

## What can change. Figure `bmo-changes`
- "the data keeps changing" can mean three things, each with its own response
- question for the reader, before `bmo-changes`: new records with the same pattern, a pattern that moves, columns that change. which one can no update schedule fix?
- `bmo-changes`, three strips. new records on one feature, x. triangles = upper class, squares = lower class. dashed line = where the classes really divide. accent mark below = the old model's cut-off
  1. same pattern: true cut-off and model's cut-off agree. keep the model. new records only refine a model that already works
  2. pattern moves: true cut-off has moved up, the model's has not. three squares between the two, outlined in accent, now wrong. update the model
  3. columns change: a new column, device. the model has no input for it. build a new model. the same when a column stops being recorded
- case 3, why: the model was built for the old columns. holds whatever the schedule
- case 2 = the one mini-batch and online learning are mainly for = **concept drift**: a change over time in the relation between the features and the answer
- a model trained before the drift goes on giving the old answers. results get worse although the columns are unchanged
- share price example: features fixed when the model is designed: recent prices, trading volumes. a prominent politician makes a statement, the market reacts, the learned patterns hold less well
  - question a reader has: do the columns change too, then? no. the statement is not a feature, the model never reads it. feature extraction (link) stays the same. only the pattern in the market data changes
- spam and fraud drift: spammers and fraudsters change their methods once the old ones get caught
- drift breaks an assumption: new records come from the same distribution as the training records. first met in week 1 (link), explained under IID (link)
- question a reader has: is it then simply textbook facts for batch, transactions for the other two? a rough guide only
  - **reference data** = data that rarely changes, such as facts in a textbook: suits batch
  - transaction data: often needs updates
  - what decides: whether the pattern drifts. transactions arrive every second, but if their pattern holds, a batch model trained again now and then is enough

## Three models while the pattern drifts. Figure `bmo-run`, demo `driftrun`
- made-up records. one feature, $x$, from 0 to 100, spread evenly. upper class when $x$ is above a cut-off = the threshold (link), the simplest classifier. 400 records a day, 120 days. the true cut-off moves
- same first model for all three, fitted to 30 earlier days. then:
  - batch: never changes
  - mini-batch: every 7, 14 or 30 days its cut-off is fitted again, to the records since its last update and no others
  - online: for each record it gets wrong, its cut-off moves a small step towards that record
- **accuracy** for a day = share of that day's records the model gets right
- question for the reader, before `bmo-run`: fast drift. which model falls furthest behind?
- `bmo-run`: fast drift, mini-batch update every 14 days. top: cut-offs (each model's one parameter). bottom: accuracy
  - true cut-off (dashed): from 40 to about 82
  - batch: cut-off stays at 40. accuracy falls over the run, from 100 to about 60 percent
  - mini-batch: climbs in steps, ends at about 76. accuracy drops between updates, jumps back at each one. never below 90 percent
  - online: within one unit of the true cut-off throughout. accuracy never below 99 percent. it changes after every record. the rings are samples every 12 days, not its update moments
  - why the gap costs accuracy: the records between a model's cut-off and the true one are the wrong ones. records evenly spread over 0 to 100, so one unit of gap costs about 1 percent. end of the run, batch: gap about 42, so about 58 percent expected, 60 measured on that day's 400 records
- demo `driftrun`: opens on the same run, finished. buttons below the chart
  - drift: none, slow, fast. mini-batch every: 7, 14, 30 days. back, play, step: move through the days
  - above the chart: some of that day's records, true cut-off dashed, each model's cut-off
  - predict before tapping "30 days": what happens to the mini-batch model's drops?
  - results, fast drift, lowest daily accuracy of the mini-batch model: every 7 days about 95 percent. 14 days 90. 30 days about 80. so a longer wait, deeper drops
  - no drift: all three stay near 100 percent. a model trained once keeps working
- left out of the demo, both favour slower schedules in real systems: the right answer often arrives days later (here at once). an update costs computing time and checking (here nothing)

## Choosing an approach for a problem
- most problems can be handled with any of the three. the choice depends on what the system is for
- four things to weigh:

| What to weigh | Update less often | Update more often |
| --- | --- | --- |
| How fast the pattern drifts | Slowly, or not at all | Quickly |
| How soon right answers arrive | Late | Soon |
| Cost of an update: computing, checking | High | Low |
| Cost of a stale model: missed fraud, spam | Low | High |

- why the second row: an update needs records with their right answers. answers once a fortnight: hourly updates have nothing new to learn from
- a "Try it" with its own closed answers, before the fraud section. which approach suits each?
  1. predicting share prices -> online. prices change by the second, the pattern shifts quickly, as after a public statement. the right answer, the next price, arrives moments later, so every record can be learned from
  2. filtering spam -> mini-batch, every day or so, or batch training repeated on a schedule. spammers change their wording, so the pattern drifts, but over days. labels come from users marking mail as spam. why a filter is behind new tricks (link)
  3. recommending what to watch next on a video streaming service -> mostly mini-batch. "streaming" says how the video is delivered, nothing about how the model learns. tastes change slowly. reacting at once to what was just watched: that viewing is given to the model as input, the model itself is unchanged. online updates only where the model itself must change quickly
  4. detecting fraud in card payments -> mini-batch at least. online where a missed fraud costs enough. fraudsters adapt
  5. recommending things in general: films and books, or shares to buy -> depends on what is recommended. tastes in films and books change slowly: batch or mini-batch. share prices change quickly: mini-batch or online

## Fraud detection, and a new kind of fraud. Figures `bmo-labels`, `bmo-newclass`
- the hardest of the five to place: several separate questions meet
- question 1, drift: a model trained last year misses this year's tricks. the reason to update often
- question 2, how fast answers arrive:
  - fraud is rare. one fraud in 50,000 payments, a bank with a million card payments a day: $1{,}000{,}000 / 50{,}000 = 20$ frauds a day
  - a fraud is often confirmed only when the customer reports it, days or weeks later. a genuine payment is known to be genuine only after time passes with no complaint
  - question for the reader, before `bmo-labels`: can an update made today learn from yesterday's payments?
  - `bmo-labels`: one column per day, from 30 days ago to today. filled part = share of that day's payments whose right answer is known. nearly all for the oldest, none for today. so from yesterday's: very little. shape made up
  - whatever the schedule: the model learns only from payments whose answer is known
- question 3, cost: one company may learn from every confirmed fraud at once, another weekly. both can be right: each trains on its own data and weighs its own costs
- question 4, how many false alarms to accept: separate from how often to update
  - false positive here = a genuine payment flagged as fraud (link)
  - the model scores each payment, flags those above a cut-off. a company that would rather check a hundred genuine payments than miss one fraud sets the cut-off low
  - the cut-off decides how many payments are flagged. it says nothing about how often the model learns
- question 5, a new kind of fraud
  - a classifier can give only the classes it was trained with. say A genuine, B fraud
  - question for the reader, before `bmo-newclass`: can updates teach it a third class, C, for a new kind of fraud?
  - **decision boundary** = the border between the region given one class and the region given another. updates change the parameters, which moves the boundary
  - `bmo-newclass`: the same payments, two ways, squares A, triangles B. top, an update: the new payments labelled B, the boundary moves from its old place (dashed) to take them in. bottom, a new class: the new payments are diamonds, C. a new model with three classes, two boundaries
  - condition: a classifier whose list of classes was fixed when it was built. then no update schedule adds a class
  - only needs to be caught as fraud: updates can teach the model to call it B, once labelled examples arrive
  - must be a class of its own: collect labelled examples of C, train a new model with three classes
  - until then: **anomaly detection** (link), flagging payments that do not fit the usual pattern. often catches the new kind, not always. a person reviews the flags. the confirmed frauds become the labelled examples the classifier needs

## To remember
- batch: trained once on all the training data, offline. the launched model learns nothing more
- mini-batch: a launched model updated each period with that period's data. online (incremental): with every record. all three normally start from a first model trained on historical data
- "mini-batch" also = a piece of the training data inside one training run, often 32 records. the sense later weeks use
- concept drift = a change over time in the relation between the features and the answer. the main reason to update. new columns need a new model
- how often to update: the drift, how soon answers arrive, the cost of an update, the cost of a stale model
- updates move a classifier's decision boundary. they do not add a class to a fixed list

## Test yourself
1. a model reads the amounts handwritten on bank cheques. which approach, why? -> batch. the way people write digits does not change from year to year, no drift, a model trained once keeps working
2. a shop's demand forecast, batch-trained a year ago. columns unchanged, errors growing month by month. what has most likely happened, what to change? -> concept drift: the relation between the features and demand has changed. retrain on recent data, then update regularly: weekly by mini-batch, or online if sales figures arrive all the time
3. a bank adds a column to its payment records: type of device used. can its online fraud model start using it through normal updates? -> in general no. built for the old columns, updates adjust only the parameters it has. a new model has to be built and trained with the new column
4. "the model is updated with a mini-batch every Sunday". "training uses mini-batches of 64". which sense is each? -> first: update schedule, the batch is a week's records. second: inside training, pieces of 64 records, an adjustment after each
5. which assumption does concept drift break, and what does it say about the new records a model meets? (link: IID) -> that they come from the same distribution as the training records, part of IID
6. draw the three timelines from memory: first training run, new records arriving, when each kind of model is updated -> each starts with a training box, records arriving after it. batch no updates. mini-batch one at the end of each period. online one after every record

(The only symbol is $x$, explained where it is used: no symbols table.)
