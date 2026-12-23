# Facts for "Where machine learning is used, and when to use it"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about" or "made-up".

## Links (full addresses, use each once or more)
- task, performance measure, experience. a search on a road map learns nothing from data. unstructured data. pass or fail rule. people still check a learned system and answer for it: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- a model right 99 times in 100 that misses every rare case: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- classification and regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- clustering, association rules: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- why a filter runs behind the spammers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/
- ways of retraining as data keeps arriving: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/
- measuring each kind of mistake, interpretability weighed against accuracy: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/

## What problem this solves
- machine learning suits: a decision made many times, from data, by a rule nobody can write down in full. unlocking a phone with a face, sorting mail into spam, flagging a card payment that may be fraud
- behind each use: a model trained on past cases, gives an answer for each new case
- some answers are wrong. what a wrong answer costs decides how the model is used, and whether a person checks its answers

## Uses, area by area. Figures `answers`, `route`, `recommend`
- most uses give one of three kinds of answer. a few, such as self-driving cars, combine several models
- `answers`: three columns
  - a category, one of a few named classes. face unlock, fraud check. called classification
  - a number, any value on a scale. route times, demand. called regression. (link both: supervised)
  - groups of alike cases, no answer given in advance. segmentation, photo tagging. called clustering (link)
- table of common uses, keep every row, two columns:

| Use | What the model works out |
| --- | --- |
| Phones: face unlock | whether the face is the owner's |
| Phones: autocorrect, next word | the word meant, or the next one |
| Phones: photo tagging | which photos show the same person |
| Transport: best route | each road's minutes at this hour |
| Transport: dynamic pricing | how many will travel on each date |
| Transport: extra buses at festivals | which routes will be busiest |
| Transport: self-driving cars | what is on the road around the car |
| Web: recommendations | what this person will want next |
| Web: sentiment analysis | whether a review is positive, negative or neutral |
| Marketing: customer segmentation | which customers behave alike |
| Marketing: demand forecasting | how much of a product will sell |
| Security: malware detection | whether a file is harmful |
| Security: biometric checks | whether a face or fingerprint is who it claims |
| Security: video surveillance | unusual movement of people or vehicles |
| Finance: card fraud detection | whether a payment fits the usual pattern |
| Finance: credit scoring, loans | how likely a borrower is to repay |
| Finance: forecasting | inflation, budgets, revenue |
| Finance: anti-money laundering | transactions that look like criminal money moving |
| Customer support: voice assistants, chatbots | what a spoken or typed question asks for |

- each row is a learning problem: a task, data about past cases (the experience), a way to score the answers (the performance measure) (link: what machine learning is)
- card fraud spelled out. task: flag fraud. data: past payments, each labelled fraud or genuine. score: false alarms and missed frauds, counted separately
- customer segmentation: the groups are then used, to decide what to offer each one, or to predict what each will buy
- a model is often one part of a larger program
- `route`: home to work, two ways. model predicts each road's minutes at this hour, from past traffic. a search, which learns nothing from data, adds the minutes and finds the fastest path
  - through A: 12 + 9 = 21 minutes, the fastest. through B: 7 + 18 = 25. the first road through B is quicker (7 against 12), the whole path is not
- dynamic pricing: a fare that follows demand, lower in the low season, higher when many want to travel. the model predicts the demand for each date
- recommendation engines: on shopping, film, music, book, travel and food delivery sites. banks use them for their own products
- a recommendation is usually a predicted score, how much this person will like each item. highest-scoring items are shown
- two common approaches, different evidence. question for the reader, before `recommend`: which film does each approach suggest to viewer B? -> similar people: film 3. similar items: film 4
- `recommend`, two panels, four films
  - similar people: viewer A watched 1, 2, 3. viewer B watched 1, 2. suggestion for B: film 3
  - similar items: genres in order crime, drama, comedy, crime. viewer B watched 1, 2. suggestion: film 4, crime like film 1
- **collaborative filtering**: recommending from what similar people chose. the people need not know each other
- **content-based recommendation**: suggests items like those the person already chose
- a third way, association rules: people who buy one item tend to buy another (link: unsupervised)
- a real site combines several such models
- sentiment analysis: sorts text (a review, a short post) into positive, negative, neutral. a phone maker sees what people praise and what they complain about
  - neutral is often the hardest class: a post of two or three words, or a hashtag alone, often has no clear word of praise or complaint. even people disagree about it
  - text is unstructured data: no fixed set of columns (link). so it belongs to a later subject
