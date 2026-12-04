# Blind test: week 1 post 02, after the picture-first rewrite

I read only the post: `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used.md`. I edited nothing.

Where each answer came from:

- **F**: the figures and captions alone (pass 1).
- **P**: needs the prose (pass 2).
- **N**: not answerable from the post.

**Result:** the figures and captions alone answer 27 of the 89 questions. The other 62 need the prose. Every question can be answered from the post, but four answers are weak (K5, K17, K35, K45); they are listed under "Gaps". Five figures could mislead a reader who sees only the figures. One possible number slip: "two years" in the coffee caption against "a customer of twenty years" in the prose.

## Answers

| Q | Answer | From | Quote that carries it | Note |
| --- | --- | --- | --- | --- |
| K1 | Made many times, from data, by a rule nobody can write in full. | P | "used where a decision is made many times, from data, by a rule that nobody can write down in full" | |
| K2 | A model trained on past cases; it gives an answer for each new case. | P | "Behind each use is a model trained on past cases, which gives an answer for each new case." | |
| K3 | What a wrong answer costs. | P | "what a wrong answer costs decides how the model is used and whether a person checks its answers" | |
| K4 | Best route: each road's minutes at this hour. | F | route caption: "The model predicts how long each road will take at this hour, from past traffic." | The table row says the same. |
| K5 | Task: whether a payment fits the customer's usual pattern. Data: past cases (the customer's past payments). Score: false alarms and missed frauds, counted separately. | P | Table: "Whether a payment fits the usual pattern"; "a task, data about past cases, and a way to score the answers"; "The two cost different amounts, so they are counted separately." | Weak. The reader must put it together from three sections. The post never names the data for fraud, or says whether it is labelled. |
| K6 | Demand forecasting: a number. Segmentation: groups. Face unlock: a category. | F | answers figure: "demand" under "A number", "segmentation" under "Groups", "face unlock" under "A category" | The figure says "demand" and "segmentation"; the full names are in the table. |
| K7 | To decide what to offer each group, or to predict what each will buy. | P | "used to decide what to offer each one, or to predict what each will buy" | |
| K8 | A predicted score for how much the person will like each item; the highest-scoring items are shown. | P | "a predicted score for how much a person will like each item, and the highest-scoring items are shown" | |
| K9 | Learned: each road's minutes. Not learned: the search for the fastest path. | F | route: "road minutes: from the model", "fastest path: from a search" | |
| K10 | The demand (how many will travel) on each date. | P | "a model predicts the demand for each date" | |
| K11 | Any two of shopping, film, music, book, travel, food delivery, banks. | P | "on shopping, film, music, book, travel and food delivery sites, and banks use them" | The figure shows films only. |
| K12 | It suggests what people with similar choices chose. | P | "Recommending from what similar people chose is called collaborative filtering" | The recommend figure ("Similar people") shows how it works; the name is only in the prose. |
| K13 | Content-based suggests items like those the person chose; collaborative uses what similar people chose. | P | "Content-based recommendation suggests items like those a person already chose." | The lower panel ("Similar items", genre row) shows it; the name is only in the prose. |
| K14 | Association rules: people who buy one item tend to buy another. | P | "Association rules link items a third way, people who buy one item tending to buy another" | |
| K15 | Positive, negative, neutral; what people praise and what they complain about. | P | "so that a phone maker can see what people praise and what they complain about" | |
| K16 | Short posts or a hashtag alone often have no clear word of praise or complaint, and people disagree about them. | P | "often has no clear word of praise or complaint, and even people disagree about it" | |
| K17 | Text is unstructured data. | P | "Text is unstructured data, so this belongs to a later subject of the course." | Weak. "Unstructured data" links to post 01 and is not explained here. The reason works only for a reader who remembers that post. |
| K18 | The card fraud check. | P | "a phone payment app's fraud check is the same kind of model as the card fraud check" | |
| K19 | Film recommendation, then card fraud check, then airport face check. | P | "A film recommendation that misses costs nothing ... a missed fraud costs the bank money. An airport face check that accepts the wrong person ... can cost far more." | |
| K20 | The use, and which kind of mistake it is. | P | "depends on the use, and on which kind of mistake it is" | |
| K21 | "Fraud" is the positive; positive does not mean good. | P | "positive names the answer the system is looking for, and does not mean good" | The outcomes figure shows flagged fraud as "true positive", but not that positive does not mean good. |
| K22 | Fraud flagged: true positive. Fraud let through: false negative. Genuine flagged: false positive. Genuine let through: true negative. | F | outcomes figure, all four cells | |
| K23 | False positive. | F | rulesfail: "genuine: false positive" | |
| K24 | False negative. | F | rulesfail: "spam: false negative" | |
| K25 | The two kinds cost different amounts, and a single total can hide a model that misses a whole rare class. | P | "The two cost different amounts, so they are counted separately." | |
| K26 | About 1 false alarm in 10,000; about 1 wrong accept in 100 million. | F | perday: "1,000,000 checks, 1 in 10,000", "100,000 checks, 1 in 100 million"; caption: "The bank's 100 false alarms", "one gets through" | The prose gives the same rates. |
| K27 | Cheap: a traveller wrongly stopped. Costly: accepting the wrong person. | P | "At the gate the other mistake is cheap: a traveller wrongly stopped is checked by an officer" | The costly mistake is in perday; the cheap one is only in the prose. |
| K28 | 100. | F | perday: "1,000,000 checks, 1 in 10,000", "100: fine" | 1,000,000 / 10,000 = 100. Correct. |
| K29 | The same rate gives mistakes of different cost: a message to a customer, or a wrong person through a gate. | F | perday caption: "100 messages about payments the customers did make, a cost it can carry ... the airport would let 10 wrong people through" | Only the prose states the general rule ("their cost differs by use"). |
| K30 | Fewer missed frauds, more false alarms. | F | cutoff caption: "Flagging more misses no fraud and raises three false alarms" | |
| K31 | The people who run the system, from what each kind of mistake costs. | P | "Where to set it depends on what each kind costs, and the people who run the system decide." | |
| K32 | It does not fit the customer's pattern of one coffee a morning. | F | coffee caption: "The model flags that payment because it does not fit the pattern." | |
| K33 | Finding cases that do not fit the usual pattern. | P | "Finding cases that do not fit the usual pattern is called anomaly detection." | |
| K34 | It asks the customer "was it you?" and blocks only on "not mine". A flag does not prove fraud, and blocking a good customer may lose them. | P | checkflow: "Ask: was it you?", "instead of a block"; prose: "A flag does not prove fraud ... who might move to another bank, so the bank checks first." | The figure shows what the bank does; the reason needs the prose. |
| K35 | It asks for a second factor. | F | checkflow caption: "a sign-in from a new device or an unusual country is asked for a second factor" | The post never explains "second factor" or "failed challenge". |
| K36 | Making money from crime look as if it came from a legal source, by passing it through accounts. | P | "making money from crime look as if it came from a legal source, by passing it through accounts until its origin is hard to trace" | |
| K37 | Splitting a large sum into deposits under the reporting limit, so that none is reported. | F | structuring: "four of $9,000", "none reported", "$10,000 limit"; caption: "none of which is reported by itself" | The prose adds that structuring is a crime and that the limit is a US rule. |
| K38 | An account, often in someone else's name, used only to pass money on. | P | "accounts, often in someone else's name, used only to pass money on" | |
| K39 | Many deposits just under the limit; money moving quickly through new accounts. | P | "many deposits just under the limit, or money moving quickly through new accounts" | |
| K40 | An investigator studies the accounts; most flags turn out innocent (false positives). | P | "Every flag goes to an investigator ... Most flags turn out to be innocent" | |
| K41 | A wrong action against a customer costs too much to leave to a model. | P | "because a wrong action against a customer costs too much to leave to a model" | |
| K42 | Braking hard may hurt the passenger; driving on may hit a pedestrian. | P | "braking hard may hurt its passenger, and driving on may hit a pedestrian" | |
| K43 | A runaway tram can be switched onto a track where it kills one person instead of five. | P | "a runaway tram can be switched onto a track where it kills one person instead of five" | |
| K44 | The maker, the software developer, the owner, the passenger. | P | "(the maker, the software developer, the owner or the passenger)" | |
| K45 | Choices about values cannot be learned from data; people set them as fixed rules. | P | "Choices about values cannot be learned from data: people make them as fixed rules" | Weak. The post states the claim but gives no reason. "Nobody agrees whether it should protect ..." comes close, but the post does not connect it to the claim. |
| K46 | Study the spam, build the filter (rules or a model), evaluate. If not good enough, analyse the errors and go back; if good enough, launch. | F | spamtwo: "Study the spam", "Write rules / Train a model", "Evaluate good enough?", "no: Analyse errors", "yes: Launch" | |
| K47 | The second step. | F | spamtwo caption: "Only the second step differs." | |
| K48 | Words of urgency; a push to "click the link"; words such as "free" or "credit card". | P | "words of urgency ... a push to 'click the link' ... words such as 'free', 'credit card', '4U' and 'amazing'" | rulesfail shows only two listed words. |
| K49 | False positive: "Are you free on Friday?". False negative: "Win a fr3e phone today". | F | rulesfail, rows 1 and 3 | |
| K50 | It becomes a long list where a new rule can break an old one and nobody remembers why a line is there. | P | "a new rule can break an old one and nobody remembers why line 212 is there" | |
| K51 | A rule can only be written after someone has seen the spam it blocks. | P | "a rule can only be written after someone has seen the spam it blocks" | |
| K52 | Ham is genuine mail. The algorithm looks for words unusually common in spam compared with ham. | P | "genuine mail is called ham. The learning algorithm looks for words that are unusually common in spam compared with ham." | The figures use "ham" without defining it. |
| K53 | 60 spam, 5 ham. | F | words: "60 spam", "5 ham" | |
| K54 | 60 / 65, about 0.92. | F | words: "0.92"; caption: "the share of spam among the mails that contain it" | The prose shows the fraction. Correct. |
| K55 | It is in almost every mail, spam or ham. | F | words caption: "'the' is in almost every mail, so it says nothing either way" | |
| K56 | Nobody; it was counted from labelled mail. | P | "Nobody typed 'free is suspicious' ... these facts were counted from labelled mail." | |
| K57 | Into the labelled mail and the numbers training produced. | P | "The special cases are still there, in the labelled mail and in the numbers training produced from it." | |
| K58 | Hand-written: needs someone who knows spam, and misses anything no rule covers. Learned: needs many correctly labelled mails, and misses anything the labelled mail lacked. | P | the comparison table, last two rows | |
| K59 | How easily a person can see why a model gave its answer. | P | "How easily a person can see why a model gave its answer ... is called interpretability" | |
| K60 | The "fr3e" mails must be reported as spam and join the labelled mail; then a new model must be trained, evaluated and launched. | F | retrain: "New mail reported as spam", then "Labelled mail", then "Train a new model", then "Evaluate, launch if good enough" | The prose says the same: "When readers report mails that say 'fr3e' as spam ..." |
| K61 | No step needs a person to understand the new trick. | F | retrain caption: "None of its four steps needs a person to understand the new trick, so the loop can be automated" | |
| K62 | The evaluation step: launch only if good enough. | F | retrain: "Evaluate, launch if good enough" | The comparison with a test gate is only in the prose. |
| K63 | Any two of: designing the loop, deciding what counts as good enough, watching the labels. | P | "A person designs it, decides what counts as good enough, and watches the labels coming in" | |
| K64 | The filter learns to treat those newsletters as spam. | P | "the filter learns to treat those newsletters as spam" | |
| K65 | No. It learns a trick only after mails that use it are labelled. | P | "The loop also learns a trick only after mails that use it have been labelled" | |
| K66 | The rule is not known and fixed, and there are many examples with known answers. | F | when: "Rule known and fixed?" no, then "Many examples? with known answers" yes, then "Machine learning" | |
| K67 | 48,000. | P | "100 × 60 × 8 = 48,000 photos in an eight-hour day" | Correct. |
| K68 | Marking the organ in every slice of the scan. A fixed rule fails because organs differ in size, shape and position between people. | P | slices caption: "Segmenting an organ means marking it in every slice"; prose: "a fixed rule fails because organs differ in size, shape and position between people" | The caption says what segmenting is; the reason needs the prose. See the slices note below. |
| K69 | Every rule leaves out a real 2 or lets in something that is not one. | P | "Every rule either leaves out a real 2 or lets in something that is not one." | The twos figure shows the variety and a 2 that looks like a 7. Only the prose states the conclusion. |
| K70 | A large collection of shapes people wrote meaning 2. | P | "The only definition that works is a large collection of shapes people wrote meaning 2" | |
| K71 | A radio signal takes 3 to 22 minutes each way, so the rover cannot be steered live. | P | "a radio signal takes about 3 to 22 minutes each way, so the rover cannot be steered live" | The range is right for Mars. |
| K72 | Each patient needs a different answer, and there are a million patients. | P | "nobody can write separate rules for a million patients" | |
| K73 | People cannot find the pattern by reading the data. | P | "People cannot find it by reading the data, so they cannot write it as rules." | |
| K74 | Rules that keep changing. | P | "a problem whose rules keep changing, as spammers and fraudsters change their methods" | |
| K75 | No. Its rule is known and fixed, so write it by hand. | F | when: "Rule known and fixed?" yes, then "Write it by hand, like payroll" | The prose adds that a model would be a slower, less exact copy. |
| K76 | A few rows fit many different rules. | P | "a handful of recorded cases is too little to learn from, because a few rows fit many different rules" | The when caption says only "too little to learn from". |
| K77 | Correlated: the two tend to change together. Causation: changing one changes the other. A correlation does not show which causes which, or whether either does. | P | "tend to change together across cases"; "when changing the first changes the second"; "does not show which of the two causes the other, or whether either does" | |
| K78 | Countries that eat more chocolate per head win more Nobel prizes per head. Chocolate does not help. | F | confounder: "go together", "neither causes the other" | The prose adds the 2012 study and Switzerland. |
| K79 | A hidden common cause of both; here, the country's wealth. | P | "A hidden common cause like this is called a confounder." | Wealth is in the figure; the term is only in the prose. |
| K80 | Something that loads both, such as a backup job. Restarting one does not help the other. | P | "the cause is usually something that loads both, such as a backup job, and restarting one does nothing for the other" | |
| K81 | Often enough to predict; not enough to decide what to change. | P | "For prediction that is often fine ... For deciding what to change it fails" | |
| K82 | Not very: accounts differ, and it is best read as an illustration. | P | "accounts differ ... so it is best read as an illustration" | |
| K83 | "People who buy X tend to buy Y", for example milk with bread. | P | "A rule 'people who buy X tend to buy Y' is an association rule ... milk with bread" | |
| K84 | Yes. It must not conclude that one purchase makes people buy the other. | P | "those uses need only that the items go together; it would be wrong to conclude that one purchase makes people buy the other" | |
| X1 | No, not where frauds and genuine payments overlap. | P | "Where frauds and genuine payments overlap, moving the cut-off trades one kind of mistake for the other." | The cutoff figure shows the overlap (the lowest fraud scores sit below the highest genuine payment) but does not point it out. |
| X2 | The counts alone do not decide it; the cost of each kind of mistake does. If the airport's 10 are wrong people let through, the airport is worse. | P | "depends on the use, and on which kind of mistake it is" | perday shows the airport case ("10: too many"); the general rule is in the prose. |
| X3 | No. They go together, although neither causes the other. | F | confounder: "go together", "neither causes the other" | |
| X4 | The model finds each road's minutes; a search finds the fastest path. | F | route: "road minutes: from the model", "fastest path: from a search" | |
| X5 | 20 a day. A person, such as a doctor, should check each one. | P | "A rate times the number of checks gives the mistakes a day."; heading "A flag starts a check by a person" | 20,000 / 1,000 = 20. Test yourself 1, where a doctor checks every flagged X-ray, is the closest example. |

