---
title: "[Draft] Where machine learning is used, and when to use it"
date: 2026-10-24
description: "Machine learning suits decisions made many times, from plenty of examples, by a rule nobody can write down. What a wrong answer costs decides how a model is used, and a pattern a model finds shows that two things go together, which does not mean that one causes the other."
---

Machine learning is used wherever a decision has to be made many times, from data, by a rule that nobody can write down in full: unlocking a phone with a face, sorting mail into spam, flagging a card payment that may be fraud. Behind each use is a model trained on past cases, which gives an answer for each new case. Some of those answers are wrong, and what a wrong answer costs decides how the model is used and whether a person checks its answers.

## Uses, area by area

The table lists common uses by area, with what the model in each one works out from data.

| Area | Use | What the model works out |
| --- | --- | --- |
| Phones | Face unlock | Whether the face at the camera is the owner's |
| Phones | Autocorrect, next-word prediction | The word meant, or the word most likely to come next |
| Phones | Photo tagging | Which photos show the same person |
| Transport | Best route | How long each road will take at this time of day |
| Transport | Dynamic pricing | How many people will want to travel on each date |
| Transport | Extra buses and trains at festivals | Which routes will be busiest |
| Transport | Self-driving cars | What is on the road around the car |
| Web services | Recommendations | What this person is likely to want next |
| Web services | Sentiment analysis | Whether a review or a post is positive, negative or neutral |
| Sales and marketing | Customer segmentation | Which customers behave alike |
| Sales and marketing | Demand forecasting | How much of a product will sell |
| Security | Malware detection | Whether a file is harmful |
| Security | Biometric checks | Whether a face or a fingerprint belongs to the person it claims to be |
| Security | Video surveillance | Whether people or vehicles are moving in an unusual way |
| Finance | Card fraud detection | Whether a payment fits the customer's usual pattern |
| Finance | Credit scoring, loan approval | How likely a borrower is to repay |
| Finance | Forecasting | Future inflation, budgets and revenue |
| Finance | Anti-money laundering | Which transactions look like criminal money being moved |
| Customer support | Voice assistants, chatbots | What a spoken or typed question asks for |

Each row is a learning problem in the sense of [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): a task, data about past cases to learn from, and a way to score the answers. Most of these answers come in three kinds. Some are a category, such as the owner's face or not, or fraud or genuine. Some are a number, such as the minutes a road will take or the seats sold on a date. These two kinds are called classification and regression, which [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) explains. Customer segmentation is the third kind: it sorts customers into groups that behave alike, with no answer given in advance. That is clustering, which [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) explains. Segmentation is rarely the end goal: the groups are then used to decide what to offer each one, or to predict what each will buy. A recommendation is usually a predicted score, such as how much a person is likely to like each item, and the items with the highest scores are shown.

In route finding, a model predicts how long each road will take at this hour from past traffic, and a search algorithm that learns nothing from data (see [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)) finds the fastest path with those times. Dynamic pricing means a fare that changes with demand. Seats cost less in the low season and more when many people want to travel, and a model predicts the demand for each date so that the price can follow it.

Recommendation engines are on shopping sites, film and music services, book sites, travel sites and food delivery apps, and banks use the same idea to suggest their own products. One common approach links people who buy alike, whether or not they know each other. When one of them buys something new, it is suggested to the others. Recommending from what similar people chose is called collaborative filtering. Content-based recommendation works from the items instead: it suggests items like the ones a person already chose. Association rules, explained in [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), link items in another way: people who buy one item tend to buy another. In practice a site combines several models of these kinds.

Sentiment analysis sorts a piece of text, such as a product review or a post of a few words, into positive, negative or neutral. A phone maker can then see which features of a phone people praise and which they complain about. Neutral is the hardest class to get right: a post of two or three words, or a hashtag alone, often has no clear word of praise or complaint, and even people often disagree on whether such a post is mildly positive or neutral. Text is [unstructured data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), so this kind of problem belongs to a later subject of the course.

Voice assistants and chatbots answer customers' questions, with machine learning inside them, as [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) describes. The fraud check that runs when someone pays through a phone payment app is machine learning of the same kind as the card fraud check in the table.

## How many mistakes are acceptable

