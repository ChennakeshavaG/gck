---
title: "Where machine learning is used, and when to use it"
date: 2026-10-24
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A tour of common uses of machine learning, from spam filters to self-driving cars, with the two questions that tell you whether to use it."
---

Machine learning suits a particular kind of problem: a decision made many times, from data, by a rule nobody can write down in full. Unlocking a phone with a face, sorting mail into spam, flagging a card payment that may be fraud. Behind each of these is a model trained on past cases, giving an answer for each new case.

Some of those answers are wrong. What a wrong answer costs decides how the model is used, and whether a person checks its answers.

## Three kinds of answer

Most uses of machine learning give one of three kinds of answer. A few, such as self-driving cars, combine several models.

```figure
answers
Three kinds of answer a model can give: a category, a number, or groups.
```

A **category** is one of a few named classes. Face unlock decides "owner" or "not owner"; a fraud check decides "fraud" or "genuine." This is [classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/).

A **number** is any value on a scale. A route planner predicts each road's travel time; a pricing model predicts demand. This is [regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/).

**Groups** of alike cases, found with no answer given in advance. Customer segmentation sorts customers by behaviour; photo tagging finds which photos show the same person. This is [clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/).

Here are common uses, across several fields:

| Use | What the model works out |
|---|---|
| Phones: face unlock | Whether the face is the owner's |
| Phones: autocorrect, next word | The word meant, or the next one |
| Phones: photo tagging | Which photos show the same person |
| Transport: best route | Each road's minutes at this hour |
| Transport: dynamic pricing | How many will travel on each date |
| Transport: extra buses at festivals | Which routes will be busiest |
| Transport: self-driving cars | What is on the road around the car |
| Web: recommendations | What this person will want next |
| Web: sentiment analysis | Whether a review is positive, negative or neutral |
| Marketing: customer segmentation | Which customers behave alike |
| Marketing: demand forecasting | How much of a product will sell |
| Security: malware detection | Whether a file is harmful |
| Security: biometric checks | Whether a face or fingerprint is who it claims |
| Security: video surveillance | Unusual movement of people or vehicles |
| Finance: card fraud detection | Whether a payment fits the usual pattern |
| Finance: credit scoring, loans | How likely a borrower is to repay |
| Finance: forecasting | Inflation, budgets, revenue |
| Finance: anti-money laundering | Transactions that look like criminal money moving |
| Customer support: voice assistants, chatbots | What a spoken or typed question asks for |

Each row is a learning problem. It has a [task, data about past cases (the experience), and a way to score the answers (the performance measure)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). Card fraud, spelled out: the task is to flag fraud. The data is past payments, each labelled fraud or genuine. The score counts false alarms and missed frauds separately.

A model is often one part of a larger program. The next section shows what that looks like.

## A model inside a larger system

Consider driving from home to work. There are two routes, one through A and one through B. A model predicts each road's travel time at this hour, using past traffic data. Then a search algorithm, which [learns nothing from data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), adds up the minutes and finds the fastest path.

```figure
route
Two routes from home to work, with predicted travel times on each road.
```

Through A the model predicts 12 + 9 = 21 minutes, the fastest. Through B it predicts 7 + 18 = 25 minutes. The first road through B is quicker (7 against 12), but the whole path is not. The model provides the numbers; the search provides the route.

Dynamic pricing works in a similar way. A fare follows demand: lower in the low season, higher when many want to travel. The model predicts demand for each date, and a pricing rule turns that prediction into a fare.

## Recommendations

Recommendation engines appear on shopping, film, music, book, travel, and food delivery sites. Banks use them for their own products too. A recommendation is usually a predicted score: how much this person will like each item. The highest-scoring items are shown.

Two common approaches use different evidence. Suppose viewer A watched films 1, 2, and 3, and viewer B watched films 1 and 2. Which film does each approach suggest to viewer B?

```figure
recommend
Two approaches to recommending films to viewer B.
```

**Collaborative filtering** recommends from what similar people chose. Viewers A and B overlap on films 1 and 2, so A's other choice, film 3, is suggested to B. The two viewers need not know each other.

**Content-based recommendation** suggests items like those the person already chose. If the films' genres are crime, drama, comedy, and crime, and viewer B watched films 1 (crime) and 2 (drama), then film 4 is suggested because it is crime, like film 1.

A third way uses [association rules](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/): people who buy one item tend to buy another. A real site combines several such models.

## Sentiment analysis and other text uses

Sentiment analysis sorts text (a review, a short post) into positive, negative, or neutral. A phone maker can see what people praise and what they complain about.

Neutral is often the hardest class. A post of two or three words, or a hashtag alone, often has no clear word of praise or complaint. Even people disagree about it. Text is [unstructured data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), with no fixed set of columns, so it belongs to a later subject.

Voice assistants and chatbots have machine learning inside them. The fraud check in a phone payment app uses the same kind of model as the card fraud check discussed below.

Customer segmentation deserves a note too. The groups the model finds are then used to decide what to offer each one, or to predict what each group will buy.

## How many mistakes are acceptable

Every model in the table of uses gives some wrong answers. The cost differs by use:

- A film recommendation that misses: costs almost nothing, the viewer scrolls past.
- A genuine card payment flagged as fraud: a message and some annoyance. A missed fraud: costs the bank money.
- An airport face check that accepts the wrong person, or military radar that misses an aircraft: can cost far more.

The acceptable number of mistakes depends on the use, and on which kind of mistake.

A yes-or-no model can be wrong in two ways. The word **positive** means the answer the system is looking for. In a fraud check, "fraud" is the positive. It does not mean good.

```figure
outcomes
The four outcomes of a fraud check, with the two mistakes outlined in colour.
```

A **false positive** means the model flagged a case that was fine. A genuine payment called fraud, or genuine mail sent to spam. A **false negative** means it let through a case that should have been flagged. Unnoticed fraud, or spam in the inbox.

These two mistakes cost different amounts, so they are counted separately. One total accuracy number can hide a model that is [right 99 times in 100 yet misses every case of the rare class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/). An acceptable rate is therefore stated for one kind of mistake at a time.

Some rough figures, to show the scale:

- Card fraud check: about one false alarm in 10,000 genuine payments.
- Airport face check: the wrong person accepted only about once in 100 million checks. Military radar: an aircraft missed as rarely.
- At the gate, the other mistake is cheap: a traveller wrongly stopped is checked by an officer, much like the bank's message to the customer.

For the airport gate, say "wrong person let in" rather than false positive or false negative. Which name fits depends on what the check is looking for.

### Mistakes in a day

The number of mistakes in a day equals the rate times the number of checks in a day. Suppose a bank processes 1,000,000 card payments a day (nearly all genuine), and an airport checks 100,000 travellers a day.

How many false alarms does the bank see in a day?

```figure
perday
Mistakes in one day, one dot per mistake, for the bank and the airport gate.
```

The bank: $1{,}000{,}000 / 10{,}000 = 100$ false alarms. That is fine. Each is the cheap kind of mistake: 100 messages about payments the customers did make.

Now apply the bank's rate to the airport gate. At one wrong person in 10,000 checks, the gate would let in $100{,}000 / 10{,}000 = 10$ wrong people a day. That is far too many, because at the gate this is the costly kind of mistake.

At the gate's own rate of one in 100 million:

$$
\frac{100{,}000}{100{,}000{,}000}
= 0.001 \text{ per day}
$$

That is one wrong person let in about every 1,000 days, nearly three years.

### Setting the cut-off

Most yes-or-no systems give each case a score and flag those above a **cut-off**. The cut-off can be moved to flag more or fewer cases. If you want to miss fewer frauds, which way must the cut-off move, and at what cost?

```figure
cutoff
The same twelve payments at two different cut-offs, showing the trade-off between missed frauds and false alarms.
```

A low cut-off flags more: 0 frauds missed, but 3 false alarms. A high cut-off flags fewer: 2 frauds missed, but 0 false alarms. So to miss fewer frauds the cut-off must move down, and the cost is more false alarms.

Where the scores of frauds and genuine payments overlap, moving the cut-off trades one kind of mistake for the other. If there were no overlap, a cut-off between them would make neither mistake.

Where to set it depends on what each kind of mistake costs. That is decided by the people who run the system, not by the model. Measuring each kind of mistake, and [weighing interpretability against accuracy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), is a subject of its own.

