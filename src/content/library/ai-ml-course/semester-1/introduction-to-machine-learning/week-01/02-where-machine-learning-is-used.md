---
title: "[Draft] Where machine learning is used, and when to use it"
date: 2026-10-24
description: "Machine learning suits decisions made many times, from plenty of examples, by a rule nobody can write down. What a wrong answer costs decides how a model is used, and a pattern a model finds shows that two things go together, which does not mean that one causes the other."
---

Machine learning is used where a decision is made many times, from data, by a rule that nobody can write down in full: unlocking a phone with a face, sorting mail into spam, flagging a card payment that may be fraud. Behind each use is a model trained on past cases, which gives an answer for each new case. Some of those answers are wrong, and what a wrong answer costs decides how the model is used and whether a person checks its answers.

## Uses, area by area

Most uses give one of three kinds of answer.

```figure
answers
The three kinds of answer. A category is one of a few named classes, a number can be any value on a scale, and groups of alike cases are found with no answer given in advance.
```

The table lists common uses by area. Most give one of the three kinds of answer; a few, such as self-driving cars, combine several models.

| Use | What the model works out |
| --- | --- |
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
| Finance: forecasting | Inflation, budgets and revenue |
| Finance: anti-money laundering | Transactions that look like criminal money moving |
| Customer support: voice assistants, chatbots | What a spoken or typed question asks for |

Each row is a learning problem as [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) describes it: a task, data about past cases, and a way to score the answers. For card fraud the task is to flag fraud, the data is past payments each labelled fraud or genuine, and the score counts false alarms and missed frauds separately. Giving a category is classification and giving a number is regression, both explained in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/); finding groups is clustering, explained in [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/). The groups of a customer segmentation are then used to decide what to offer each one, or to predict what each will buy. A recommendation is usually a predicted score for how much a person will like each item, and the highest-scoring items are shown.

A model is often one part of a larger program. In route finding, a search algorithm that learns nothing from data finds the path, using the minutes the model predicts.

```figure
route
The model predicts how long each road will take at this hour, from past traffic. A search adds up the minutes and finds the fastest path: 21 minutes through A, although the first road through B is quicker (7 minutes against 12).
```

Dynamic pricing is a fare that follows demand, lower in the low season and higher when many people want to travel; a model predicts the demand for each date.

Recommendation engines are on shopping, film, music, book, travel and food delivery sites, and banks use them for their own products. Two common approaches use different evidence: guess which film each one suggests to viewer B before reading the last row of each panel.

```figure
recommend
Recommending from similar people suggests film 3, because viewer A watched the same films as B, and film 3 as well. Recommending from similar items suggests film 4, a crime film like film 1.
```

Recommending from what similar people chose is called **collaborative filtering**; the people need not know each other. **Content-based recommendation** suggests items like those a person already chose. Association rules link items a third way, people who buy one item tending to buy another, and a real site combines several such models.

Sentiment analysis sorts text, such as a review or a short post, into positive, negative or neutral, so that a phone maker can see what people praise and what they complain about. Neutral is the hardest class: a post of two or three words, or a hashtag alone, often has no clear word of praise or complaint, and even people disagree about it. Text is [unstructured data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), with no fixed set of columns, so this belongs to a later subject of the course.

Voice assistants and chatbots have machine learning inside them, and a phone payment app's fraud check is the same kind of model as the card fraud check.

## How many mistakes are acceptable

Every model gives some wrong answers, and their cost differs by use. A film recommendation that misses costs nothing, since the viewer scrolls past it. A wrongly flagged card payment costs a message and some annoyance, and a missed fraud costs the bank money. An airport face check that accepts the wrong person, or a military radar that misses an aircraft, can cost far more. So how many mistakes are acceptable depends on the use, and on which kind of mistake it is.

A model that answers yes or no can be wrong in two ways. In a fraud check the answer "fraud" is called **positive**: positive names the answer the system is looking for, and does not mean good.

```figure
outcomes
The four outcomes of a fraud check. The two outlined in colour are the mistakes.
```