Every model gives some wrong answers, and what a wrong answer costs differs from one use to another. A film recommendation that misses costs nothing: the viewer scrolls past it. A card fraud check that wrongly flags a payment costs a message to the customer and some annoyance, and one that misses a fraud costs the bank money. A biometric check at an airport that accepts the wrong person, or a military radar that misses an aircraft, can cost far more.

So the number of mistakes that can be accepted depends on where the model is used, and on which kind of mistake it is.

A model that answers yes or no can be wrong in two ways, and each has a name. Take a fraud check, where the answer "fraud" is called positive. Positive here names the answer the system is looking for, and does not mean good.

| | Model flags it as fraud | Model lets it through |
| --- | --- | --- |
| The payment really is fraud | true positive (fraud caught) | false negative (fraud missed) |
| The payment is genuine | false positive (false alarm) | true negative (correct) |

A **false positive** is a case the model flags that is really fine: a genuine payment called fraud, or a genuine mail sent to the spam folder. A **false negative** is a case the model lets through that it should have flagged: a fraud that goes unnoticed, or a spam mail that reaches the inbox. The two cost different amounts, so they are counted separately. [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) shows a model that is right 99 times in 100 and still misses every case of the rare class, which only the separate counts reveal.

The acceptable rate is stated for one kind of mistake at a time. As a rough illustration, a card fraud check can live with about one false alarm in 10,000 genuine payments. An airport face check at the gate must accept the wrong person far more rarely, about once in 100 million checks, and the same holds for a military radar that misses an aircraft. A traveller wrongly stopped at the gate goes to an officer for a check, a cost much like the bank's message.

A rate such as one in 10,000 sounds small until it is multiplied by the number of cases. Suppose a bank checks 1,000,000 card payments a day, nearly all of them genuine, and an airport checks 100,000 travellers a day. These volumes are made up for the example.

| System | Checks a day | Mistake counted | Rate | Mistakes a day |
| --- | --- | --- | --- | --- |
| Card fraud check | 1,000,000 | False alarm | 1 in 10,000 | 100 |
| Airport face check | 100,000 | Wrong person accepted | 1 in 10,000 | 10 |
| Airport face check | 100,000 | Wrong person accepted | 1 in 100,000,000 | 0.001 |

For the bank, 100 false alarms a day means 100 customers who get a message about a payment they did make. The bank can carry that cost. For the airport, the same rate would let ten wrong people through the gate every day, which is far too many. At one in 100 million, 0.001 wrong accepts a day is one in about 1,000 days, which is nearly three years.

Most systems that answer yes or no can be set to flag more cases or fewer. Flagging more catches more fraud and raises more false alarms, and flagging fewer does the reverse. Where to set it depends on what each kind of mistake costs, and the people who run the system decide that. [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) returns to measuring each kind of mistake.

## A flag starts a check by a person

Card fraud detection looks for payments that do not fit a customer's usual pattern. Someone who has bought one coffee at the same café every morning for two years and then buys ten in one morning has made an unusual payment, and the model flags it. Finding cases that do not fit the usual pattern is called **anomaly detection**.

A flag does not prove fraud. The customer may simply have bought coffee for friends. If the bank blocked the card of a customer of twenty years for that, it would annoy a good customer, who might move to another bank. So the bank checks before it acts. The usual first step is a text or app message saying that an unusual payment was seen and asking the customer to reply if it was not theirs. Only after that check does the bank block the card. Sign-in systems handle risk in the same way: when a sign-in comes from a new device or an unusual country, the system asks for a second factor instead of locking the account, and usually only a failed challenge leads to a block.

Anti-money laundering works the same way, on a larger scale. Money laundering is making money from crime look as if it came from a legal source, by passing it through accounts and transactions until its origin is hard to trace. In the United States, for example, banks must report every cash transaction over \$10,000 to the government. Criminals therefore split large sums into many deposits below that limit, which is itself a crime called structuring. They also move the money through mule accounts: accounts, often in someone else's name, used only to pass money on. Banks run models over the very large number of transactions they handle every day to flag patterns like these, such as many deposits just under the limit, or money that passes quickly through new accounts.

Every case the model flags goes to an investigator, a person who studies the accounts and transactions before anything is reported or anyone is accused. Most flagged cases turn out to be innocent, and the review exists to weed out these false positives. In finance a person reviewing each flag is normal practice, because a wrong action against a customer costs too much to leave to a model alone. This is one of the places where, as [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) puts it, people still check a learned system and answer for it.

