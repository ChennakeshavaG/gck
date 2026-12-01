---
title: "[Draft] Rules, or learning from examples"
date: 2026-10-24
description: "A spam filter written as hand-made rules, compared with one learned from emails that people have labelled, and how to decide whether a problem needs machine learning."
---

A spam filter can be built in two ways. A person can write it as a set of rules, or a learning algorithm can produce it from mail that people have already marked as spam or not spam. [The first post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/01-what-machine-learning-is/) described the general difference: in ordinary programming a person writes the program, and in machine learning the program is worked out from data. Building the same spam filter both ways makes that difference concrete.

The two ways follow the same cycle of work and differ in only one step: the step where the logic of the filter is produced. That difference explains why a learned filter keeps up with spammers, what learning costs, and how to tell whether a problem needs machine learning at all.

## A spam filter written by hand

To build a spam filter by hand, you start as you would with any feature request. You read a few hundred spam mails and look for what gives them away. Some signs stand out quickly: "4U", "credit card", "free", "amazing", "lucky draw". You write a rule for each sign, test the filter on some mail, and ship it when it catches enough spam.

The work goes in a cycle:

1. Study the problem: read spam and notice what it has in common.
2. Write rules for what you noticed.
3. Evaluate: run the rules on mail and measure how much spam is caught, and how much good mail is wrongly thrown out.
4. If the result is good enough, launch.
5. If not, look at the mistakes and go back to step 1 with what you learned.

The first version of the code is short:

```java
boolean isSpam(Mail m) {
  String t = m.text().toLowerCase();
  if (t.contains("free")) return true;
  if (t.contains("lucky draw")) return true;
  if (t.contains("credit card")) return true;
  return false;
}
```

Real mail soon breaks it. A colleague writes "are you free at four?" and the mail goes to spam. Spammers notice that "free" is blocked and write "fr3e" and "f r e e" instead. Your bank sends a real statement about your credit card, and that goes to spam too. Each case is fixed with one more line:

```java
boolean isSpam(Mail m) {
  String t = m.text().toLowerCase();
  if (isContact(m.sender())) return false;
  if (t.contains("free")
      && !t.contains("are you free")) return true;
  if (t.contains("fr3e")) return true;
  if (t.contains("f r e e")) return true;
  if (t.contains("credit card")
      && !isKnownBank(m.sender())) return true;
  if (t.contains("lucky draw")) return true;
  // ... and four hundred more
  return false;
}
```

None of these lines is difficult to write, but together they become hard to maintain. The filter turns into a long list of special cases. Each new line can break an old one, the order of the lines matters, and the person who wrote line 212 may have left the team.

The work also never ends, because the rules describe last month's spam. Spammers find out which words are blocked by seeing which of their mails get through, and then they change one character.

Hand-written rules do have strengths. Each rule is exact and can be checked, and for any mail you can say which rule caught it. But a rule can only be written after someone has seen the spam it blocks, so the rules are always one step behind the spammers.

## The same filter, learned

A learned filter starts with the same first step: study the problem. The second step is different. Instead of writing rules, you collect mail that has already been marked, each one as spam or as normal mail, and give that pile of mail to a learning algorithm. Mail that is not spam is called **ham**. The mark on each mail is its label, and mail that carries a label is called **labelled data**. There is more on learning from labels in [post 4](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/).

The algorithm searches the pile for whatever separates spam from ham. In the simplest form, it finds the words and phrases that appear much more often in spam than in ham. The result of this search is the model, which judges new mail. Running the search is called training.

After training, the cycle continues as before. You evaluate the trained model on mail. If it is good enough, you launch it. If not, you look at its mistakes and go round again. Going round again now means fixing the data or the training, instead of editing rules.

```figure
two-ways
Both ways follow the same cycle. Only the second box differs: on the left a person writes the rules, and on the right an algorithm is trained on labelled mail.
```