A **false positive** is a case the model flags that is really fine: a genuine payment called fraud, or a genuine mail sent to spam. A **false negative** is a case the model lets through that it should have flagged: an unnoticed fraud, or a spam mail in the inbox. The two cost different amounts, so they are counted separately. [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) shows a model that is right 99 times in 100 and misses every case of the rare class, which only separate counts reveal.

So an acceptable rate is stated for one kind of mistake at a time. Roughly, a card fraud check can live with one false alarm in 10,000 genuine payments, while an airport face check must accept the wrong person only about once in 100 million checks, and a military radar must miss an aircraft as rarely. At the gate the other mistake is cheap: a traveller wrongly stopped is checked by an officer, much like the bank's message.

A rate times the number of checks gives the mistakes a day. Suppose a bank checks 1,000,000 card payments a day and an airport 100,000 travellers (made-up volumes). Work out the bank's false alarms a day before looking.

```figure
perday
Mistakes in one day, one dot each. The bank counts false alarms, the cheap kind: 100 messages about payments the customers did make, a cost it can carry. The gate counts wrong people let in, the costly kind: 10 a day at the bank's rate, and at its own rate one in about 1,000 days, nearly three years.
```

Most systems that answer yes or no can be set to flag more cases or fewer: they usually give each case a score and flag those above a cut-off. Before looking, say which way the cut-off must move to miss fewer frauds, and at what cost.

```figure
cutoff
The same twelve payments with the cut-off in two places. Flagging more misses no fraud and raises three false alarms; flagging fewer raises none and misses two frauds. The mistakes are filled.
```

Where frauds and genuine payments overlap, moving the cut-off trades one kind of mistake for the other. Where to set it depends on what each kind costs, and the people who run the system decide. [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) returns to measuring each kind.

## A flag starts a check by a person

Card fraud detection looks for payments that do not fit a customer's usual pattern.

```figure
coffee
A customer who has bought one coffee every morning for two years buys ten in one morning. The model flags that payment because it does not fit the pattern.
```

Finding cases that do not fit the usual pattern is called **anomaly detection**. The answer is still a category, fraud or not, as in the first figure; anomaly detection is how the model finds it. A flag does not prove fraud: the coffees may be for friends. Blocking the card for that would annoy a good customer, who might move to another bank, so the bank checks first.

```figure
checkflow
A bank and a sign-in system handle a flag the same way: they ask before they block. The bank sends a text or app message asking whether the payment was the customer's. A sign-in from a new device or an unusual country must pass a second factor, a second proof such as a code sent to the phone. Usually only a "no", or a wrong or missing code, leads to a block.
```

Anti-money laundering works the same way on a larger scale. **Money laundering** is making money from crime look as if it came from a legal source, by passing it through accounts until its origin is hard to trace. In the United States, for example, banks must report every cash transaction over \$10,000, so criminals split large sums into deposits below that limit, which is itself a crime called **structuring**.

```figure
structuring
The same 36,000 dollars paid in at once, which is reported, or split into four deposits just under the 10,000 dollar limit, none of which is reported by itself.
```

Criminals also use **mule accounts**: accounts, often in someone else's name, used only to pass money on. Banks run models over the very many transactions of each day to flag such patterns: many deposits just under the limit, or money moving quickly through new accounts. Every flag goes to an investigator, who studies the accounts before anything is reported or anyone is accused. Most flags turn out to be innocent, and the review weeds out these false positives. In finance a person reviewing each flag is normal, because a wrong action against a customer costs too much to leave to a model; as [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) says, people still check a learned system and answer for it.

> **Self-driving cars and hard choices.** A self-driving car can meet a moment where every choice harms someone: braking hard may hurt its passenger, and driving on may hit a pedestrian. Nobody agrees whether it should protect the people inside or the person outside, or whether age, disability or numbers should count. This is a modern form of the trolley problem, in which a runaway tram can be switched onto a track where it kills one person instead of five. Who answers for the choice (the maker, the software developer, the owner or the passenger) is open too. Choices about values cannot be learned from data, because training needs examples with a right answer and here people do not agree on one. People make them as fixed rules, such as keeping to traffic law and putting safety first, and answer for them.