> **Self-driving cars and hard choices.** A self-driving car can meet a moment where every choice harms someone: braking hard may hurt its passenger, and driving on may hit a pedestrian who has stepped into the road. There is no answer everyone accepts on whether the car should protect the people inside or the person outside, or whether age, disability or the number of people should count. This is a modern form of the trolley problem, a thought experiment in which a runaway tram can be switched onto a track where it kills one person instead of five. There is also the question of who answers for a harmful choice: the maker, the developer of the software, the owner or the passenger. These are choices about values, so they cannot be learned from data. People make them, usually as fixed rules such as keeping to traffic law and putting safety first, and people answer for them.

## A spam filter built two ways

A spam filter can be written as rules by a person, or learned from mail that people have labelled. Both versions are built with the same cycle of work:

1. Study the problem: read spam and see what it has in common.
2. Build the filter.
3. Evaluate it: run it on mail, and count how much spam it catches and how much genuine mail it wrongly catches.
4. If the result is good enough, launch it.
5. If not, analyse the errors and go back to step 1.

Only step 2 differs between the two versions.

```figure
spam-two-ways
Both filters are built with the same cycle. Only the second step differs: a person writes the rules, or a model is trained on labelled mail.
```

Built by hand, step 2 means writing rules. Spam has signs that a person can list: words that create urgency ("urgent", "immediately", "right away"), words of distress or fear, a push to "click the link", often to an address that does not match the sender, offers that play on the fear of missing out, and words such as "free", "credit card", "4U" and "amazing". Each sign becomes a rule:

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

This first version catches a lot of spam and fails in both directions. A colleague writes "Are you free on Friday?" and the mail goes to spam: a false positive. A bank sends a genuine statement that mentions a credit card, and that goes to spam too. Spammers notice which words are blocked and write "fr3e" or "f r e e", and those mails get through: false negatives. Each problem is fixed with another rule or an exception to one: trust mail from contacts, trust the bank's own address, add "fr3e" to the list. After a few months the filter is a long list of rules with exceptions, in which a new rule can break an old one and nobody remembers why line 212 is there. The rules also describe last month's spam, because a rule can only be written after someone has seen the spam it blocks.

Learned, step 2 means training a model on mail that people have already labelled as spam or as genuine. Genuine mail is called **ham**. The learning algorithm looks for words and phrases that are unusually common in spam compared with ham. Counting is enough to show the idea. Take a made-up pile of 200 labelled mails, 100 spam and 100 ham, and count how many of each contain a given word:

| Word | In spam (of 100) | In ham (of 100) |
| --- | --- | --- |
| free | 60 | 5 |
| urgent | 30 | 2 |
| meeting | 2 | 40 |
| the | 95 | 96 |

Of the 65 mails that contain "free", 60 are spam. So in this pile a mail that contains "free" is spam about 92 times in 100:

$$
\frac{60}{60 + 5} \approx 0.92
$$

Here 60 is the number of spam mails that contain "free", and 5 is the number of ham mails that contain it. The word "urgent" points the same way, with $30 / 32 \approx 0.94$. The word "meeting" points the other way: only 2 of the 42 mails that contain it are spam, about 5 in 100. The word "the" is in almost every mail, so it says nothing either way: 95 of the 191 mails that contain it are spam, about half.

Nobody typed "free is suspicious" or "ignore the word the". These facts were counted from labelled mail. A real learning algorithm combines the evidence from many words, and from other features of each mail such as the sender, but it measures the evidence for each one from the data in the same way.

The learned filter is a much shorter program than the long list of rules, easier to maintain, and usually more accurate. The special cases are still there, in the labelled mail and in the numbers that training produced from it. The two versions compare like this:

| | Written by hand | Learned from labelled mail |
| --- | --- | --- |
| Who works out the logic | A person, by reading spam | The learning algorithm, by counting over labelled mail |
| Where the knowledge is kept | In the code | In the data, and in the numbers training produced |
| When spam changes | A person writes and tests new rules | New labelled mail arrives, and the model is trained again |
| Why a mail was caught | The rule that fired | Often hard to say |
| What it needs to start | Someone who knows what spam looks like | Many correctly labelled mails |
| What it misses | Anything nobody wrote a rule for | Anything the labelled mail did not contain |

How easily a person can see why a model gave its answer, the fourth row of the table, is called interpretability, and [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) weighs it against accuracy.