## A flag starts a check by a person

Card fraud detection looks for payments that do not fit the customer's usual pattern.

```figure
coffee
Coffees bought each morning for 14 days, with the last day flagged.
```

A customer has bought one coffee every morning for two years. On the last morning, ten coffees. That does not fit the pattern, so the system flags it. This is **anomaly detection**: finding cases that do not fit the usual pattern. The answer is still a category (fraud or not); anomaly detection is one way of reaching it.

But a flag does not prove fraud. The coffees may be for friends. Blocking the card would annoy a good customer, who might move to another bank. So the bank asks first.

```figure
checkflow
Two flows: an unusual card payment triggers a question, and an unusual sign-in triggers a second factor.
```

An unusual card payment triggers a message: "Was it you?" If the answer is yes, carry on. Usually only a "no" leads to a block. An unusual sign-in (a new device, an unusual country) triggers a **second factor**: a second proof, such as a code sent to the phone. Usually only a wrong or missing code leads to a block.

Where a wrong action against a customer is too costly to leave to a model, a flag starts a check by a person. [People still check a learned system and answer for it.](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)

### Money laundering

**Money laundering** is making money from crime look as if it came from a legal source, by passing it through accounts until its origin is hard to trace. Anti-money laundering works the same way: flag, then check, on a larger scale.

In the United States, banks must report cash transactions over \$10,000 in a day. Several on one day are added together when the bank knows they are by or for the same person. So criminals split a large sum into deposits below the limit, on different days. This is **structuring**: splitting to avoid the report. It is itself a crime.

```figure
structuring
The same 36,000 dollars deposited at once versus four deposits just under the limit.
```

One deposit of \$36,000 crosses the limit and is reported. Four deposits of \$9,000, on different days, each stay just under. $4 \times 9{,}000 = 36{,}000$, the same total, none reported under this rule.

**Mule accounts** are accounts, often in someone else's name, used only to pass money on. Banks run models over the very many transactions of each day. Patterns flagged include many deposits just under the limit, and money moving quickly through new accounts. Flagged cases go to an investigator, who studies the accounts before anyone is accused. Most flags turn out innocent. The review weeds out these false positives. A person reviewing flags is normal in finance.

> **Self-driving cars and hard choices.** A self-driving car can face a moment where every choice harms someone. Braking hard may hurt the passenger; driving on may hit a pedestrian. There is no agreement on who to protect: the people inside or the person outside, and whether age, disability, or numbers should count. This is a modern form of the **trolley problem**, where a runaway tram can be switched onto a track where it kills one person instead of five. Who answers for the choice is open too: the maker, the software developer, the owner, the passenger. Data cannot settle a choice about values. Training needs examples with a right answer, and here people do not agree on one. So people set fixed rules (keep to traffic law, safety first) and answer for them.

## A spam filter built two ways

Spam filters illustrate the difference between writing rules by hand and learning them. Both follow the same cycle of work; only the second step differs.

```figure
spamtwo
One cycle of work, with a choice at the second step: write rules by hand, or train a model.
```

The cycle is: study the spam, then either write rules by hand or train a model on labelled mail, then evaluate. Evaluating means counting how much spam is caught and how much genuine mail is wrongly caught. If the result is good enough, launch. If not, analyse the errors and go back to studying the spam.

### By hand

A person studies spam and lists the signs. Urgency ("urgent", "immediately"). Distress or fear. A push to "click the link", often to an address that does not match the sender. Offers that play on the fear of missing out. Words such as "free", "credit card", "4U", "amazing".

Each sign becomes a rule:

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

Run the code in your head on three mails. "Are you free on Friday?", "Your credit card statement", "Win a fr3e phone today". Where does each go?

```figure
rulesfail
Three mails and where the word-list filter sends them.
```

"Are you free on Friday?" contains "free" and goes to the spam folder. It is genuine: a false positive. "Your credit card statement" contains "credit card" and goes to spam. Also genuine: a false positive. "Win a fr3e phone today" spells it "fr3e", which is not in the list, so it reaches the inbox. It is spam: a false negative.

Each problem is fixed by another rule or exception: trust mail from contacts, trust the bank's address, add "fr3e". Months later, the list is long. A new rule can break an old one. Nobody remembers why line 212 is there. And rules describe last month's spam: a rule is written only after someone has seen the spam it blocks.

### Learned

The other approach is to train on mail labelled spam or genuine. Genuine mail is called **ham**. The learning algorithm looks for words unusually common in spam compared with ham.

Take a made-up pile of 100 spam and 100 ham mails. Of the words "free", "urgent", "meeting", and "the", which point to spam, and which say nothing?

```figure
words
How many mails of each kind contain each word, and the spam share.
```

"Free" and "urgent" point to spam. "Meeting" points away from it. "The" appears in almost every mail of both kinds and says nothing either way.

The spam share for "free" is the number of spam mails containing it, divided by all mails containing it:

$$
\frac{60}{60 + 5} \approx 0.92
$$

In this pile, a mail with "free" is spam about 92 times in 100. That holds for this pile, which is half spam and half ham. A different mix would give a different share.

The important thing is that nobody typed "free is suspicious" or "ignore the word the." Those patterns were counted from the labelled mail. A real learning algorithm combines evidence from many words and other features such as the sender, each measured from the data.

### Hand-written versus learned

| | By hand | Learned |
|---|---|---|
| Who works out the logic | A person, reading spam | Training, from labelled mail |
| Where the logic is kept | In the code | In the data and the trained numbers |
| When spam changes | A person writes and tests new rules | Trained again on new labelled mail |
| Why a mail was caught | The rule that fired | Often hard to say |
| What it needs to start | Someone who knows spam | Many correctly labelled mails |
| What it misses | Anything no rule covers | Anything the labelled mail lacked |

The learned filter is a much shorter program, easier to maintain, and usually more accurate, given enough correctly labelled mail like the mail it will meet. The special cases are still there, in the labelled mail and in the numbers that training produced.