Finding patterns can be shown with numbers small enough to check by hand. Take a made-up pile of 200 labelled mails, 100 spam and 100 ham, and count how many of each kind contain a given word:

| Word | In spam (of 100) | In ham (of 100) |
| --- | --- | --- |
| free | 60 | 5 |
| amazing | 30 | 2 |
| meeting | 2 | 40 |
| the | 95 | 96 |

In the first row, 65 mails contain "free", and 60 of them are spam. So, going by this pile alone, a mail that contains "free" is spam about 92 times in 100:

$$
\frac{60}{60 + 5} \approx 0.92
$$

The word "meeting" points the other way: only 2 of the 42 mails that contain it are spam, about 5 in 100. The word "the" is in nearly every mail, so it tells you nothing: 95 of the 191 mails that contain it are spam, which is about half.

Nobody typed "free is suspicious" or "ignore the word the". These facts were counted from the pile. A real algorithm does more than one division per word, but it works the same way: the evidence for each pattern is measured from the data instead of guessed. One reason it must do more is that this simple division works only because the pile is half spam and half ham. If there were nine genuine mails for every spam, and each word appeared in the same share of each kind, the figure for "free" would be much lower.

Because the patterns are counted from data, the learned program is much shorter than the hand-written one, easier to maintain, and usually more accurate. The four hundred special cases have not disappeared. They are now in the data and in the numbers that training produced, instead of in code that someone must read and edit.

## Keeping up when spam changes

The biggest advantage of a learned filter appears when spam changes. With rules, a person has to notice "fr3e", write a line for it, test it and deploy it. With a learned filter, the fix is more data. When readers press "mark as spam" on mails that say "fr3e", those mails join the pile with their label. When the filter is trained again on the larger pile, "fr3e" becomes a counted pattern like any other.

This cycle has four steps: new labelled mail arrives, the filter is trained, the result is evaluated, and the filter is launched. None of these steps needs a person to understand the new trick, so the whole cycle can be scheduled to run automatically, for example every night.

```figure
retrain-loop
New mail that readers have marked joins the labelled pile. The filter is trained again, evaluated, and put back to work.
```

A loop that runs by itself still has two limits. First, nobody rewrites the filter, but people are still responsible for it. Someone designs the loop, decides what counts as good enough in the evaluate step, and checks that the labels coming in are sound. Second, the loop is only as good as those labels. If readers mark newsletters they are tired of as spam, the filter learns to treat those newsletters as spam too.

## Learned systems still contain rules

The two flowcharts could be summed up as "the hand-written filter has rules, and the learned filter has none". That summary is wrong, because a learned system contains many rules.

Some of them are ordinary hand-written code. Before training, the mail is prepared by code that a person wrote: it lower-cases the text, splits it into words, and strips out the HTML. Others come out of training, because the model itself can be a set of rules. A decision tree, the kind of model built in [the lab post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/08-lab-a-first-decision-tree/), is a nested if / else that nobody typed.

The real difference between the two filters is where the knowledge of what spam looks like comes from. In the hand-written filter, that knowledge is in the rules, and it got there because a person worked it out and typed it in. In the learned filter, the knowledge is a mapping from an input (a mail) to an output (spam or not spam), and the algorithm worked that mapping out from examples. The person supplied the examples and the learning method. The algorithm produced the mapping.

| | Rules, by hand | Learned from examples |
| --- | --- | --- |
| Who works out the logic | A person, by reading spam | An algorithm, by counting over labelled mail |
| Where the knowledge lives | In code | In data, and in the numbers training produces |
| When spam changes | Someone writes and tests new rules | New labelled mail arrives; train again |
| What you can explain afterwards | Exactly which rule fired | Often only "it resembles mail that was marked spam" |
| What it needs to start | Someone who understands spam | A large pile of correctly labelled mail |
| How it fails | Misses anything nobody thought of | Misses anything the pile did not contain |