## A spam filter built two ways

A spam filter can be written as rules by a person, or learned from mail that people have labelled. Both are built with the same cycle of work.

```figure
spamtwo
The cycle for both filters. Only the second step differs. Evaluating means counting how much spam the filter catches and how much genuine mail it wrongly catches.
```

Built by hand, the second step means writing rules. A person can list signs of spam: words of urgency ("urgent", "immediately"), of distress or fear, a push to "click the link" (often to an address that does not match the sender), offers that play on the fear of missing out, and words such as "free", "credit card", "4U" and "amazing". Each sign becomes a rule:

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

Run the rule on the three mails below in your head before reading where each went.

```figure
rulesfail
The word list fails both ways. The first two mails are genuine and go to spam because of a listed word, underlined: false positives. The third is spam and reaches the inbox, because "fr3e" is not on the list: a false negative.
```

Each problem is fixed with another rule or exception: trust mail from contacts, trust the bank's address, add "fr3e". After a few months the filter is a long list in which a new rule can break an old one and nobody remembers why line 212 is there. The rules also describe last month's spam, because a rule can only be written after someone has seen the spam it blocks.

Learned, the second step means training a model on mail labelled as spam or genuine; genuine mail is called **ham**. The learning algorithm looks for words that are unusually common in spam compared with ham. In a made-up pile of 100 spam and 100 ham mails, guess which of these four words points to spam and which says nothing, then look.

```figure
words
How many of the 100 spam and the 100 ham mails contain each word, and the share of spam among the mails that contain it. "free" and "urgent" point to spam, "meeting" points away from it, and "the" is in almost every mail, so it says nothing either way.
```

The share for "free" is the spam mails that contain it over all the mails that contain it:

$$
\frac{60}{60 + 5} \approx 0.92
$$

So in this pile a mail with "free" is spam about 92 times in 100. Nobody typed "free is suspicious" or "ignore the word the": these facts were counted from labelled mail. A real learning algorithm combines the evidence from many words, and from other features such as the sender, measuring each one from the data in the same way.

The learned filter is a much shorter program, easier to maintain, and usually more accurate. The special cases are still there, in the labelled mail and in the numbers training produced from it.

| | By hand | Learned |
| --- | --- | --- |
| Who works out the logic | A person, by reading spam | Training, by counting labelled mail |
| Where the logic is kept | In the code | In the data, and the numbers training produced |
| When spam changes | A person writes and tests new rules | The model is trained again on new labelled mail |
| Why a mail was caught | The rule that fired | Often hard to say |
| What it needs to start | Someone who knows spam | Many correctly labelled mails |
| What it misses | Anything no rule covers | Anything the labelled mail lacked |

How easily a person can see why a model gave its answer, the fourth row, is called **interpretability**; [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) weighs it against accuracy.

## Retraining the filter as spam changes

A learned filter keeps up with new tricks through new data. When readers report mails that say "fr3e" as spam, those mails join the labelled mail, and after the next training "fr3e" is one more counted pattern.

```figure
retrain
The retraining loop. None of its four steps needs a person to understand the new trick, so the loop can be automated, for example to run every night.
```

The loop is like a deployment pipeline with a test gate: a new model goes out only when its evaluation is good enough, as a build goes out only when it passes its tests.

An automated loop still depends on people. A person designs it, decides what counts as good enough, and watches the labels coming in: if many readers mark newsletters they are tired of as spam, the filter learns to treat those newsletters as spam. The loop also learns a trick only after mails that use it have been labelled, so a filter always runs a little behind the spammers, as [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) explains. [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/) compares ways of retraining as data keeps arriving.

## When to use machine learning

Machine learning is the right tool when people cannot write the rule by hand, and there are many examples with known answers to learn it from.

```figure
when
Two questions decide. A rule that is known and fixed is written by hand; an unknown rule with few examples gives a model too little to learn from.
```

Payroll needs no learning: its rules are written down and exact (so many days, at such a rate, with this much tax), and a model learned from past payslips would be a slower, less exact copy that is sometimes wrong. The pass or fail rule in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) is the same. At the other end, a handful of recorded cases is too little to learn from, because a few rows fit many different rules.