## Retraining the filter as spam changes

A learned filter keeps up with new tricks through new data. When people press "report spam" on mails that say "fr3e", those mails join the labelled mail. When the model is trained again on the larger pile, "fr3e" becomes one more counted pattern. This cycle has four steps: the labelled mail is updated, the model is trained, the result is evaluated, and the new model is launched. None of them needs a person to understand the new trick, so the whole cycle can be automated, for example to run every night.

```figure
retrain-loop
Mail that readers report joins the labelled mail. The model is trained again, evaluated, and launched if it is good enough.
```

The loop is like a deployment pipeline with a test gate: a new build goes out only when it passes its tests, and a new model goes out only when its evaluation is good enough.

An automated loop still depends on people. A person designs the loop, decides what counts as good enough, and watches the labels coming in. If many readers mark newsletters they are tired of as spam, the filter learns to treat those newsletters as spam. The loop can also learn a new trick only after mails that use it have been labelled, so a filter always runs a little behind the spammers, as [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) explains. [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/) compares ways of retraining a model as data keeps arriving.

## When to use machine learning

Machine learning is the right tool when a decision needs a rule that people cannot write by hand, and there are many examples with known answers to learn it from. That happens in six typical situations.

The first is a task that people could do for one case but not for all of them. Sorting the objects in one photo into people, chairs and toys is easy by hand. A kindergarten with cameras in 100 rooms, each taking a photo every minute, produces about 48,000 photos in an eight-hour day, and as many again the next day, so nobody can label them all. Medical scans are a harder case of the same kind. An MRI scan is a stack of two-dimensional images, called slices, that together make a three-dimensional picture of the body, and one scan can hold hundreds of slices. Segmenting an organ means marking, in every slice, which part of the image belongs to the liver or the stomach. Doing that by hand for every patient is far too slow, and a fixed rule fails because organs differ in size, shape and position from one person to the next. A model trained on scans that experts have marked can do it for new scans. Here machine learning automates work that would take people far too long, and does it the same way every time.

The second is a skill that people have but cannot explain. You recognise a friend's face in a crowd at once, and you could not write down how you do it. Matching a fingerprint or a face to a person (biometrics), recognising speech and reading handwriting are the same. Handwritten digits show it most clearly. Nobody can write a rule that says what makes a 2: some 2s have a loop at the bottom, some are made of three straight strokes, and some look more like a 7 than like the 2 next to them.

```figure
twos
Five shapes, each written by someone as a 2. No description of strokes covers all of them, and the last one could be read as a 7.
```

Every rule either leaves out a real 2 or lets in something that is not a 2. The only definition of a 2 that works is a large collection of shapes that people wrote meaning 2, and a model learns from that collection. Its answers are not always right, but neither are a person's, and neither are those of a program written by hand.

The third is a problem nobody has expertise in. Nobody has driven across the ground a rover meets on Mars, so nobody can write in advance what to do about every rock, slope and patch of sand. The rover is also too far away to be steered live: a radio signal takes between about 3 and 22 minutes to travel each way. So the rover has to judge the ground in front of it for itself, from its own camera images, and learning from images of terrain is one way to build that judgement. The rover also sends back far more images than people can study one by one, which is the first situation again.

The fourth is a problem where each person needs a different answer. In personalised medicine the treatment that suits a patient depends on that patient's history and on the treatments already tried. No team can write a separate set of rules for each of a million patients. A model trained on many patients' records, with each patient's own history among its features, can give an answer suited to the patient in front of it. Recommendations work the same way: the films that suit one viewer differ from those that suit another, and so does what one person counts as spam.

The fifth is a pattern hidden in large data. Some relationships show only when thousands of cases and many features are looked at together, such as the signs of a disease spread across dozens of test results, or the structure in a DNA sequence. People cannot find these by reading the data, and so cannot write them as rules. Forecasting sales, prices or demand belongs here too, because the patterns are in years of past records.

The sixth is a problem whose rules keep changing. Spammers and fraudsters keep changing their methods, so rules written once are soon out of date. A model can be trained again on new examples, as the spam filter above is.

Machine learning is the wrong tool when the rule is known and does not change. Payroll needs no learning: its rules are written down and exact (so many days, at such a rate, with this much tax). A model learned from past payslips would only be a slower and less exact copy of the formula, and sometimes wrong. The pass or fail rule in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) is the same: when the rule is known, write it by hand. Machine learning also needs many examples with known answers. A problem with only a handful of recorded cases gives a model too little to learn from, because a few rows fit many different rules.