The fourth row, what you can explain afterwards, is the cost of learning. With hand-written rules you can always say which rule caught a mail. With many kinds of learned model there is no rule to point at when you ask why a mail was marked as spam. A decision tree is an exception, because its learned rules can be read. In exchange, a learned filter can catch spam that nobody wrote a rule for.

## Judging a mail on many features

A mail offering "90% off" may be spam, or it may be a real sale from a shop you buy from. The words are the same, yet mail providers tell the two apart most of the time. They can do this because the words are only one of the things a real filter measures.

Each measurable property of a sample is a feature. Here a sample is one mail, a row of the table, and a feature is a column, as in [post 1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/01-what-machine-learning-is/). A real filter has many features besides keywords: the address the mail claims to come from, the server that actually sent it, where that server sits on the network, and more of the same kind. The real offer and the fake one share a phrase and differ in nearly everything else. A model trained on all the features weighs them together. The growing if / else chain in the hand-written filter was trying to do the same by hand, without success.

Some mail is still hard to judge either way. Security systems that watch network traffic for attacks have a standard way of handling such cases. When they cannot tell whether something is normal or hostile, they hold it aside in quarantine instead of delivering or deleting it, or they open it in a sandbox (an isolated environment where it can do no harm). Then they watch it until its behaviour shows which it is.

A person decides the hard cases: a **domain expert**, meaning someone who knows the field the data comes from. The same is true outside spam filtering. Even where a system has been handed over to learned models, an expert is normally kept as the first quality check. The expert's decisions are also labels, so each hard case they settle becomes one more example for the next training run.

## When to use machine learning, and when not to

Machine learning is the right tool in three situations.

The first is when no human has the expertise. The standard example is steering a rover across Mars. It can seem that if no person has the expertise, the machine has nothing to learn from. That mixes up expertise and experience. Expertise is knowing the rules well enough to write them down. Experience, in the sense of [post 1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/01-what-machine-learning-is/), is data. Nobody can write in advance the rules for crossing ground that nobody has ever seen: what each kind of rock, slope and sand will look like, and what to do about it. So a rover that steers itself has to work that out from what its own cameras show it. The pictures it takes are its experience.

People still have a part in the rover. They design the system, choose how it learns, and can let it practise beforehand in simulated terrain, which is one of the uses of [reinforcement learning (learning by trial and reward)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/06-reinforcement-learning/). They cannot supply the rules.

The second is when the expertise exists but cannot be explained. You recognise a friend's face in a crowd at once, and you could not write down how you do it. Biometrics, where a system must match a fingerprint or a face to a person, is the same. The skill is real, but it cannot be stated as rules, even by the person who has it. Examples are the only way to pass it on.

The third is when the model must be customized, because the right answer differs from person to person. Personalized medicine is the usual example: the treatment that suits a patient depends on that patient's own history and body. No team can write a separate set of rules for each of a million people. A learning method can be run once per person, or once per group, on their own data, and produce a model fitted to each. Your spam folder is a small case of the same thing: a newsletter that is junk to me may be one that you signed up for.

Three more conditions also favour learning. The relationships that matter may be hidden in the data, visible only when many features are looked at together. The data may be too large for anyone to read, let alone encode by hand, as in medical diagnosis. And new knowledge may keep arriving, as it does with spam, so that rules written once are soon out of date.

Machine learning is the wrong tool when the rules are known and stable. Calculating payroll needs no learning. Its rules are written down and exact: so many days, at such a rate, under this tax slab. There is nothing to discover, and a learned model would only be a slower and less exact copy of the formula, one that is sometimes wrong. If you can write the rules down and they do not keep changing, write them by hand.

## Tasks defined only by examples

Some tasks show the limit of rules more clearly than spam does. They cannot be defined at all, except by pointing at examples. Reading handwritten digits is one of them.

Try to write `isTwo(image)` for handwritten digits. A first attempt might describe a curve at the top, a diagonal stroke down to the left, and a flat stroke along the bottom. Real handwriting does not follow that description.