- voice assistants, chatbots: machine learning inside them
- the fraud check in a phone payment app: the same kind of model as the card fraud check

## How many mistakes are acceptable. Figures `outcomes`, `perday`, `cutoff`
- every model here gives some wrong answers. the cost differs by use:
  - film recommendation that misses: costs almost nothing, the viewer scrolls past
  - genuine card payment flagged: a message and some annoyance. missed fraud: costs the bank money
  - airport face check that accepts the wrong person, military radar that misses an aircraft: can cost far more
- acceptable number of mistakes depends on the use, and on which kind of mistake
- a yes or no model can be wrong in two ways
- **positive**: the answer the system is looking for. in a fraud check, "fraud". does not mean good
- `outcomes`, two by two table for a fraud check. the two mistakes outlined in colour

| | flagged | let through |
| --- | --- | --- |
| fraud | true positive, fraud caught | false negative, fraud missed |
| genuine | false positive, false alarm | true negative, correct |

- (the figure shows this table: no need to type it again)
- **false positive**: flagged, but fine. genuine payment called fraud, genuine mail sent to spam
- **false negative**: let through, but should have been flagged. unnoticed fraud, spam in the inbox
- they cost different amounts, so counted separately. one total can hide a model that is right 99 times in 100 and misses every case of the rare class (link: when the data is wrong)
- so an acceptable rate is stated for one kind of mistake at a time. rough figures, to show the scale:
  - card fraud check: about one false alarm in 10,000 genuine payments
  - airport face check: the wrong person accepted only about once in 100 million checks. military radar: an aircraft missed as rarely
  - at the gate the other mistake is cheap: a traveller wrongly stopped is checked by an officer, much like the bank's message
  - for the gate say "wrong person let in", not false positive or false negative: which name fits depends on what the check is looking for
- mistakes a day = rate times number of checks a day
- made-up volumes: bank 1,000,000 card payments a day, nearly all genuine. airport 100,000 travellers a day
- question for the reader, before `perday`: the bank's false alarms a day? -> 1,000,000 / 10,000 = 100
- `perday`: one dot = one mistake in one day. three rows
  - bank, false alarms: 100. fine, the cheap kind: 100 messages about payments the customers did make
  - gate at the bank's rate, wrong people let in: 100,000 / 10,000 = 10. too many, the costly kind
  - gate at its own rate: 100,000 / 100,000,000 = 0.001 a day. one in about 1,000 days, nearly three years
- most yes or no systems give each case a score and flag those above a **cut-off**. so they can be set to flag more or fewer
- question for the reader, before `cutoff`: which way must the cut-off move to miss fewer frauds, and at what cost? -> down. more false alarms
- `cutoff`: the same twelve payments, 4 frauds (triangles) and 8 genuine (squares), on the model's score from low to high, twice. mistakes filled in colour
  - flag more, low cut-off: 0 frauds missed, 3 false alarms
  - flag fewer, high cut-off: 2 frauds missed, 0 false alarms
- where scores of frauds and genuine payments overlap: moving the cut-off trades one kind of mistake for the other. condition: overlap. with no overlap a cut-off between them makes neither mistake
- where to set it: depends on what each kind costs. decided by the people who run the system, not by the model
- measuring each kind: link, judging a model

## A flag starts a check by a person. Figures `coffee`, `checkflow`, `structuring`
- card fraud detection looks for payments that do not fit the customer's usual pattern
- `coffee`: last 14 mornings of a customer who has bought one coffee every morning for two years. 13 mornings with 1, the last with 10. flagged, does not fit the pattern
- **anomaly detection**: finding cases that do not fit the usual pattern. the answer is still a category, fraud or not. anomaly detection is one way of finding it
- a flag does not prove fraud: the coffees may be for friends. blocking the card would annoy a good customer, who might move to another bank. so the bank asks first
- `checkflow`: two flows side by side, ask before blocking
  - unusual card payment -> "was it you?" by text or app message -> yes: carry on. no: block
  - unusual sign-in (new device, unusual country) -> **second factor**: a second proof, such as a code sent to the phone -> passed: carry on. failed (wrong or missing code): block
  - usually only a "no" or a failed code leads to a block