## A pattern is not a cause

A model finds patterns: things that tend to occur together in the data. Two quantities are **correlated** when they tend to change together across cases: where one is high, the other tends to be high too, or, for a negative correlation, low. One thing causes another (**causation**) when changing the first changes the second. A correlation in data does not show which of the two causes the other, or whether either does.

Chocolate and Nobel prizes show the difference. In 2012 a short paper in the New England Journal of Medicine compared countries by how much chocolate their people eat and how many Nobel prizes they have won, both per head of population, and found a strong correlation. Switzerland came top on both. The numbers are real, and eating chocolate does not help anyone win a Nobel prize.

Both numbers follow a third one, the wealth of the country. Rich countries eat more chocolate, because chocolate is a luxury their people can afford. Rich countries also spend more on research and universities, which leads to more prizes. Wealth pushes both numbers up, so they rise together without either causing the other. A hidden common cause like this is called a **confounder**.

```figure
confounder
Wealth raises both chocolate eating and Nobel prizes, so the two rise together although neither causes the other.
```

Engineers meet the same thing in monitoring. If response times on two unrelated services climb every night at 2 a.m., the cause is usually something that loads both, such as a backup job that runs then, and restarting one service does nothing for the other.

A model uses whatever correlations its training data contains, and it cannot tell a cause from a common cause. For prediction that is often fine. A model that estimated a country's Nobel prizes from its chocolate sales would do fairly well on countries like the ones it learned from, because the link through wealth is real. For deciding what to change it fails: sending a country more chocolate would not raise its prizes. Knowing what a change will do needs the cause, which usually takes an experiment or knowledge of the field, and a pattern in data alone cannot supply it.

Shopping data gives a famous example of a pattern found by a machine. The story is that shoppers who bought diapers on Friday evenings often bought beer too: young parents, sent out for diapers at the end of the week, picked up something for the weekend. It is usually traced to an analysis of a United States drugstore chain's receipts in the early 1990s. Accounts of it differ, and the chain is said never to have moved the two products together, so it is best read as an illustration. A rule of this kind, "people who buy X tend to buy Y", is called an association rule, and [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) explains what such rules are and how the baskets in the data support them. Plainer examples are milk with bread, or milk with butter and eggs.

An association rule is a correlation between purchases. It says that two items go together in the receipts, and nothing about why. Here the likely common cause is the shopper: young parents at the end of the week. A shop can use the rule without knowing the cause, by placing the items near each other or by suggesting one to people who buy the other, because those uses need only that the items go together. It would be wrong to conclude that one purchase makes people buy the other.

## What to remember

- Machine learning is used where a decision is made many times from data and nobody can write the rule in full: on phones, in transport, recommendations, marketing, security, finance and customer support.
- Most uses give an answer of one of three kinds: a category (fraud or genuine), a number (minutes on a road), or groups of similar cases (customer segments). A recommendation is usually a predicted score.
- Every model makes mistakes. A false positive flags a case that is fine; a false negative misses a case it should have flagged. The acceptable rate is set for each kind of mistake by what it costs: a card fraud check can live with about one false alarm in 10,000 genuine payments, while an airport gate must accept the wrong person only about once in 100 million checks.
- Where a wrong action is costly, a model's flag starts a check by a person. A bank asks the customer before blocking a card, and investigators review every money laundering flag.
- A spam filter written by hand and one learned from labelled mail follow the same cycle. Only the step that produces the logic differs. Retraining on new labelled mail keeps a learned filter up to date, and that loop can be automated, but people still design it and watch it.
- Use machine learning when there are too many cases for people, when people cannot explain the skill, when nobody has the expertise, when each person needs a different answer, when patterns are hidden in large data, or when the rules keep changing. Write the rule by hand when it is known and fixed, as in payroll.
- A pattern in data is a correlation. It can come from a hidden common cause, a confounder, as wealth lies behind both chocolate and Nobel prizes. A correlation is enough to predict with, and it is not enough to decide what to change.

## Test yourself