```figure
twos
Five shapes, each written by someone as a 2. No single description of strokes covers all of them, and the middle one could be read as a Z.
```

One has a loop at the base. One has no curve anywhere and is made of three straight strokes. One has no flat bottom. Some look more like a 7 or a Z than like the 2 next to them. Every rule you write either leaves out a real 2 or lets in something that is not a 2. People do not even agree with each other: shown one badly written shape, one reader says 2 and another says 6.

Yet you read these shapes without effort, and you cannot say how. This is the second situation above, expertise that cannot be explained, in its clearest form. Nobody can write in code what distinguishes a 2 from a 7. The only definition of a 2 that works is a large collection of shapes that people wrote meaning 2. So for a task like this, examples are the only way to say what the program should do, and learning is the only way to build it.

## Checking whether a model can be trusted

Nobody can say what makes a 2, so when a model says a shape is a 2, its answer cannot be checked against a rule. It is checked against examples instead, and this check is the most important habit in machine learning.

Before training, some of the labelled examples are put aside and never shown to the model. This held-back part is the **test set**. After training, the model is asked about each example in the test set, and its answers are compared with the labels that people gave. If it gets 97 of 100 unseen digits right, that score is the measure of how far to trust it on the next digit it has never seen. So you do not have to accept a model's answer on faith. Trust in a model comes from its score on examples it has not seen, never from the model's own confidence. [Post 7](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/07-from-data-to-a-model/) explains the training set and the test set in full.

This has two consequences. First, the answer for a single shape is never certain. The score says how often the model is right. It does not say whether a particular answer is right. Second, the score depends on what the training examples covered. If they included most of the ways people write a 2, a new 2 will probably resemble some of them and be read correctly. A way of writing 2 that the training examples never included is likely to be misread. A model knows only what its examples showed it.

## Why the data matters more than the model

In a learned filter, the knowledge of what spam looks like is whatever training could extract from the examples. So the examples set the limit on how good the model can be. Wrong labels, missing cases, or mail from only one kind of user will each be learned as faithfully as everything else.

This is true at every size. A very large model, trained on expensive hardware, is wasted if the data it is given is poor. In ordinary software the code matters most, and the data only passes through it. In machine learning the data matters most, because the model is built from it.

For the same reason, practical work in machine learning starts with the data: checking it, cleaning it and repairing errors in it, before any training is run.

## Where machine learning is used

Machine learning is used in a great many products, but most of them do one of a few tasks:

- Saying what something is: objects in a photo or a video frame, a disease from a scan or a set of test results, a fraudulent payment among normal ones, spam among mail.
- Predicting what comes next: weather and other forecasts, the price of a flight seat that changes with demand.
- Recommending: shoppers who bought this also bought that; films like the ones you watched.
- Understanding speech and text: voice assistants, chatbots for customer support, the feeling (pleased or annoyed) in product reviews.
- Planning and controlling: finding a route, playing a game, driving a car, steering a robot.
- Guarding: spotting intrusions in network traffic, watching video feeds.

Most of these fit one of the situations described under when to use machine learning: nobody can write the rules, the rules differ from person to person, or the rules change faster than anyone could write them.

## What to remember

- Rules and learning follow the same cycle: study the problem, build, evaluate, launch, and fix the mistakes. They differ in one step: either a person writes the rules, or an algorithm is trained on labelled examples.
- A learned filter keeps up with changes in spam by taking in new labelled mail and training again. This loop can run on a schedule, but a person still designs it and is responsible for it.
- A learned system still contains rules. The difference is where the knowledge comes from: a person typed it in, or an algorithm learned it from examples as a mapping from input to output.
- Real filters judge a mail on many features at once, such as the sender and the sending server as well as the words. They keep a domain expert as the first check on hard cases.
- Use learning when no one has the expertise, when the expertise cannot be put into words, when the model must differ from person to person, or when the data is too large or changes too fast. Do not use it where the rules are known and stable, as in payroll.
- Some tasks, such as reading a handwritten 2, can only be defined by examples.
- A model is trusted because of its score on examples it never saw, and it knows only what its examples covered. So the data matters more than the model.