- **money laundering**: making money from crime look as if it came from a legal source, by passing it through accounts until its origin is hard to trace. anti-money laundering: flag, then check, on a larger scale
- United States: banks must report cash transactions over \$10,000 in a day. several by the same person on one day are added together. so criminals split a large sum into deposits below the limit, on different days. **structuring**: splitting to avoid the report. itself a crime
- `structuring`: same \$36,000 two ways. at once: over the limit, reported. four deposits of \$9,000, on different days: each just under, none reported under this rule. $4 \times 9{,}000 = 36{,}000$
- dollar prices in text typed `\$10,000`. in a figure caption write "10,000 dollars"
- **mule accounts**: accounts, often in someone else's name, used only to pass money on
- banks run models over the very many transactions of each day. patterns flagged: many deposits just under the limit, money moving quickly through new accounts
- flagged cases go to an investigator, who studies the accounts before anyone is accused. most flags turn out innocent. the review weeds out these false positives
- a person reviewing flags is normal in finance: a wrong action against a customer costs too much to leave to a model. people still check a learned system and answer for it (link: what machine learning is)

## Aside, deeper: self-driving cars and hard choices
- a moment where every choice harms someone: braking hard may hurt the passenger, driving on may hit a pedestrian
- no agreement: protect the people inside or the person outside? should age, disability or numbers count?
- modern form of the **trolley problem**: a runaway tram can be switched onto a track where it kills one person instead of five
- who answers for the choice is open too: the maker, the software developer, the owner, the passenger
- data cannot settle a choice about values: training needs examples with a right answer, and here people do not agree on one. so people set fixed rules (keep to traffic law, safety first) and answer for them

## A spam filter built two ways. Figures `spamtwo`, `rulesfail`, `words`
- two ways: rules written by a person, or learned from mail people have labelled. same cycle of work, only the second step differs
- `spamtwo`: study the spam -> write rules by hand, or train a model on labelled mail -> evaluate, good enough? -> yes: launch. no: analyse the errors, back to studying the spam
  - evaluating: counting how much spam is caught, and how much genuine mail is wrongly caught
- by hand. signs of spam a person can list: urgency ("urgent", "immediately"). distress or fear. a push to "click the link", often to an address that does not match the sender. offers that play on the fear of missing out. words such as "free", "credit card", "4U", "amazing"
- each sign becomes a rule. copy exactly:

```java
// Written by a person: each sign of spam is one rule.
static final String[] SIGNS = {
  "urgent", "immediately", "click the link",
  "free", "credit card", "4u", "amazing"
};

static boolean isSpam(String text) {
  String lower = text.toLowerCase();
  for (String sign : SIGNS) {
    if (lower.contains(sign)) {
      return true;
    }
  }
  return false;
}
```

- question for the reader, before `rulesfail`: run the code in your head on three mails. "Are you free on Friday?", "Your credit card statement", "Win a fr3e phone today". where does each go?
- `rulesfail`: the word list fails both ways. listed words underlined
  - mail 1: contains "free" -> spam folder. genuine: false positive
  - mail 2: contains "credit card" -> spam folder. genuine: false positive
  - mail 3: "fr3e" not listed -> inbox. spam: false negative
- each problem fixed by another rule or exception: trust mail from contacts, trust the bank's address, add "fr3e"
- months later: a long list. a new rule can break an old one. nobody remembers why line 212 is there
- rules describe last month's spam: a rule is written only after someone has seen the spam it blocks
- learned: train on mail labelled spam or genuine. **ham**: genuine mail
- learning algorithm looks for words unusually common in spam compared with ham
- made-up pile: 100 spam, 100 ham. question for the reader, before `words`: of "free", "urgent", "meeting", "the", which point to spam, which says nothing?
- `words`: how many mails of each kind contain the word, and the share of spam among the mails that contain it

| Word | Spam, ham | Spam share |
| --- | --- | --- |
| free | 60, 5 | 0.92 |
| urgent | 30, 2 | 0.94 |
| meeting | 2, 40 | 0.05 |
| the | 95, 96 | 0.50 |

- (the figure shows this table: no need to type it again)
- "free", "urgent" point to spam. "meeting" points away from it. "the": in almost every mail of both kinds, says nothing either way
- share for "free" = spam mails with it / all mails with it:

$$
\frac{60}{60 + 5} \approx 0.92
$$