1. A hospital uses a model to flag X-rays that may show a broken bone, and a doctor looks at every flagged X-ray. Which mistake is worse here, a false positive or a false negative, and how should the model be set?
2. Would you use machine learning for each of these: working out the tax on an invoice; spotting faulty parts in photos from a production line that takes ten pictures a second; suggesting the next song for one listener?
3. Spammers start writing "fr3e" instead of "free". What has to happen in each kind of spam filter before such mail is caught?
4. People who carry a lighter are more likely to get lung cancer than people who do not. Does carrying a lighter cause lung cancer? Would "carries a lighter" still help a model predict who gets it?

> **Answers.**
>
> 1. A false negative is worse. A missed fracture leaves a patient untreated, while a false positive costs a doctor a minute to look at the X-ray and clear it. Since a doctor checks every flag anyway, the model should be set to flag generously: more false alarms, fewer missed fractures.
> 2. The tax: no. Its rules are known and exact, so write them by hand. The faulty parts: yes. There are far too many photos for people to check, and what a fault looks like is hard to put into rules. The songs: yes, because each listener needs a different answer.
> 3. In the hand-written filter, a person must notice the trick, write a rule for it, test the rule and deploy it. In the learned filter, mails containing "fr3e" must be labelled as spam, for example when readers report them, and the model must be trained again on the updated mail. If the retraining loop is automated, that happens on its next run.
> 4. No. Smoking causes both: smokers carry lighters, and smoking causes lung cancer, so smoking is the confounder. The feature would still help a model predict, because the correlation is real, but taking people's lighters away would not lower their risk.

## Figures

```html figure=spam-two-ways
<svg viewBox="0 0 360 236" role="img" aria-label="One cycle of work with a choice at the second step. Study the problem, then either write rules by hand or train a model on labelled mail, then evaluate. If the result is good enough, launch. If not, analyse the errors and go back to studying the problem.">
  <defs>
    <marker id="spam-two-ways-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="110" y="8" width="140" height="30" rx="4"/>
  <text class="fig-text" x="180" y="27" text-anchor="middle">Study the problem</text>
  <path class="fig-line" d="M180 38 V48 H95 V62" marker-end="url(#spam-two-ways-arrow)"/>
  <path class="fig-line" d="M180 48 H265 V62" marker-end="url(#spam-two-ways-arrow)"/>
  <rect class="fig-box" x="20" y="64" width="150" height="44" rx="4"/>
  <text class="fig-text" x="95" y="82" text-anchor="middle">Write rules</text>
  <text class="fig-note" x="95" y="98" text-anchor="middle">by hand</text>
  <text class="fig-note" x="180" y="90" text-anchor="middle">or</text>
  <rect class="fig-box fig-focus" x="190" y="64" width="150" height="44" rx="4"/>
  <text class="fig-text" x="265" y="82" text-anchor="middle">Train a model</text>
  <text class="fig-note" x="265" y="98" text-anchor="middle">on labelled mail</text>
  <path class="fig-line" d="M95 108 V118 H265 V108"/>
  <path class="fig-line" d="M180 118 V132" marker-end="url(#spam-two-ways-arrow)"/>
  <rect class="fig-box" x="110" y="134" width="140" height="30" rx="4"/>
  <text class="fig-text" x="180" y="153" text-anchor="middle">Evaluate</text>
  <path class="fig-line" d="M250 149 H275 V196" marker-end="url(#spam-two-ways-arrow)"/>
  <text class="fig-note" x="282" y="180">good enough</text>
  <path class="fig-line" d="M110 149 H85 V196" marker-end="url(#spam-two-ways-arrow)"/>
  <text class="fig-note" x="92" y="180">not good enough</text>
  <rect class="fig-box" x="210" y="198" width="130" height="30" rx="4"/>
  <text class="fig-text" x="275" y="217" text-anchor="middle">Launch</text>
  <rect class="fig-box" x="20" y="198" width="130" height="30" rx="4"/>
  <text class="fig-text" x="85" y="217" text-anchor="middle">Analyse errors</text>
  <path class="fig-line" d="M20 213 H8 V23 H108" marker-end="url(#spam-two-ways-arrow)"/>
</svg>
```