## Test yourself

1. The two flowcharts differ in one box. Which box, and what goes into it on the learned side?
2. A team says: "We moved to machine learning, so we have no rules any more." What is wrong with that?
3. For each task, would you use rules or learning: computing income tax from a salary; recognising a spoken word; suggesting the next song for one listener?
4. Spammers start writing "fr3e". What has to happen in each kind of filter before it is caught?
5. A model reads a badly written shape as a 2. What would make you believe it?

> **Answers.**
>
> 1. The second box. "Write rules" becomes "train an algorithm", and labelled mail goes into it.
> 2. Preparing the data uses hand-written rules, and the learned model may itself be a set of rules, as a decision tree is. What changed is where the knowledge comes from: from examples, instead of from a person typing it in.
> 3. Rules for tax, because the rules are known and exact. Learning for the spoken word, because people can do it and cannot explain how. Learning for the song, because the model must be customized to one listener.
> 4. In the hand-written filter, a person must notice the trick, write a rule, test it and deploy it. In the learned filter, mails with "fr3e" must arrive labelled as spam, and the filter must be trained again.
> 5. Its score on a test set, meaning labelled digits it was never trained on, together with knowing that the training examples covered many ways of writing a 2.

## Figures

```html figure=two-ways
<svg viewBox="0 0 360 248" role="img" aria-label="Two flowcharts side by side. Both go from study the problem, to a second step, to evaluate, to launch, with a path back to the start when the result is not good enough. The second step is write rules on the left and train on labelled mail on the right.">
  <defs>
    <marker id="two-ways-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="92" y="12" text-anchor="middle">BY HAND</text>
  <rect class="fig-box" x="22" y="20" width="140" height="30" rx="4"/>
  <text class="fig-text" x="92" y="39" text-anchor="middle">Study the problem</text>
  <path class="fig-line" d="M92 50 V64" marker-end="url(#two-ways-arrow)"/>
  <rect class="fig-box" x="22" y="66" width="140" height="44" rx="4"/>
  <text class="fig-text" x="92" y="84" text-anchor="middle">Write rules</text>
  <text class="fig-note" x="92" y="99" text-anchor="middle">a person types them</text>
  <path class="fig-line" d="M92 110 V124" marker-end="url(#two-ways-arrow)"/>
  <rect class="fig-box" x="22" y="126" width="140" height="30" rx="4"/>
  <text class="fig-text" x="92" y="145" text-anchor="middle">Evaluate</text>
  <path class="fig-line" d="M92 156 V180" marker-end="url(#two-ways-arrow)"/>
  <text class="fig-note" x="99" y="171" text-anchor="start">good</text>
  <rect class="fig-box" x="22" y="182" width="140" height="30" rx="4"/>
  <text class="fig-text" x="92" y="201" text-anchor="middle">Launch</text>
  <path class="fig-line" d="M22 141 H8 V35 H20" marker-end="url(#two-ways-arrow)"/>
  <text class="fig-note" x="272" y="12" text-anchor="middle">LEARNED</text>
  <rect class="fig-box" x="202" y="20" width="140" height="30" rx="4"/>
  <text class="fig-text" x="272" y="39" text-anchor="middle">Study the problem</text>
  <path class="fig-line" d="M272 50 V64" marker-end="url(#two-ways-arrow)"/>
  <rect class="fig-box fig-focus" x="202" y="66" width="140" height="44" rx="4"/>
  <text class="fig-text" x="272" y="84" text-anchor="middle">Train an algorithm</text>
  <text class="fig-note" x="272" y="99" text-anchor="middle">on labelled mail</text>
  <path class="fig-line" d="M272 110 V124" marker-end="url(#two-ways-arrow)"/>
  <rect class="fig-box" x="202" y="126" width="140" height="30" rx="4"/>
  <text class="fig-text" x="272" y="145" text-anchor="middle">Evaluate</text>
  <path class="fig-line" d="M272 156 V180" marker-end="url(#two-ways-arrow)"/>
  <text class="fig-note" x="279" y="171" text-anchor="start">good</text>
  <rect class="fig-box" x="202" y="182" width="140" height="30" rx="4"/>
  <text class="fig-text" x="272" y="201" text-anchor="middle">Launch</text>
  <path class="fig-line" d="M202 141 H188 V35 H200" marker-end="url(#two-ways-arrow)"/>
  <text class="fig-note" x="180" y="232" text-anchor="middle">side path: not good enough, so analyse</text>
  <text class="fig-note" x="180" y="245" text-anchor="middle">the errors and start again</text>
</svg>
```