People cannot write the rule in six typical situations. The first is a task people can do for one case but not for all: sorting the objects in one photo into people, chairs and toys is easy, but cameras in 100 kindergarten rooms, each taking a photo a minute, make 100 × 60 × 8 = 48,000 photos in an eight-hour day. Medical scans are a harder case. An MRI scan is a stack of two-dimensional images, called slices, that together make a three-dimensional picture, and one scan can hold hundreds. Segmenting an organ means marking it in every slice.

```figure
slices
The organ marked in colour, inside the outline of the body. In one scan its shape changes from slice to slice, and the same slice differs in size, shape and position from one person to the next.
```

By hand that is far too slow, and a fixed rule fails for both reasons the figure shows. A model trained on scans that experts have marked segments new scans, the same way every time.

The second is a skill people have but cannot explain: recognising a friend's face, matching a fingerprint or a face to a person (biometrics), recognising speech, reading handwriting. Try to say what makes a handwritten 2 before looking.

```figure
twos
Five shapes, each written by someone as a 2: a plain one, one with a loop, three straight strokes, a long tail, and one that could be read as a 7.
```

Every rule either leaves out a real 2 or lets in something that is not one. The only definition that works is a large collection of shapes people wrote meaning 2, and a model learns from it. Its answers are not always right, and neither are a person's or a hand-written program's.

The third is a problem nobody has expertise in. Nobody has driven the ground a rover meets on Mars, and a radio signal takes about 3 to 22 minutes each way, so the rover cannot be steered live: it must judge the ground from its own camera images, and learning from images of terrain is one way to do that. Its images are also too many for people to study, which is the first situation again.

The fourth is a problem where each person needs a different answer. In personalised medicine the right treatment depends on a patient's history and the treatments already tried, and nobody can write separate rules for a million patients; a model with each patient's history among its features can suit its answer to each one. Recommendations are the same, and so is what each person counts as spam.

The fifth is a pattern hidden in large data, which shows only across thousands of cases and many features: signs of a disease spread over dozens of test results, or structure in DNA. People cannot find it by reading the data, so they cannot write it as rules. Forecasting sales, prices or demand from years of records belongs here.

The sixth is a problem whose rules keep changing, as spammers and fraudsters change their methods; a model can be trained again on new examples.

## A pattern is not a cause

A model finds patterns: things that tend to occur together in the data. Two quantities are **correlated** when they tend to change together across cases.

```figure
correlation
Each dot is one case. In a positive correlation the two values rise together; in a negative one, one falls as the other rises; with no correlation there is no pattern.
```

One thing causes another (**causation**) when changing the first changes the second. A correlation does not show which of the two causes the other, or whether either does.

In 2012 a short paper in the New England Journal of Medicine compared countries by chocolate eaten and Nobel prizes won, both per head of population, and found a strong correlation, with Switzerland top on both. The numbers are real, and eating chocolate does not help anyone win a Nobel prize. Think of a third thing that could raise both before looking.

```figure
confounder
Wealth raises both chocolate eating and Nobel prizes, so the two go together (the dashed line) although neither causes the other. An arrow here means "raises".
```

Rich countries can afford chocolate, a luxury, and spend more on research and universities, which leads to prizes. A hidden common cause like this is called a **confounder**. Engineers meet the same thing in monitoring: if two unrelated services slow down every night at 2 a.m., the cause is usually something that loads both, such as a backup job, and restarting one does nothing for the other.

A model uses whatever correlations its data contains, and cannot tell a cause from a common cause. For prediction that is often fine: chocolate sales would estimate the prizes of countries like the ones the model learned from fairly well, because the link through wealth is real. For deciding what to change it fails: more chocolate would not raise a country's wealth, or its prizes. Knowing what a change will do needs the cause, which usually takes an experiment or knowledge of the field.