- in this pile, a mail with "free" is spam about 92 times in 100. condition: this pile, half spam and half ham. a different mix gives a different share
- nobody typed "free is suspicious" or "ignore the word the". counted from labelled mail
- a real learning algorithm combines evidence from many words, and other features such as the sender, each measured from the data
- learned filter: much shorter program, easier to maintain, usually more accurate, given enough correctly labelled mail like the mail it will meet. the special cases are still there, in the labelled mail and in the numbers training produced
- comparison, keep every row:

| | By hand | Learned |
| --- | --- | --- |
| who works out the logic | a person, reading spam | training, from labelled mail |
| where the logic is kept | in the code | in the data and the trained numbers |
| when spam changes | a person writes and tests new rules | trained again on new labelled mail |
| why a mail was caught | the rule that fired | often hard to say |
| what it needs to start | someone who knows spam | many correctly labelled mails |
| what it misses | anything no rule covers | anything the labelled mail lacked |

- **interpretability**: how easily a person can see why a model gave its answer. the "why a mail was caught" row. weighed against accuracy: link, judging a model

## Retraining as spam changes. Figure `retrain`
- learned filter keeps up through new data. readers report "fr3e" mails as spam -> they join the labelled mail -> after the next training, "fr3e" is one more learned pattern
- `retrain`: loop of four. labelled mail, spam or ham -> train a new model -> evaluate, launch if good enough -> new mail reported as spam -> back to labelled mail
- no step needs a person to understand the new trick, so the loop can be automated, e.g. every night
- like a deployment pipeline with a test gate: a new model goes out only when its evaluation is good enough
- still depends on people: they design the loop, decide what counts as good enough, watch the labels coming in. many readers mark newsletters they are tired of as spam -> filter learns to treat those newsletters as spam
- a trick is learned only after mails using it are labelled, so the filter always runs a little behind the spammers (link: choosing a clustering)
- ways of retraining as data keeps arriving (link: batch, mini-batch, online)

## When to use machine learning. Figures `when`, `slices`, `twos`
- right tool when both hold: people cannot write the rule by hand, and there are many examples to learn from. known answers needed for the category and number uses. finding groups needs many cases, no answers
- `when`: two questions. rule known and fixed? yes: write it by hand, like payroll. no: many examples with known answers? no: too few examples. yes: machine learning
- payroll: rules written down and exact (so many days, at such a rate, this much tax). a model learned from past payslips: slower, less exact, sometimes wrong. same for the pass or fail rule (link: what machine learning is)
- a handful of recorded cases: too little, a few rows fit many different rules
- six typical situations where people cannot write the rule:
  1. people can do it for one case, not for all
     - sorting the objects in one photo into people, chairs, toys: easy. cameras in 100 kindergarten rooms, one photo a minute, eight-hour day: 100 × 60 × 8 = 48,000 photos a day
     - harder: medical scans. MRI scan: a stack of two-dimensional images, **slices**, together a three-dimensional picture. one scan can hold hundreds. **segmenting** an organ: marking it in every slice
     - `slices`: top row, five slices of one scan, the organ's shape changes from slice to slice. bottom row, the same slice in three people, differs in size, shape, position
     - by hand: far too slow. a fixed rule fails for both reasons in the figure. a model trained on scans experts have marked segments new scans, by the same method every time
  2. people have the skill, cannot explain it
     - recognising a friend's face, matching a fingerprint or face to a person (**biometrics**), recognising speech, reading handwriting
     - question for the reader, before `twos`: what makes a handwritten 2?
     - `twos`: five shapes, each written by someone as a 2. a plain one, one with a loop, three straight strokes, a long tail, one that could be read as a 7
     - any rule people have tried to write leaves out a real 2 or lets in something that is not one. what works: a large collection of shapes people wrote meaning 2, a model learns from it. not always right. neither is a person, nor a hand-written program
  3. nobody has the expertise
     - ground a rover meets on Mars: nobody has driven it. radio signal takes about 3 to 22 minutes each way, so no live steering. rover must judge the ground from its own camera images. learning from terrain images is one way. too many images for people to study, which is situation 1 again
  4. each person needs a different answer
     - personalised medicine: right treatment depends on a patient's history and treatments already tried. nobody can write separate rules for a million patients. a model with the history among its features can suit its answer to each. also recommendations, and what each person counts as spam
  5. pattern hidden in large data
     - shows only across thousands of cases and many features. signs of disease spread over dozens of test results, structure in DNA. people cannot find it by reading, so cannot write it as rules. also forecasting sales, prices, demand from years of records
  6. rules keep changing
     - spammers, fraudsters change methods. model can be trained again on new examples