```html figure=retrain-loop
<svg viewBox="0 0 360 180" role="img" aria-label="A loop of four steps: labelled mail, train a new model, evaluate and launch if good enough, new mail that readers report as spam, and back to labelled mail. In the middle: can be automated.">
  <defs>
    <marker id="retrain-loop-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="10" y="12" width="150" height="44" rx="4"/>
  <text class="fig-text" x="85" y="30" text-anchor="middle">Labelled mail</text>
  <text class="fig-note" x="85" y="45" text-anchor="middle">spam or ham</text>
  <path class="fig-line" d="M160 34 H198" marker-end="url(#retrain-loop-arrow)"/>
  <rect class="fig-box fig-focus" x="200" y="12" width="150" height="44" rx="4"/>
  <text class="fig-text" x="275" y="30" text-anchor="middle">Train</text>
  <text class="fig-note" x="275" y="45" text-anchor="middle">a new model</text>
  <path class="fig-line" d="M275 56 V122" marker-end="url(#retrain-loop-arrow)"/>
  <rect class="fig-box" x="200" y="124" width="150" height="44" rx="4"/>
  <text class="fig-text" x="275" y="142" text-anchor="middle">Evaluate, launch</text>
  <text class="fig-note" x="275" y="157" text-anchor="middle">if good enough</text>
  <path class="fig-line" d="M200 146 H162" marker-end="url(#retrain-loop-arrow)"/>
  <rect class="fig-box" x="10" y="124" width="150" height="44" rx="4"/>
  <text class="fig-text" x="85" y="142" text-anchor="middle">New mail</text>
  <text class="fig-note" x="85" y="157" text-anchor="middle">readers report spam</text>
  <path class="fig-line" d="M85 124 V58" marker-end="url(#retrain-loop-arrow)"/>
  <text class="fig-note" x="180" y="87" text-anchor="middle">can be</text>
  <text class="fig-note" x="180" y="101" text-anchor="middle">automated</text>
</svg>
```

```html figure=twos
<svg viewBox="0 0 360 112" role="img" aria-label="Five hand-drawn shapes in a row, all meant as the digit 2: a plain one, one with a loop at the base, one made of three straight strokes, one with a long tail, and a narrow slanted one that could be read as a 7.">
  <g stroke-linecap="round" stroke-linejoin="round">
    <path class="fig-line" d="M22 36 C24 16 58 16 54 40 C51 58 28 66 22 82 H60"/>
    <path class="fig-line" d="M92 34 C98 14 128 20 122 42 C116 60 94 66 92 76 C91 86 104 86 106 77 C110 70 122 78 132 82"/>
    <path class="fig-line" d="M162 24 H198 L164 82 H200"/>
    <path class="fig-line" d="M236 32 C236 14 266 14 264 36 C262 56 232 62 234 82 C244 70 258 74 272 86"/>
    <path class="fig-line fig-focus" d="M310 30 C316 18 332 22 328 38 L304 82 L324 79"/>
  </g>
  <text class="fig-note" x="318" y="104" text-anchor="middle">2, or 7?</text>
</svg>
```

```html figure=confounder
<svg viewBox="0 0 360 184" role="img" aria-label="Three boxes. Wealth of the country, at the top, has an arrow to chocolate eaten per person, marked can afford it, and an arrow to Nobel prizes per person, marked funds research. There is no arrow between chocolate and Nobel prizes.">
  <defs>
    <marker id="confounder-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box fig-focus" x="110" y="10" width="140" height="44" rx="4"/>
  <text class="fig-text" x="180" y="29" text-anchor="middle">Wealth</text>
  <text class="fig-note" x="180" y="44" text-anchor="middle">of the country</text>
  <path class="fig-line" d="M150 54 L96 110" marker-end="url(#confounder-arrow)"/>
  <text class="fig-note" x="112" y="86" text-anchor="end">can afford it</text>
  <path class="fig-line" d="M210 54 L264 110" marker-end="url(#confounder-arrow)"/>
  <text class="fig-note" x="248" y="86">funds research</text>
  <rect class="fig-box" x="10" y="112" width="140" height="44" rx="4"/>
  <text class="fig-text" x="80" y="130" text-anchor="middle">Chocolate eaten</text>
  <text class="fig-note" x="80" y="145" text-anchor="middle">per person</text>
  <rect class="fig-box" x="210" y="112" width="140" height="44" rx="4"/>
  <text class="fig-text" x="280" y="130" text-anchor="middle">Nobel prizes</text>
  <text class="fig-note" x="280" y="145" text-anchor="middle">per person</text>
  <text class="fig-note" x="180" y="176" text-anchor="middle">no arrow between them: neither causes the other</text>
</svg>
```