The "why a mail was caught" row is about **interpretability**: how easily a person can see why a model gave its answer. It is [weighed against accuracy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

## Retraining as spam changes

A learned filter keeps up with new spam through new data. Readers report "fr3e" mails as spam. Those mails join the labelled mail. After the next training run, "fr3e" is one more learned pattern.

```figure
retrain
The retraining loop: labelled mail, train, evaluate and launch, new reports.
```

No step needs a person to understand the new trick, so the loop can be automated, for example every night. Think of it like a deployment pipeline with a test gate: a new model goes out only when its evaluation is good enough.

The loop still depends on people. They design it, decide what counts as good enough, and watch the labels coming in. If many readers mark newsletters they are tired of as spam, the filter learns to treat those newsletters as spam.

A trick is learned only after mails using it are labelled, so the filter [always runs a little behind the spammers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/). How often and how much to retrain is a design choice with [several approaches](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/).

## When to use machine learning

Machine learning is the right tool when two things hold: people cannot write the rule by hand, and there are many examples to learn from. For category and number uses, the examples need known answers. For finding groups, many cases are needed but no answers.

```figure
when
Two questions that decide whether to use machine learning.
```

If the rule is known and fixed, write it by hand. Payroll is the clearest example: so many days, at such a rate, this much tax. A model learned from past payslips would be slower, less exact, and sometimes wrong. The same goes for any [pass-or-fail rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) that can be written out completely.

If you have only a handful of recorded cases, that is too little. A few rows fit many different rules, and the model cannot tell which one is right.

When people cannot write the rule and enough data exists, machine learning fits. Here are six typical situations.

### 1. People can do it for one case, not for all

Sorting the objects in one photo into people, chairs, and toys is easy. But cameras in 100 kindergarten rooms, one photo a minute, over an eight-hour day: $100 \times 60 \times 8 = 48{,}000$ photos a day.

A harder version is medical scans. An MRI scan is a stack of two-dimensional images called **slices**, which together form a three-dimensional picture. One scan can hold hundreds. **Segmenting** an organ means marking it in every slice.

```figure
slices
Top: five slices from one scan, where the organ changes shape. Bottom: the same slice in three people, where the organ differs in size, shape, and position.
```

By hand, this is far too slow. A fixed rule fails because the organ's shape changes from slice to slice within one scan, and differs in size, shape, and position across people. A model trained on scans that experts have marked can segment new scans, by the same method every time.

### 2. People have the skill, cannot explain it

Recognising a friend's face, matching a fingerprint or face to a person (**biometrics**), recognising speech, reading handwriting. What makes a handwritten 2?

```figure
twos
Five shapes, each written by someone as a 2.
```

A plain one, one with a loop, three straight strokes, a long tail, one that could be read as a 7. Any rule people have tried to write leaves out a real 2 or lets in something that is not one. What works is a large collection of shapes people wrote meaning 2 and a model that learns from it. The model is not always right. Neither is a person, nor a hand-written program.

### 3. Nobody has the expertise

Consider the ground a rover meets on Mars. Nobody has driven it. The radio signal takes about 3 to 22 minutes each way, so there is no live steering. While it drives itself, the rover must judge the ground from its own camera images. Learning from terrain images is one way. The images are also too many for people to study, which brings in situation 1 as well.

### 4. Each person needs a different answer

Personalised medicine: the right treatment depends on a patient's history and treatments already tried. Nobody can write separate rules for a million patients. A model with the history among its features can suit its answer to each one. The same applies to recommendations, and to what each person counts as spam.

### 5. The pattern is hidden in large data

Some patterns show only across thousands of cases and many features. Signs of disease spread over dozens of test results. Structure in DNA. People cannot find them by reading, so they cannot write them as rules. The same applies to forecasting sales, prices, and demand from years of records.

### 6. The rules keep changing

Spammers and fraudsters change their methods. A model can be trained again on new examples, as the retraining loop showed.

## A pattern is not a cause

A model finds patterns: things that tend to occur together in its data. Two quantities that tend to change together across cases are called **correlated**.

```figure
correlation
Three scatter plots: positive, negative, and no correlation.
```

In a positive correlation, both quantities rise together. In a negative one, one falls as the other rises. With no correlation, neither tendency shows.

**Causation** means that changing the first quantity changes the second. A correlation does not show which causes the other, or whether either does. It can also be chance, which is more likely with few cases.

In 2012, a short paper in the New England Journal of Medicine compared countries by chocolate eaten and Nobel prizes won, both per head. There was a strong correlation, with Switzerland top on both. The numbers are real, but they do not show that eating chocolate helps anyone win a Nobel prize.

What third thing could raise both?

```figure
confounder
Wealth raises both chocolate consumption and Nobel prizes. The two go together, but neither causes the other.
```

The likely reason is wealth. Rich countries can afford chocolate, a luxury, and spend more on research and universities, which leads to prizes. A hidden common cause like this is called a **confounder**.

The same thing happens in monitoring. Two unrelated services slow every night at 2 a.m. The likely cause is something that loads both, such as a backup job. Restarting one does nothing for the other.

A model uses whatever correlations its data holds. It cannot tell a cause from a common cause.

- **For prediction**, this is often fine. Chocolate sales would estimate prizes fairly well, for countries like those the model learned from, as long as the link through wealth holds.
- **For deciding what to change**, it fails. More chocolate would not raise a country's wealth, or its prizes.
- Knowing what a change will do needs the cause. That usually requires an experiment, or knowledge of the field.

A famous shopping story: people who bought diapers on Friday evenings often bought beer too. Young parents sent out for diapers picked up something for the weekend. The story is traced to a 1992 study of a United States drugstore chain's receipts, which is said to have found the two bought together between 5 and 7 in the evening. The Friday and the young parents seem to have been added in the retelling. Accounts differ on whether any data stood behind it, and the chain is said never to have moved the products together. It is best read as an illustration.

"People who buy X tend to buy Y" is an [association rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/). Plainer examples: milk with bread, milk with butter and eggs. An association rule says two items go together, nothing about why. In the story, the likely common cause is the shopper, a young parent at the end of the week.

A shop can still place the items together, or suggest one to buyers of the other. Those uses need only that the items go together. It would be wrong to conclude that one purchase makes people buy the other.

## What to remember

- Machine learning suits decisions made many times, from data, by a rule nobody can write in full. Most uses give a category, a number, or groups.
- A false positive flags a case that is fine. A false negative misses one that should be flagged. Each has its own acceptable rate, set by its cost. Rate times number of checks equals mistakes in a day.
- Where a wrong action is costly, a flag starts a check by a person.
- A hand-written and a learned spam filter follow the same cycle; only the build step differs. Retraining can be automated, but people still design and watch it.
- Rule known and fixed: write it by hand. Rule not known, many examples: learn it.
- A correlation can come from a confounder. That is often enough to predict with, but not enough to decide what to change.

## Test yourself

1. A hospital model flags X-rays that may show a broken bone. A doctor looks at every flagged one. Which mistake is worse, a false positive or a false negative? How should the model be set?

2. Machine learning or not? (a) Tax on an invoice. (b) Faulty parts in photos from a production line, ten pictures a second. (c) The next song for one listener.

3. Spammers write "fr3e" for "free". What has to happen in each kind of filter before such mail is caught?

4. People who carry a lighter get lung cancer more often than people who do not. Does the lighter cause it? Would "carries a lighter" still help a model predict lung cancer?

5. Draw from memory the four outcomes of a spam filter, in a two-by-two grid. Mark the false positive and the false negative. Then name the task, the performance measure, and the experience.

> **Answers.**
>
> 1. A false negative is worse. A missed fracture leaves the patient untreated. A false positive costs a minute of a doctor's time to clear it. So set the model to flag generously: more false alarms, fewer missed fractures.
>
> 2. (a) Tax: no. The rules are known and exact. (b) Faulty parts: yes. Too many photos for people, and a fault is hard to put into rules. (c) Next song: yes. Each listener needs a different answer.
>
> 3. By hand: a person notices the trick, writes a rule for "fr3e", tests it, and deploys it. Learned: such mails get labelled spam (for example, reported by readers), and the model is trained again on the updated mail. In an automated loop, it is caught on a later run, once enough are labelled.
>
> 4. The lighter does not cause it. Smoking is behind both: smokers carry lighters, and smoking causes lung cancer. Smoking is the confounder. "Carries a lighter" would still help a model predict, because the correlation is real. But taking lighters away would not lower the risk.
>
> 5. Columns: sent to spam, let into the inbox. Rows: spam, ham. Ham sent to spam is a false positive. Spam in the inbox is a false negative. Task: sort mail into spam or ham. Performance measure: how much spam is caught, and how much ham is wrongly caught. Experience: the labelled mail.

## Figures

```html figure=answers
<svg viewBox="0 0 300 142" role="img" aria-label="Three columns, one per kind of answer. A category: a triangle and a square, with the triangle picked; for example face unlock and a fraud check; called classification. A number: a scale with a mark at 21 minutes; for example route times and demand; called regression. Groups: seven dots in two outlined groups; for example segmentation and photo tagging; called clustering.">
  <style>.answers-pick { fill: var(--accent); } .answers-dot { fill: var(--muted); }</style>
  <text class="fig-text" x="58" y="18" text-anchor="middle">A category</text>
  <text class="fig-text" x="152" y="18" text-anchor="middle">A number</text>
  <text class="fig-text" x="246" y="18" text-anchor="middle">Groups</text>
  <path class="answers-pick" d="M40 47.9 L49 64.1 L31 64.1 Z"/>
  <text class="fig-note" x="58" y="60" text-anchor="middle">or</text>
  <rect class="fig-line" x="68.5" y="48.5" width="15" height="15"/>
  <path class="fig-line" d="M112 64.5 H192 M112 62 V67 M132 62 V67 M152 62 V67 M172 62 V67 M192 62 V67"/>
  <path class="fig-line fig-focus" d="M154 50 V68"/>
  <text class="fig-note" x="154" y="44" text-anchor="middle">21 min</text>
  <rect class="fig-line fig-focus" x="208" y="40" width="32" height="32" rx="4"/>
  <circle class="answers-dot" cx="218" cy="50" r="3"/>
  <circle class="answers-dot" cx="229" cy="53" r="3"/>
  <circle class="answers-dot" cx="221" cy="62" r="3"/>
  <circle class="answers-dot" cx="231" cy="63" r="3"/>
  <rect class="fig-line fig-focus" x="252" y="40" width="32" height="32" rx="4"/>
  <circle class="answers-dot" cx="263" cy="52" r="3"/>
  <circle class="answers-dot" cx="274" cy="58" r="3"/>
  <circle class="answers-dot" cx="266" cy="63" r="3"/>
  <text class="fig-note" x="58" y="96" text-anchor="middle">face unlock</text>
  <text class="fig-note" x="58" y="110" text-anchor="middle">fraud check</text>
  <text class="fig-note" x="152" y="96" text-anchor="middle">route times</text>
  <text class="fig-note" x="152" y="110" text-anchor="middle">demand</text>
  <text class="fig-note" x="246" y="96" text-anchor="middle">segmentation</text>
  <text class="fig-note" x="246" y="110" text-anchor="middle">photo tagging</text>
  <path class="fig-line" d="M8 120.5 H292"/>
  <text class="fig-note" x="58" y="136" text-anchor="middle">classification</text>
  <text class="fig-note" x="152" y="136" text-anchor="middle">regression</text>
  <text class="fig-note" x="246" y="136" text-anchor="middle">clustering</text>
</svg>
```

```html figure=route
<svg viewBox="0 0 300 202" role="img" aria-label="Four places: home on the left, work on the right, A above and B below. The roads home to A and A to work are predicted to take 12 and 9 minutes, 21 in all, and are marked as the fastest path. The roads home to B and B to work take 7 and 18 minutes, 25 in all. Notes: road minutes are predicted by the model; the fastest path is found by search.">
  <rect class="fig-box" x="8" y="74" width="52" height="24" rx="4"/>
  <text class="fig-text" x="34" y="90" text-anchor="middle">home</text>
  <rect class="fig-box" x="240" y="74" width="52" height="24" rx="4"/>
  <text class="fig-text" x="266" y="90" text-anchor="middle">work</text>
  <rect class="fig-box" x="132" y="32" width="36" height="24" rx="4"/>
  <text class="fig-note" x="150" y="48" text-anchor="middle">A</text>
  <rect class="fig-box" x="132" y="116" width="36" height="24" rx="4"/>
  <text class="fig-note" x="150" y="132" text-anchor="middle">B</text>
  <path class="fig-line fig-focus" d="M60 86 L132 44 M168 44 L240 86"/>
  <path class="fig-line" d="M60 86 L132 128 M168 128 L240 86"/>
  <text class="fig-note" x="84" y="58" text-anchor="middle">12</text>
  <text class="fig-note" x="216" y="58" text-anchor="middle">9</text>
  <text class="fig-note" x="86" y="122" text-anchor="middle">7</text>
  <text class="fig-note" x="214" y="122" text-anchor="middle">18</text>
  <text class="fig-text" x="150" y="22" text-anchor="middle">fastest, 21 min</text>
  <text class="fig-note" x="150" y="156" text-anchor="middle">25 min</text>
  <text class="fig-note" x="150" y="180" text-anchor="middle">road minutes: from the model</text>
  <text class="fig-note" x="150" y="194" text-anchor="middle">fastest path: from a search</text>
</svg>
```

```html figure=recommend
<svg viewBox="0 0 300 228" role="img" aria-label="A table of four films and two viewers. Top panel, similar people: viewer A watched films 1, 2 and 3; viewer B watched films 1 and 2, and film 3 is suggested to B. Bottom panel, similar items: the genres are crime, drama, comedy and crime; viewer B watched films 1 and 2, and film 4, a crime film like film 1, is suggested.">
  <style>.recommend-on { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">film</text>
  <text class="fig-note" x="122" y="16" text-anchor="middle">1</text>
  <text class="fig-note" x="170" y="16" text-anchor="middle">2</text>
  <text class="fig-note" x="218" y="16" text-anchor="middle">3</text>
  <text class="fig-note" x="266" y="16" text-anchor="middle">4</text>
  <text class="fig-text" x="8" y="40">Similar people</text>
  <text class="fig-note" x="8" y="66">viewer A</text>
  <rect class="fig-box" x="100" y="52" width="44" height="20"/>
  <rect class="recommend-on" x="117" y="57" width="10" height="10"/>
  <rect class="fig-box" x="148" y="52" width="44" height="20"/>
  <rect class="recommend-on" x="165" y="57" width="10" height="10"/>
  <rect class="fig-box" x="196" y="52" width="44" height="20"/>
  <rect class="recommend-on" x="213" y="57" width="10" height="10"/>
  <rect class="fig-box" x="244" y="52" width="44" height="20"/>
  <text class="fig-note" x="8" y="92">viewer B</text>
  <rect class="fig-box" x="100" y="78" width="44" height="20"/>
  <rect class="recommend-on" x="117" y="83" width="10" height="10"/>
  <rect class="fig-box" x="148" y="78" width="44" height="20"/>
  <rect class="recommend-on" x="165" y="83" width="10" height="10"/>
  <rect class="fig-box fig-focus" x="196" y="78" width="44" height="20"/>
  <rect class="fig-box" x="244" y="78" width="44" height="20"/>
  <text class="fig-text" x="218" y="114" text-anchor="middle">suggest</text>
  <path class="fig-line" d="M8 126.5 H292"/>
  <text class="fig-text" x="8" y="146">Similar items</text>
  <text class="fig-note" x="8" y="172">genre</text>
  <rect class="fig-box" x="100" y="158" width="44" height="20"/>
  <text class="fig-note" x="122" y="172" text-anchor="middle">crime</text>
  <rect class="fig-box" x="148" y="158" width="44" height="20"/>
  <text class="fig-note" x="170" y="172" text-anchor="middle">drama</text>
  <rect class="fig-box" x="196" y="158" width="44" height="20"/>
  <text class="fig-note" x="218" y="172" text-anchor="middle">comedy</text>
  <rect class="fig-box" x="244" y="158" width="44" height="20"/>
  <text class="fig-note" x="266" y="172" text-anchor="middle">crime</text>
  <text class="fig-note" x="8" y="198">viewer B</text>
  <rect class="fig-box" x="100" y="184" width="44" height="20"/>
  <rect class="recommend-on" x="117" y="189" width="10" height="10"/>
  <rect class="fig-box" x="148" y="184" width="44" height="20"/>
  <rect class="recommend-on" x="165" y="189" width="10" height="10"/>
  <rect class="fig-box" x="196" y="184" width="44" height="20"/>
  <rect class="fig-box fig-focus" x="244" y="184" width="44" height="20"/>
  <text class="fig-text" x="292" y="218" text-anchor="end">suggest</text>
</svg>
```

```html figure=outcomes
<svg viewBox="0 0 300 164" role="img" aria-label="A two by two table for a fraud check. Columns: the model flags the payment, or lets it through. Rows: the payment is fraud, or genuine. Fraud flagged: true positive, fraud caught. Fraud let through: false negative, fraud missed. Genuine flagged: false positive, false alarm. Genuine let through: true negative, correct. The two mistakes are outlined in colour.">
  <text class="fig-note" x="184" y="14" text-anchor="middle">the model</text>
  <text class="fig-note" x="129" y="32" text-anchor="middle">flags it</text>
  <text class="fig-note" x="239" y="32" text-anchor="middle">lets it through</text>
  <text class="fig-note" x="8" y="32">payment is</text>
  <text class="fig-note" x="8" y="72">fraud</text>
  <text class="fig-note" x="8" y="132">genuine</text>
  <rect class="fig-box" x="76" y="40" width="106" height="56" rx="4"/>
  <text class="fig-note" x="129" y="64" text-anchor="middle">true positive</text>
  <text class="fig-note" x="129" y="80" text-anchor="middle">fraud caught</text>
  <rect class="fig-box fig-focus" x="186" y="40" width="106" height="56" rx="4"/>
  <text class="fig-text" x="239" y="64" text-anchor="middle">false negative</text>
  <text class="fig-note" x="239" y="80" text-anchor="middle">fraud missed</text>
  <rect class="fig-box fig-focus" x="76" y="100" width="106" height="56" rx="4"/>
  <text class="fig-text" x="129" y="124" text-anchor="middle">false positive</text>
  <text class="fig-note" x="129" y="140" text-anchor="middle">false alarm</text>
  <rect class="fig-box" x="186" y="100" width="106" height="56" rx="4"/>
  <text class="fig-note" x="239" y="124" text-anchor="middle">true negative</text>
  <text class="fig-note" x="239" y="140" text-anchor="middle">correct</text>
</svg>
```

```html figure=perday
<svg viewBox="0 0 300 226" role="img" aria-label="Mistakes in one day, one dot per mistake. Card fraud check: 1,000,000 checks at 1 in 10,000 make 100 false alarms, shown as 100 dots, which is fine. Airport gate at the same rate: 100,000 checks at 1 in 10,000 make 10 wrong people let in, shown as 10 coloured dots, too many. Airport gate at its own rate: 100,000 checks at 1 in 100 million make 0.001 wrong people let in a day, no dot, one in about 1,000 days.">
  <style>.perday-dot { fill: var(--muted); } .perday-bad { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="20">Card fraud check</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">false alarms: 100</text>
  <text class="fig-note" x="8" y="36">1,000,000 checks, 1 in 10,000</text>
  <text class="fig-note" x="292" y="36" text-anchor="end">fine</text>
  <g data-count="100"><circle class="perday-dot" cx="12" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="23.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="35" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="46.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="58" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="69.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="81" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="92.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="104" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="115.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="127" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="138.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="150" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="161.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="173" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="184.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="196" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="207.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="219" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="230.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="242" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="253.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="265" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="276.5" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="288" cy="50" r="3.5" data-item/><circle class="perday-dot" cx="12" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="23.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="35" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="46.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="58" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="69.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="81" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="92.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="104" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="115.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="127" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="138.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="150" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="161.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="173" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="184.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="196" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="207.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="219" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="230.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="242" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="253.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="265" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="276.5" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="288" cy="61" r="3.5" data-item/><circle class="perday-dot" cx="12" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="23.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="35" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="46.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="58" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="69.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="81" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="92.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="104" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="115.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="127" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="138.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="150" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="161.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="173" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="184.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="196" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="207.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="219" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="230.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="242" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="253.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="265" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="276.5" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="288" cy="72" r="3.5" data-item/><circle class="perday-dot" cx="12" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="23.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="35" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="46.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="58" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="69.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="81" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="92.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="104" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="115.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="127" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="138.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="150" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="161.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="173" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="184.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="196" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="207.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="219" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="230.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="242" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="253.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="265" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="276.5" cy="83" r="3.5" data-item/><circle class="perday-dot" cx="288" cy="83" r="3.5" data-item/></g>
  <text class="fig-text" x="8" y="116">Gate, same rate</text>
  <text class="fig-note" x="292" y="116" text-anchor="end">wrong people let in: 10</text>
  <text class="fig-note" x="8" y="132">100,000 checks, 1 in 10,000</text>
  <text class="fig-text" x="292" y="132" text-anchor="end">too many</text>
  <g data-count="10"><circle class="perday-bad" cx="12" cy="146" r="3.5" data-item/><circle class="perday-bad" cx="23.5" cy="146" r="3.5" data-item/><circle class="perday-bad" cx="35" cy="146" r="3.5" data-item/><circle class="perday-bad" cx="46.5" cy="146" r="3.5" data-item/><circle class="perday-bad" cx="58" cy="146" r="3.5" data-item/><circle class="perday-bad" cx="69.5" cy="146" r="3.5" data-item/><circle class="perday-bad" cx="81" cy="146" r="3.5" data-item/><circle class="perday-bad" cx="92.5" cy="146" r="3.5" data-item/><circle class="perday-bad" cx="104" cy="146" r="3.5" data-item/><circle class="perday-bad" cx="115.5" cy="146" r="3.5" data-item/></g>
  <text class="fig-text" x="8" y="176">Gate, its rate</text>
  <text class="fig-note" x="292" y="176" text-anchor="end">wrong people let in: 0.001</text>
  <text class="fig-note" x="8" y="192">100,000 checks, 1 in 100 million</text>
  <text class="fig-note" x="8" y="218">one in about 1,000 days</text>
</svg>
```

```html figure=cutoff
<svg viewBox="0 0 300 204" role="img" aria-label="Twelve payments on a score line from low to high, frauds as triangles and genuine payments as squares, shown twice. Flag more: the cut-off is low, all four frauds are flagged, and three genuine payments are flagged too: 0 missed, 3 false alarms. Flag fewer: the cut-off is high, two frauds are flagged and two are missed, and no genuine payment is flagged: 2 missed, 0 false alarms. The mistakes are filled in colour.">
  <style>.cutoff-ok { fill: none; stroke: var(--muted); } .cutoff-bad { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="20">Flag more</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">0 missed, 3 false alarms</text>
  <text class="fig-note" x="8" y="44">fraud</text>
  <text class="fig-note" x="8" y="64">genuine</text>
  <path class="cutoff-ok" d="M178.2 35 L183.7 45 L172.7 45 Z"/>
  <path class="cutoff-ok" d="M223 35 L228.5 45 L217.5 45 Z"/>
  <path class="cutoff-ok" d="M247.7 35 L253.2 45 L242.2 45 Z"/>
  <path class="cutoff-ok" d="M270.1 35 L275.6 45 L264.6 45 Z"/>
  <rect class="cutoff-ok" x="77.4" y="55.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="95.3" y="55.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="113.3" y="55.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="131.2" y="55.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="146.9" y="55.5" width="9" height="9"/>
  <rect class="cutoff-bad" x="164.8" y="55.5" width="9" height="9"/>
  <rect class="cutoff-bad" x="184.9" y="55.5" width="9" height="9"/>
  <rect class="cutoff-bad" x="202.9" y="55.5" width="9" height="9"/>
  <path class="fig-line" d="M64 72.5 H288"/>
  <path class="fig-line fig-focus" d="M160.3 28 V76"/>
  <text class="fig-note" x="164.3" y="88">flagged</text>
  <text class="fig-text" x="8" y="112">Flag fewer</text>
  <text class="fig-note" x="292" y="112" text-anchor="end">2 missed, 0 false alarms</text>
  <text class="fig-note" x="8" y="136">fraud</text>
  <text class="fig-note" x="8" y="156">genuine</text>
  <path class="cutoff-bad" d="M178.2 127 L183.7 136.9 L172.7 136.9 Z"/>
  <path class="cutoff-bad" d="M223 127 L228.5 136.9 L217.5 136.9 Z"/>
  <path class="cutoff-ok" d="M247.7 127 L253.2 136.9 L242.2 136.9 Z"/>
  <path class="cutoff-ok" d="M270.1 127 L275.6 136.9 L264.6 136.9 Z"/>
  <rect class="cutoff-ok" x="77.4" y="147.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="95.3" y="147.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="113.3" y="147.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="131.2" y="147.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="146.9" y="147.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="164.8" y="147.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="184.9" y="147.5" width="9" height="9"/>
  <rect class="cutoff-ok" x="202.9" y="147.5" width="9" height="9"/>
  <path class="fig-line" d="M64 164.5 H288"/>
  <path class="fig-line fig-focus" d="M234.2 120 V168"/>
  <text class="fig-note" x="238.2" y="180">flagged</text>
  <text class="fig-note" x="64" y="196">model's score: low to high</text>
</svg>
```

```html figure=coffee
<svg viewBox="0 0 300 144" role="img" aria-label="Bars for the coffees a customer bought on each of the last 14 mornings: one coffee on each of the first 13, then ten on the last morning, which is marked as flagged.">
  <style>.coffee-bar { fill: var(--muted); } .coffee-odd { fill: var(--accent); }</style>
  <rect class="coffee-bar" x="30" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="49" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="68" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="87" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="106" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="125" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="144" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="163" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="182" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="201" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="220" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="239" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-bar" x="258" y="112" width="10" height="8" data-value="1" data-dim="h"/>
  <rect class="coffee-odd" x="277" y="40" width="10" height="80" data-value="10" data-dim="h"/>
  <path class="fig-line" d="M24 120.5 H292"/>
  <text class="fig-note" x="287" y="18" text-anchor="end">flagged</text>
  <text class="fig-text" x="287" y="32" text-anchor="end">10 coffees</text>
  <text class="fig-note" x="30" y="102">1 coffee a morning</text>
  <text class="fig-note" x="30" y="136">the last 14 mornings</text>
</svg>
```

```html figure=checkflow
<svg viewBox="0 0 300 146" role="img" aria-label="Two flows side by side. Card payment: unusual payment, then ask: was it you?, instead of a block; if yes, carry on; if no, block. Sign-in: unusual sign-in, then a second factor, instead of a lock; if passed, carry on; if failed, block. The asking step is outlined in colour.">
  <defs>
    <marker id="checkflow-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="8" y="8" width="138" height="24" rx="4"/>
  <text class="fig-note" x="77" y="24" text-anchor="middle">Unusual payment</text>
  <rect class="fig-box" x="154" y="8" width="138" height="24" rx="4"/>
  <text class="fig-note" x="223" y="24" text-anchor="middle">Unusual sign-in</text>
  <rect class="fig-box fig-focus" x="8" y="48" width="138" height="36" rx="4"/>
  <text class="fig-text" x="77" y="63" text-anchor="middle">Ask: was it you?</text>
  <text class="fig-note" x="77" y="77" text-anchor="middle">instead of a block</text>
  <rect class="fig-box fig-focus" x="154" y="48" width="138" height="36" rx="4"/>
  <text class="fig-text" x="223" y="63" text-anchor="middle">Second factor</text>
  <text class="fig-note" x="223" y="77" text-anchor="middle">instead of a lock</text>
  <path class="fig-line" d="M77 32 V48" marker-end="url(#checkflow-arrow)"/>
  <path class="fig-line" d="M223 32 V48" marker-end="url(#checkflow-arrow)"/>
  <rect class="fig-box" x="8" y="104" width="66" height="34" rx="4"/>
  <text class="fig-note" x="41" y="118" text-anchor="middle">yes</text>
  <text class="fig-note" x="41" y="132" text-anchor="middle">carry on</text>
  <path class="fig-line" d="M41 84 V104" marker-end="url(#checkflow-arrow)"/>
  <rect class="fig-box" x="80" y="104" width="66" height="34" rx="4"/>
  <text class="fig-note" x="113" y="118" text-anchor="middle">no</text>
  <text class="fig-note" x="113" y="132" text-anchor="middle">block</text>
  <path class="fig-line" d="M113 84 V104" marker-end="url(#checkflow-arrow)"/>
  <rect class="fig-box" x="154" y="104" width="66" height="34" rx="4"/>
  <text class="fig-note" x="187" y="118" text-anchor="middle">passed</text>
  <text class="fig-note" x="187" y="132" text-anchor="middle">carry on</text>
  <path class="fig-line" d="M187 84 V104" marker-end="url(#checkflow-arrow)"/>
  <rect class="fig-box" x="226" y="104" width="66" height="34" rx="4"/>
  <text class="fig-note" x="259" y="118" text-anchor="middle">failed</text>
  <text class="fig-note" x="259" y="132" text-anchor="middle">block</text>
  <path class="fig-line" d="M259 84 V104" marker-end="url(#checkflow-arrow)"/>
</svg>
```

```html figure=structuring
<svg viewBox="0 0 300 176" role="img" aria-label="Bars on one scale with a dashed line at the 10,000 dollar reporting limit. On the left, one deposit of 36,000 dollars crosses the line and is reported. On the right, four deposits of 9,000 dollars each, the same 36,000 in all, stay just under the line, so none is reported: structuring.">
  <style>.structuring-big { fill: var(--muted); } .structuring-small { fill: var(--accent); }</style>
  <rect class="structuring-big" x="40" y="42" width="40" height="108" data-value="36" data-dim="h"/>
  <rect class="structuring-small" x="164" y="123" width="24" height="27" data-value="9" data-dim="h"/>
  <rect class="structuring-small" x="196" y="123" width="24" height="27" data-value="9" data-dim="h"/>
  <rect class="structuring-small" x="228" y="123" width="24" height="27" data-value="9" data-dim="h"/>
  <rect class="structuring-small" x="260" y="123" width="24" height="27" data-value="9" data-dim="h"/>
  <path class="fig-line" d="M8 150.5 H292"/>
  <path class="fig-line" d="M8 120 H292" stroke-dasharray="4 3"/>
  <text class="fig-note" x="60" y="34" text-anchor="middle">$36,000 at once</text>
  <text class="fig-note" x="60" y="166" text-anchor="middle">reported</text>
  <text class="fig-text" x="224" y="82" text-anchor="middle">structuring</text>
  <text class="fig-note" x="224" y="96" text-anchor="middle">four of $9,000</text>
  <text class="fig-note" x="224" y="166" text-anchor="middle">none reported</text>
  <text class="fig-note" x="92" y="115">$10,000 limit</text>
</svg>
```

```html figure=spamtwo
<svg viewBox="0 0 300 228" role="img" aria-label="One cycle of work with a choice at the second step. Study the spam, then either write rules by hand or train a model on labelled mail, then evaluate: good enough? If yes, launch. If no, analyse the errors and go back to studying the spam.">
  <defs>
    <marker id="spamtwo-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="90" y="8" width="120" height="24" rx="4"/>
  <text class="fig-text" x="150" y="24" text-anchor="middle">Study the spam</text>
  <path class="fig-line" d="M150 32 V42 H78 V56" marker-end="url(#spamtwo-arrow)"/>
  <path class="fig-line" d="M150 42 H228 V56" marker-end="url(#spamtwo-arrow)"/>
  <rect class="fig-box fig-focus" x="20" y="56" width="116" height="40" rx="4"/>
  <text class="fig-text" x="78" y="72" text-anchor="middle">Write rules</text>
  <text class="fig-note" x="78" y="87" text-anchor="middle">by hand</text>
  <text class="fig-note" x="150" y="80" text-anchor="middle">or</text>
  <rect class="fig-box fig-focus" x="164" y="56" width="128" height="40" rx="4"/>
  <text class="fig-text" x="228" y="72" text-anchor="middle">Train a model</text>
  <text class="fig-note" x="228" y="87" text-anchor="middle">on labelled mail</text>
  <path class="fig-line" d="M78 96 V106 H228 V96"/>
  <path class="fig-line" d="M150 106 V120" marker-end="url(#spamtwo-arrow)"/>
  <rect class="fig-box" x="96" y="120" width="108" height="40" rx="4"/>
  <text class="fig-text" x="150" y="136" text-anchor="middle">Evaluate</text>
  <text class="fig-note" x="150" y="151" text-anchor="middle">good enough?</text>
  <path class="fig-line" d="M120 160 V172 H78 V196" marker-end="url(#spamtwo-arrow)"/>
  <path class="fig-line" d="M180 160 V172 H236 V196" marker-end="url(#spamtwo-arrow)"/>
  <text class="fig-note" x="70" y="188" text-anchor="end">no</text>
  <text class="fig-note" x="244" y="188">yes</text>
  <rect class="fig-box" x="20" y="196" width="116" height="24" rx="4"/>
  <text class="fig-note" x="78" y="212" text-anchor="middle">Analyse errors</text>
  <rect class="fig-box" x="188" y="196" width="96" height="24" rx="4"/>
  <text class="fig-note" x="236" y="212" text-anchor="middle">Launch</text>
  <path class="fig-line" d="M20 208 H12 V20 H90" marker-end="url(#spamtwo-arrow)"/>
</svg>
```

```html figure=rulesfail
<svg viewBox="0 0 300 166" role="img" aria-label="Three mails and where the word-list filter sends them. Are you free on Friday?, with free underlined: sent to spam, but genuine, a false positive. Your credit card statement, with credit card underlined: sent to spam, but genuine, a false positive. Win a fr3e phone today, nothing underlined: sent to the inbox, but spam, a false negative.">
  <style>.rulesfail-hit { stroke: var(--accent); }</style>
  <text class="fig-note" x="16" y="14">mail</text>
  <text class="fig-note" x="284" y="14" text-anchor="end">sent to</text>
  <rect class="fig-box" x="8" y="22" width="284" height="24" rx="4"/>
  <text class="fig-text" x="16" y="38">Are you free on Friday?</text>
  <text class="fig-note" x="284" y="38" text-anchor="end">spam</text>
  <path class="rulesfail-hit" d="M68.8 41.5 H95.2"/>
  <text class="fig-note" x="16" y="60">genuine: false positive</text>
  <rect class="fig-box" x="8" y="70" width="284" height="24" rx="4"/>
  <text class="fig-text" x="16" y="86">Your credit card statement</text>
  <text class="fig-note" x="284" y="86" text-anchor="end">spam</text>
  <path class="rulesfail-hit" d="M49 89.5 H121.6"/>
  <text class="fig-note" x="16" y="108">genuine: false positive</text>
  <rect class="fig-box" x="8" y="118" width="284" height="24" rx="4"/>
  <text class="fig-text" x="16" y="134">Win a fr3e phone today</text>
  <text class="fig-note" x="284" y="134" text-anchor="end">inbox</text>
  <text class="fig-note" x="16" y="156">spam: false negative</text>
</svg>
```

```html figure=words
<svg viewBox="0 0 300 166" role="img" aria-label="Paired bars for four words in a pile of 100 spam and 100 ham mails. free: in 60 spam and 5 ham, spam share 0.92. urgent: 30 and 2, share 0.94. meeting: 2 and 40, share 0.05. the: 95 and 96, share 0.50.">
  <style>.words-spam { fill: var(--muted); } .words-ham { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="292" y="14" text-anchor="end">spam share</text>
  <text class="fig-text" x="8" y="41">free</text>
  <rect class="words-spam" x="64" y="26" width="84" height="10" data-value="60" data-dim="w"/>
  <rect class="words-ham" x="64.5" y="38.5" width="6" height="9"/>
  <text class="fig-note" x="152" y="35">60 spam</text>
  <text class="fig-note" x="75" y="47">5 ham</text>
  <text class="fig-note" x="292" y="41" text-anchor="end">0.92</text>
  <text class="fig-text" x="8" y="77">urgent</text>
  <rect class="words-spam" x="64" y="62" width="42" height="10" data-value="30" data-dim="w"/>
  <rect class="words-ham" x="64.5" y="74.5" width="1.8" height="9"/>
  <text class="fig-note" x="110" y="71">30</text>
  <text class="fig-note" x="70.8" y="83">2</text>
  <text class="fig-note" x="292" y="77" text-anchor="end">0.94</text>
  <text class="fig-text" x="8" y="113">meeting</text>
  <rect class="words-spam" x="64" y="98" width="2.8" height="10" data-value="2" data-dim="w"/>
  <rect class="words-ham" x="64.5" y="110.5" width="55" height="9"/>
  <text class="fig-note" x="70.8" y="107">2</text>
  <text class="fig-note" x="124" y="119">40</text>
  <text class="fig-note" x="292" y="113" text-anchor="end">0.05</text>
  <text class="fig-text" x="8" y="149">the</text>
  <rect class="words-spam" x="64" y="134" width="133" height="10" data-value="95" data-dim="w"/>
  <rect class="words-ham" x="64.5" y="146.5" width="133.4" height="9"/>
  <text class="fig-note" x="201" y="141">95</text>
  <text class="fig-note" x="202.4" y="157">96</text>
  <text class="fig-note" x="292" y="149" text-anchor="end">0.50</text>
</svg>
```

```html figure=retrain
<svg viewBox="0 0 300 160" role="img" aria-label="A loop of four boxes: labelled mail, spam or ham; train a new model; evaluate, launch if good enough; new mail reported as spam; and back to labelled mail. In the middle: can be automated.">
  <defs>
    <marker id="retrain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="8" y="8" width="132" height="40" rx="4"/>
  <text class="fig-text" x="74" y="26" text-anchor="middle">Labelled mail</text>
  <text class="fig-note" x="74" y="41" text-anchor="middle">spam or ham</text>
  <rect class="fig-box fig-focus" x="160" y="8" width="132" height="40" rx="4"/>
  <text class="fig-text" x="226" y="26" text-anchor="middle">Train</text>
  <text class="fig-note" x="226" y="41" text-anchor="middle">a new model</text>
  <rect class="fig-box" x="160" y="112" width="132" height="40" rx="4"/>
  <text class="fig-text" x="226" y="130" text-anchor="middle">Evaluate, launch</text>
  <text class="fig-note" x="226" y="145" text-anchor="middle">if good enough</text>
  <rect class="fig-box" x="8" y="112" width="132" height="40" rx="4"/>
  <text class="fig-text" x="74" y="130" text-anchor="middle">New mail</text>
  <text class="fig-note" x="74" y="145" text-anchor="middle">reported as spam</text>
  <path class="fig-line" d="M140 28 H160" marker-end="url(#retrain-arrow)"/>
  <path class="fig-line" d="M226 48 V112" marker-end="url(#retrain-arrow)"/>
  <path class="fig-line" d="M160 132 H140" marker-end="url(#retrain-arrow)"/>
  <path class="fig-line" d="M74 112 V48" marker-end="url(#retrain-arrow)"/>
  <text class="fig-note" x="150" y="77" text-anchor="middle">can be</text>
  <text class="fig-note" x="150" y="91" text-anchor="middle">automated</text>
</svg>
```

```html figure=when
<svg viewBox="0 0 300 190" role="img" aria-label="A decision flow. Rule known and fixed? If yes, write it by hand, like payroll. If no: many examples, with known answers? If no, too few examples. If yes, machine learning, outlined in colour.">
  <defs>
    <marker id="when-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="82" y="8" width="136" height="40" rx="4"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle">Rule known</text>
  <text class="fig-text" x="150" y="40" text-anchor="middle">and fixed?</text>
  <path class="fig-line" d="M110 48 V60 H76 V80" marker-end="url(#when-arrow)"/>
  <path class="fig-line" d="M190 48 V60 H224 V80" marker-end="url(#when-arrow)"/>
  <text class="fig-note" x="82" y="74">yes</text>
  <text class="fig-note" x="230" y="74">no</text>
  <rect class="fig-box" x="8" y="80" width="136" height="40" rx="4"/>
  <text class="fig-note" x="76" y="97" text-anchor="middle">Write it by hand</text>
  <text class="fig-note" x="76" y="112" text-anchor="middle">like payroll</text>
  <rect class="fig-box" x="156" y="80" width="136" height="40" rx="4"/>
  <text class="fig-text" x="224" y="97" text-anchor="middle">Many examples?</text>
  <text class="fig-note" x="224" y="112" text-anchor="middle">with known answers</text>
  <path class="fig-line" d="M176 120 V140 H76 V156" marker-end="url(#when-arrow)"/>
  <path class="fig-line" d="M248 120 V156" marker-end="url(#when-arrow)"/>
  <text class="fig-note" x="170" y="132" text-anchor="end">no</text>
  <text class="fig-note" x="254" y="142">yes</text>
  <rect class="fig-box" x="8" y="156" width="136" height="26" rx="4"/>
  <text class="fig-note" x="76" y="173" text-anchor="middle">Too few examples</text>
  <rect class="fig-box fig-focus" x="156" y="156" width="136" height="26" rx="4"/>
  <text class="fig-text" x="224" y="173" text-anchor="middle">Machine learning</text>
</svg>
```

```html figure=slices
<svg viewBox="0 0 300 160" role="img" aria-label="Top row: five square slices from one scan, each with the outline of the body and the organ marked in colour. The organ is small in the first slice, largest in the middle one and small again in the last. Bottom row: the same slice from three people; the organ differs in size, shape and position.">
  <style>.slices-organ { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">one scan, 5 of its slices</text>
  <rect class="fig-box" x="8" y="22" width="52" height="52"/>
  <ellipse class="fig-line" cx="34" cy="48" rx="22" ry="20"/>
  <ellipse class="slices-organ" cx="32" cy="46" rx="8" ry="6"/>
  <rect class="fig-box" x="66" y="22" width="52" height="52"/>
  <ellipse class="fig-line" cx="92" cy="48" rx="22" ry="20"/>
  <ellipse class="slices-organ" cx="92" cy="46" rx="13" ry="9"/>
  <rect class="fig-box" x="124" y="22" width="52" height="52"/>
  <ellipse class="fig-line" cx="150" cy="48" rx="22" ry="20"/>
  <ellipse class="slices-organ" cx="152" cy="46" rx="17" ry="12"/>
  <rect class="fig-box" x="182" y="22" width="52" height="52"/>
  <ellipse class="fig-line" cx="208" cy="48" rx="22" ry="20"/>
  <ellipse class="slices-organ" cx="211" cy="46" rx="14" ry="10"/>
  <rect class="fig-box" x="240" y="22" width="52" height="52"/>
  <ellipse class="fig-line" cx="266" cy="48" rx="22" ry="20"/>
  <ellipse class="slices-organ" cx="270" cy="46" rx="8" ry="6"/>
  <text class="fig-note" x="8" y="98">the same slice in 3 people</text>
  <rect class="fig-box" x="8" y="106" width="52" height="52"/>
  <ellipse class="fig-line" cx="34" cy="132" rx="22" ry="20"/>
  <ellipse class="slices-organ" cx="27" cy="134" rx="10" ry="7"/>
  <rect class="fig-box" x="66" y="106" width="52" height="52"/>
  <ellipse class="fig-line" cx="92" cy="132" rx="20" ry="18"/>
  <ellipse class="slices-organ" cx="94" cy="127" rx="16" ry="11"/>
  <rect class="fig-box" x="124" y="106" width="52" height="52"/>
  <ellipse class="fig-line" cx="150" cy="132" rx="23" ry="20"/>
  <ellipse class="slices-organ" cx="157" cy="133" rx="12" ry="9"/>
</svg>
```

```html figure=twos
<svg viewBox="0 0 300 96" role="img" aria-label="Five hand-drawn shapes in a row, all meant as the digit 2: a plain one, one with a loop at the base, one made of three straight strokes, one with a long tail, and a narrow slanted one, marked 2, or 7?, that could be read as a 7.">
  <g stroke-linecap="round" stroke-linejoin="round">
    <path class="fig-line" d="M18.2 26.7 C19.9 9.7 48.8 9.7 45.5 30.1 C42.9 45.4 23.4 52.2 18.2 65.8 H50.5"/>
    <path class="fig-line" d="M77.8 25 C82.8 8 108.3 13.1 103.2 31.8 C98.1 47.1 79.4 52.2 77.8 60.7 C76.9 69.2 87.9 69.2 89.6 61.6 C93 55.6 103.2 62.4 111.8 65.8"/>
    <path class="fig-line" d="M137.2 16.5 H167.8 L139 65.8 H169.6"/>
    <path class="fig-line" d="M200.2 23.3 C200.2 8 225.7 8 224 26.7 C222.2 43.7 196.8 48.8 198.5 65.8 C207 55.6 218.8 59 230.8 69.2"/>
    <path class="fig-line fig-focus" d="M263.1 21.6 C268.1 11.4 281.8 14.8 278.4 28.4 L257.9 65.8 L274.9 63.2"/>
  </g>
  <text class="fig-text" x="290" y="88" text-anchor="end">2, or 7?</text>
</svg>
```

```html figure=correlation
<svg viewBox="0 0 300 128" role="img" aria-label="Three small scatter plots of twelve dots each. Positive: the dots rise from bottom left to top right. Negative: they fall from top left to bottom right. None: they are scattered with no pattern.">
  <style>.correlation-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M8.5 8 V92.5 H100"/>
  <circle class="correlation-dot" cx="19.2" cy="83.8" r="2.5"/>
  <circle class="correlation-dot" cx="25.8" cy="83.8" r="2.5"/>
  <circle class="correlation-dot" cx="32.2" cy="73.2" r="2.5"/>
  <circle class="correlation-dot" cx="38.8" cy="72.5" r="2.5"/>
  <circle class="correlation-dot" cx="45.2" cy="68.4" r="2.5"/>
  <circle class="correlation-dot" cx="51.8" cy="55.1" r="2.5"/>
  <circle class="correlation-dot" cx="58.2" cy="38" r="2.5"/>
  <circle class="correlation-dot" cx="64.8" cy="34.5" r="2.5"/>
  <circle class="correlation-dot" cx="71.2" cy="29.3" r="2.5"/>
  <circle class="correlation-dot" cx="77.8" cy="35" r="2.5"/>
  <circle class="correlation-dot" cx="84.2" cy="22.2" r="2.5"/>
  <circle class="correlation-dot" cx="90.8" cy="21.8" r="2.5"/>
  <text class="fig-text" x="54" y="108" text-anchor="middle">positive</text>
  <text class="fig-note" x="54" y="122" text-anchor="middle">rise together</text>
  <path class="fig-line" d="M104.5 8 V92.5 H196"/>
  <circle class="correlation-dot" cx="115.2" cy="24.1" r="2.5"/>
  <circle class="correlation-dot" cx="121.8" cy="31.5" r="2.5"/>
  <circle class="correlation-dot" cx="128.2" cy="35.2" r="2.5"/>
  <circle class="correlation-dot" cx="134.8" cy="25.8" r="2.5"/>
  <circle class="correlation-dot" cx="141.2" cy="33.9" r="2.5"/>
  <circle class="correlation-dot" cx="147.8" cy="40.4" r="2.5"/>
  <circle class="correlation-dot" cx="154.2" cy="46.5" r="2.5"/>
  <circle class="correlation-dot" cx="160.8" cy="65.6" r="2.5"/>
  <circle class="correlation-dot" cx="167.2" cy="69.1" r="2.5"/>
  <circle class="correlation-dot" cx="173.8" cy="68.3" r="2.5"/>
  <circle class="correlation-dot" cx="180.2" cy="72" r="2.5"/>
  <circle class="correlation-dot" cx="186.8" cy="75.3" r="2.5"/>
  <text class="fig-text" x="150" y="108" text-anchor="middle">negative</text>
  <text class="fig-note" x="150" y="122" text-anchor="middle">one falls</text>
  <path class="fig-line" d="M200.5 8 V92.5 H292"/>
  <circle class="correlation-dot" cx="211.2" cy="25.4" r="2.5"/>
  <circle class="correlation-dot" cx="217.8" cy="76.8" r="2.5"/>
  <circle class="correlation-dot" cx="224.2" cy="43.1" r="2.5"/>
  <circle class="correlation-dot" cx="230.8" cy="38.9" r="2.5"/>
  <circle class="correlation-dot" cx="237.2" cy="49.6" r="2.5"/>
  <circle class="correlation-dot" cx="243.8" cy="70.9" r="2.5"/>
  <circle class="correlation-dot" cx="250.2" cy="51.7" r="2.5"/>
  <circle class="correlation-dot" cx="256.8" cy="76.6" r="2.5"/>
  <circle class="correlation-dot" cx="263.2" cy="21.8" r="2.5"/>
  <circle class="correlation-dot" cx="269.8" cy="26.3" r="2.5"/>
  <circle class="correlation-dot" cx="276.2" cy="46.9" r="2.5"/>
  <circle class="correlation-dot" cx="282.8" cy="62.9" r="2.5"/>
  <text class="fig-text" x="246" y="108" text-anchor="middle">none</text>
  <text class="fig-note" x="246" y="122" text-anchor="middle">no pattern</text>
</svg>
```

```html figure=confounder
<svg viewBox="0 0 300 182" role="img" aria-label="Three boxes. Wealth of the country, at the top, has an arrow to chocolate eaten per person and an arrow to Nobel prizes per person. A dashed line joins chocolate and prizes, marked go together. There is no arrow between them: neither causes the other.">
  <defs>
    <marker id="confounder-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box fig-focus" x="96" y="8" width="108" height="40" rx="4"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle">Wealth</text>
  <text class="fig-note" x="150" y="40" text-anchor="middle">of the country</text>
  <rect class="fig-box" x="8" y="104" width="120" height="40" rx="4"/>
  <text class="fig-text" x="68" y="121" text-anchor="middle">Chocolate eaten</text>
  <text class="fig-note" x="68" y="136" text-anchor="middle">per person</text>
  <rect class="fig-box" x="172" y="104" width="120" height="40" rx="4"/>
  <text class="fig-text" x="232" y="121" text-anchor="middle">Nobel prizes</text>
  <text class="fig-note" x="232" y="136" text-anchor="middle">per person</text>
  <path class="fig-line" d="M122 48 L68 104" marker-end="url(#confounder-arrow)"/>
  <path class="fig-line" d="M178 48 L232 104" marker-end="url(#confounder-arrow)"/>
  <path class="fig-line" d="M128 124 H172" stroke-dasharray="4 3"/>
  <text class="fig-note" x="150" y="162" text-anchor="middle">go together</text>
  <text class="fig-note" x="150" y="176" text-anchor="middle">neither causes the other</text>
</svg>
```