## A pattern is not a cause. Figures `correlation`, `confounder`
- a model finds patterns: things that tend to occur together in its data
- **correlated**: two quantities that tend to change together across cases
- `correlation`: three small plots, one dot = one case. positive: both rise together. negative: one falls as the other rises. none: no pattern
- **causation**: changing the first changes the second
- a correlation does not show which causes the other, or whether either does. it can also be chance, more likely with few cases
- 2012, short paper in the New England Journal of Medicine: countries compared by chocolate eaten and Nobel prizes won, both per head. strong correlation, Switzerland top on both. numbers are real. eating chocolate does not help anyone win a Nobel prize
- question for the reader, before `confounder`: what third thing could raise both? -> wealth
- `confounder`: arrow = "raises". wealth of the country -> chocolate eaten per person, wealth -> Nobel prizes per person. dashed line between the two: go together, neither causes the other
- likely reason: rich countries can afford chocolate, a luxury, and spend more on research and universities, which leads to prizes
- **confounder**: a hidden common cause like this
- same thing in monitoring: two unrelated services slow every night at 2 a.m. likely cause: something that loads both, such as a backup job. restarting one does nothing for the other
- a model uses whatever correlations its data holds, cannot tell a cause from a common cause
  - for prediction: often fine. chocolate sales would estimate prizes fairly well, for countries like those it learned from, as long as the link through wealth holds
  - for deciding what to change: fails. more chocolate would not raise a country's wealth, or its prizes
  - knowing what a change will do needs the cause: usually an experiment, or knowledge of the field
- famous shopping story: people who bought diapers on Friday evenings often bought beer too. young parents sent out for diapers picked up something for the weekend. traced to a United States drugstore chain's receipts, early 1990s. accounts differ, the chain is said never to have moved the products together. best read as an illustration
- "people who buy X tend to buy Y": an **association rule** (link: unsupervised). plainer: milk with bread, milk with butter and eggs
- an association rule says two items go together, nothing about why. here the likely common cause: the shopper, a young parent at the end of the week
- a shop can still place the items together, or suggest one to buyers of the other: those uses need only that they go together. wrong to conclude that one purchase makes people buy the other

## Symbols
- none used. no symbols table

## To remember
- suits decisions made many times, from data, by a rule nobody can write in full. most uses give a category, a number or groups
- false positive: flags a case that is fine. false negative: misses one that should be flagged. each has its own acceptable rate, set by its cost. rate times number of checks = mistakes a day
- where a wrong action is costly, a flag starts a check by a person
- hand-written and learned spam filter: one cycle, only the build step differs. retraining can be automated, people still design and watch it
- rule known and fixed: write it by hand. not known, many examples: learn it
- a correlation can come from a confounder. often enough to predict with, not enough to decide what to change

## Test yourself
1. hospital model flags X-rays that may show a broken bone. a doctor looks at every flagged one. which mistake is worse, false positive or false negative? how should the model be set? -> false negative. missed fracture: patient untreated. false positive: a minute of a doctor's time to clear it. so set it to flag generously: more false alarms, fewer missed fractures
2. machine learning or not: tax on an invoice. faulty parts in photos from a production line, ten pictures a second. next song for one listener -> tax: no, rules known and exact. parts: yes, too many photos for people, a fault is hard to put into rules. songs: yes, each listener needs a different answer
3. spammers write "fr3e" for "free". what has to happen in each kind of filter before such mail is caught? -> by hand: a person notices, writes a rule, tests it, deploys it. learned: such mails get labelled spam, e.g. reported by readers, and the model is trained again on the updated mail. automated loop: on a later run, once enough are labelled
4. people who carry a lighter get lung cancer more often than people who do not. does the lighter cause it? would "carries a lighter" still help a model predict? -> no. smoking is behind both: smokers carry lighters, smoking causes lung cancer. smoking is the confounder. still helps prediction, the correlation is real. taking lighters away would not lower the risk
5. draw from memory the four outcomes of a spam filter, two by two. mark false positive, false negative. then name task, performance measure, experience -> columns: sent to spam, let into the inbox. rows: spam, ham. ham sent to spam: false positive. spam in the inbox: false negative. task: sort mail into spam or ham. performance: how much spam caught, how much ham wrongly caught. experience: the labelled mail