## Not answerable

None. A quote in the post carries every answer.

## Gaps: answers the post gives only weakly

- **K5.** The post never gives the task, data and scoring for card fraud together. A reader must join the table row, the "a task, data about past cases" sentence and the outcomes section. It never says what the fraud data is (past payments), or whether each payment is labelled fraud or genuine.
- **K17.** The reason given, "Text is unstructured data", depends on a term explained in another post.
- **K35.** The post never explains "second factor" or "failed challenge".
- **K45.** The aside says value choices cannot be learned from data but gives no reason. The missing step: training needs examples with a right answer, and here people do not agree on one.
- **Fraud check: classification or anomaly detection?** The answers figure puts "fraud check" under "A category ... classification". The prose calls the same task anomaly detection. The post does not explain how the two fit together: the answer is a category, and the method finds payments that do not fit the pattern. A reader may think they contradict each other.
- The prompt "place each use under one of the three kinds" has no answers. Some rows (video surveillance, anti-money laundering, self-driving cars) do not clearly fit any of the three kinds.

## Figures that could suggest something wrong

1. **perday.** The rows do not say which kind of mistake they count. The bank row counts the cheap kind (false alarms) and the gate row counts the costly kind (wrong people let through), so "Gate, same rate" applies a false-alarm rate to a different mistake. Without the caption, the figure suggests the airport tolerates fewer mistakes of every kind. The prose says the airport's other kind of mistake is cheap: a traveller wrongly stopped is "much like the bank's message". Labelling each row with its mistake ("false alarms", "wrong people through") would fix this.
2. **checkflow.** Each column draws only the path to a block. The figure leaves out the other outcome, where the customer says "it was me" or passes the second factor and carries on. A reader of the figure alone may think every flag ends in a block. The caption corrects this ("Usually only 'not mine' or a failed challenge leads to a block").
3. **slices.** The figure shows the organ changing shape between slices of one scan, and the caption says so. The prose gives a different reason a fixed rule fails: organs differ "between people". The figure does not show that reason, so a reader of the figure alone gives the wrong one.
4. **words.** Only the share for "free" (0.92) is in the accent colour, although "urgent" has the higher share (0.94). The figure does not say what the colour means, so it may read as "free is the strongest sign".
5. **route.** All four roads are drawn the same length, and the caption says "the first road through B is shorter". The caption means quicker (7 minutes against 12), but next to lines of equal length, "shorter" reads as distance. "Quicker" would avoid this.