In a famous story from shopping data, shoppers who bought diapers on Friday evenings often bought beer too: young parents sent out for diapers picked up something for the weekend. It is traced to a United States drugstore chain's receipts in the early 1990s, but accounts differ and the chain is said never to have moved the products together, so it is best read as an illustration. A rule "people who buy X tend to buy Y" is an association rule, which [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) explains; plainer examples are milk with bread, or milk with butter and eggs.

An association rule is a correlation between purchases: it says that two items go together, and nothing about why. Here the likely common cause is the shopper, a young parent at the end of the week. A shop can still place the items together, or suggest one to buyers of the other, because those uses need only that the items go together; it would be wrong to conclude that one purchase makes people buy the other.

## What to remember

- Machine learning suits decisions made many times, from data, by a rule nobody can write in full. Most uses give a category, a number or groups.
- A false positive flags a case that is fine; a false negative misses one that should be flagged. Each kind has its own acceptable rate, set by its cost, and a rate times the number of checks gives the mistakes a day.
- Where a wrong action is costly, a flag starts a check by a person.
- A hand-written and a learned spam filter share one cycle; only the build step differs. Retraining can be automated, and people still design and watch it.
- Write the rule by hand when it is known and fixed; learn it when it is not, from many examples with answers.
- A correlation can come from a confounder. It is enough to predict with, and not enough to decide what to change.

## Test yourself

1. A hospital uses a model to flag X-rays that may show a broken bone, and a doctor looks at every flagged X-ray. Which mistake is worse here, a false positive or a false negative, and how should the model be set?
2. Would you use machine learning for each of these: working out the tax on an invoice; spotting faulty parts in photos from a production line that takes ten pictures a second; suggesting the next song for one listener?
3. Spammers start writing "fr3e" instead of "free". What has to happen in each kind of spam filter before such mail is caught?
4. People who carry a lighter are more likely to get lung cancer than people who do not. Does carrying a lighter cause lung cancer? Would "carries a lighter" still help a model predict who gets it?
5. Draw from memory the four outcomes of a spam filter as a two by two table, and mark the false positive and the false negative. Then name the filter's task, performance measure and experience, as the first post of this week defines them.

> **Answers.**
>
> 1. A false negative is worse. A missed fracture leaves a patient untreated, while a false positive costs a doctor a minute to look at the X-ray and clear it. Since a doctor checks every flag anyway, the model should be set to flag generously: more false alarms, fewer missed fractures.
> 2. The tax: no. Its rules are known and exact, so write them by hand. The faulty parts: yes. There are far too many photos for people to check, and what a fault looks like is hard to put into rules. The songs: yes, because each listener needs a different answer.
> 3. In the hand-written filter, a person must notice the trick, write a rule for it, test the rule and deploy it. In the learned filter, mails containing "fr3e" must be labelled as spam, for example when readers report them, and the model must be trained again on the updated mail. If the retraining loop is automated, that happens on its next run.
> 4. No. Smoking causes both: smokers carry lighters, and smoking causes lung cancer, so smoking is the confounder. The feature would still help a model predict, because the correlation is real, but taking people's lighters away would not lower their risk.
> 5. Columns: sent to spam, or let into the inbox. Rows: the mail is spam, or ham. Ham sent to spam is the false positive; spam in the inbox is the false negative. The task is sorting mail into spam or ham, the performance measure is how much spam it catches and how much ham it wrongly catches, and the experience is the labelled mail.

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
<svg viewBox="0 0 300 222" role="img" aria-label="A table of four films and two viewers. Top panel, similar people: viewer A watched films 1, 2 and 3; viewer B watched films 1 and 2, and film 3 is suggested to B. Bottom panel, similar items: the genres are crime, drama, comedy and crime; viewer B watched films 1 and 2, and film 4, a crime film like film 1, is suggested.">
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
  <text class="fig-text" x="266" y="218" text-anchor="middle">suggest</text>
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
  <text class="fig-text" x="224" y="90" text-anchor="middle">structuring</text>
  <text class="fig-note" x="224" y="104" text-anchor="middle">four of $9,000</text>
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
  <text class="fig-note" x="201" y="143">95</text>
  <text class="fig-note" x="202.4" y="155">96</text>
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