```html figure=retrain-loop
<svg viewBox="0 0 360 180" role="img" aria-label="A loop of four steps: labelled mail, train, evaluate and launch, new mail marked by readers, and back to labelled mail. Nobody rewrites the filter.">
  <defs>
    <marker id="retrain-loop-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="10" y="12" width="150" height="44" rx="4"/>
  <text class="fig-text" x="85" y="30" text-anchor="middle">Labelled mail</text>
  <text class="fig-note" x="85" y="45" text-anchor="middle">spam or not spam</text>
  <path class="fig-line" d="M160 34 H198" marker-end="url(#retrain-loop-arrow)"/>
  <rect class="fig-box fig-focus" x="200" y="12" width="150" height="44" rx="4"/>
  <text class="fig-text" x="275" y="30" text-anchor="middle">Train</text>
  <text class="fig-note" x="275" y="45" text-anchor="middle">find the patterns</text>
  <path class="fig-line" d="M275 56 V122" marker-end="url(#retrain-loop-arrow)"/>
  <rect class="fig-box" x="200" y="124" width="150" height="44" rx="4"/>
  <text class="fig-text" x="275" y="142" text-anchor="middle">Evaluate, launch</text>
  <text class="fig-note" x="275" y="157" text-anchor="middle">filter live mail</text>
  <path class="fig-line" d="M200 146 H162" marker-end="url(#retrain-loop-arrow)"/>
  <rect class="fig-box" x="10" y="124" width="150" height="44" rx="4"/>
  <text class="fig-text" x="85" y="142" text-anchor="middle">New mail</text>
  <text class="fig-note" x="85" y="157" text-anchor="middle">readers mark spam</text>
  <path class="fig-line" d="M85 124 V58" marker-end="url(#retrain-loop-arrow)"/>
  <text class="fig-note" x="180" y="87" text-anchor="middle">nobody rewrites</text>
  <text class="fig-note" x="180" y="101" text-anchor="middle">the filter</text>
</svg>
```

```html figure=twos
<svg viewBox="0 0 360 112" role="img" aria-label="Five hand-drawn shapes in a row, all meant as the digit 2: a plain one, one with a loop at the base, one made of three straight strokes like a Z, one with a long tail, and a narrow slanted one.">
  <g stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path class="fig-line" d="M22 36 C24 16 58 16 54 40 C51 58 28 66 22 82 H60"/>
    <path class="fig-line" d="M92 34 C98 14 128 20 122 42 C116 60 94 66 92 76 C91 86 104 86 106 77 C110 70 122 78 132 82"/>
    <path class="fig-line fig-focus" d="M162 24 H198 L164 82 H200"/>
    <path class="fig-line" d="M236 32 C236 14 266 14 264 36 C262 56 232 62 234 82 C244 70 258 74 272 86"/>
    <path class="fig-line" d="M310 30 C316 18 332 22 328 38 L304 82 L324 79"/>
  </g>
  <text class="fig-note" x="181" y="104" text-anchor="middle">2, or Z?</text>
</svg>
```