## Numbers checked

All of these agree:

- route: 12 + 9 = 21 and 7 + 18 = 25. The first road through B (7) is quicker than the first through A (12), as the caption says.
- perday: 1,000,000 / 10,000 = 100, and 100 dots are drawn (4 rows of 25). 100,000 / 10,000 = 10, and 10 dots are drawn. 100,000 / 100,000,000 = 0.001 a day, or one in 1,000 days, which is 2.7 years ("nearly three years").
- cutoff: 4 frauds and 8 genuine payments make 12. Low cut-off (x = 160.3): all 4 frauds and 3 genuine payments (the filled ones) are to its right, so 0 missed and 3 false alarms. High cut-off (x = 234.2): 2 frauds are to its left and filled, and no genuine payment is to its right (the highest ends at x = 211.9), so 2 missed and 0 false alarms.
- coffee: 13 bars of 1 plus one bar of 10 make 14 mornings. The heights, 8 and 80, are on the same scale.
- structuring: 4 × 9,000 = 36,000. The bar heights, 108 and 27, are both 3 units per thousand dollars. The dashed limit is 30 units above the base, which is 10,000, and each 9,000 bar ends just under it.
- words: 60/65 = 0.923, 30/32 = 0.938, 2/42 = 0.048 and 95/191 = 0.497, all rounded correctly. Every bar is drawn at 1.4 units per mail; the outlined bars are 1 unit shorter to allow for their outline.
- rulesfail: the underlines sit exactly under "free" and "credit card". The Java list catches the first two mails and not "Win a fr3e phone today", as drawn.
- prose: 100 × 60 × 8 = 48,000. 60 / (60 + 5) is about 0.92, so "about 92 times in 100" is right. The Mars signal time of 3 to 22 minutes each way is right.

One possible disagreement:

- **coffee caption against the prose.** The caption says the customer "has bought one coffee every morning for two years". The next paragraph speaks of "Blocking the card of a customer of twenty years". Both can be true (a customer of the bank for twenty years with a coffee habit of two), but it reads like a slip. Using the same number in both places would avoid the question.

A small mismatch that does not change the result: the prose gives the bank's rate as "one false alarm in 10,000 genuine payments", but perday multiplies the rate by all 1,000,000 checks, frauds included. The few frauds make no visible difference to the count of 100.
