---
title: "[Draft] Rules, or learning from examples"
date: 2026-10-24
description: "One spam filter built twice, by hand and from labelled mail, and how to tell which problems are worth learning."
---

The [first post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) gave the idea in one line: in ordinary programming a person writes the program, and in machine learning the program is worked out from data. That is easy to nod along to and hard to feel. This post makes it concrete by solving one problem twice.

The problem is a spam filter. First it is written the way any of us would write it at work: as rules. Then the same filter is learned from mail that people have already marked as spam or not spam. Put side by side, the two ways of working turn out to differ in exactly one step. Everything else in this post follows from that one step: why the learned version keeps up with spammers, what it costs, when it is the right tool, and when it is a waste of effort.

## A spam filter written by hand

Start as you would with any feature request. Read a few hundred spam mails and look for what gives them away. Some things stand out quickly: "4U", "credit card", "free", "amazing", "lucky draw". So you write a rule for each, test the filter on some mail, and ship it when it catches enough.

The work goes in a cycle:

1. Study the problem: read spam, notice what it has in common.
2. Write rules for what you noticed.
3. Evaluate: run the rules on mail and see how much is caught, and how much good mail is wrongly thrown out.
4. If that is good enough, launch.
5. If not, look at the mistakes, and go back to step 1 with what you learned.

The first version looks harmless:

```java
boolean isSpam(Mail m) {
  String t = m.text().toLowerCase();
  if (t.contains("free")) return true;
  if (t.contains("lucky draw")) return true;
  if (t.contains("credit card")) return true;
  return false;
}
```

Then real mail arrives. A colleague writes "are you free at four?" and it goes to spam. Spammers notice that "free" is blocked and write "fr3e" and "f r e e". Your bank sends a real statement about your credit card. Each case is fixed with one more line:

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

Nothing here is difficult. The trouble is of a kind every engineer knows: a long list of special cases, where each new line can break an old one, where the order matters, and where the person who wrote line 212 has left the team. Worse, the work never ends. The rules describe last month's spam. The spammer reads the same rules you do, in effect, by seeing what gets through, and changes one character.

> **An analogy from home ground.** Hand-written spam rules are a firewall deny list, or a set of access control rules. They are exact, you can audit them, and you can say which rule fired for any decision. They are also always one step behind, because a rule can only be written after the attack it describes has been seen. Where the analogy stops: an access rule guards something you defined yourself (this role may read this resource), so it can be complete. Spam is defined by other people, who keep changing it.

## The same filter, learned

Now solve it the other way. The first step is the same: study the problem. The second step changes. You do not write the rules. You collect mail that has already been marked, each one as spam or as normal mail (the field's word for mail that is not spam is "ham"), and hand that pile to a learning algorithm. The mark on each mail is called its label, and mail that carries one is labelled data; [post 4](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/) is about learning from labels.

The algorithm goes through the pile looking for whatever separates the two kinds. In the simplest form it finds words and phrases that turn up unusually often in spam compared with ham. The result of that search is the model: the thing that will judge new mail. Running the search is called training.

After that the cycle is the one you already know. Evaluate the trained model on mail. If it is good enough, launch. If not, look at the mistakes and go round again, which now means fixing the data or the training, not editing rules.

```figure
two-ways
The same cycle twice. Only the second box differs: on the left a person writes the rules, on the right an algorithm is trained on labelled mail.
```

It helps to see what "finding patterns" means with numbers small enough to check by hand. Take a made-up pile of 200 labelled mails, 100 spam and 100 ham, and count how many of each kind contain a given word:

| Word | In spam (of 100) | In ham (of 100) |
| --- | --- | --- |
| free | 60 | 5 |
| amazing | 30 | 2 |
| meeting | 2 | 40 |
| the | 95 | 96 |

Read the first row. 65 mails contain "free", and 60 of them are spam. So, going by this pile alone, a mail that contains "free" is spam about 92 times in 100:

$$
\frac{60}{60 + 5} \approx 0.92
$$

"Meeting" points the other way: 2 of 42, about 5 in 100. "The" is in nearly everything, so it tells you nothing: 95 of 191, which is a coin toss. Nobody typed "free is suspicious" or "ignore the word the". Those facts were counted out of the pile. (The division is this simple only because the pile is half spam and half ham. With nine genuine mails for every spam, the same word counts would give a much lower figure, which is one reason a real algorithm is more careful than one division per word.) A real algorithm does more than this, but the idea is the same: the evidence for each rule is measured, not guessed.

That is why the learned program is much shorter than the hand-written one, easier to maintain, and usually more accurate. The length has not vanished; it has moved. The four hundred special cases now live in the data and in the numbers the training produced, not in code that someone must read and edit.

## The loop that can run by itself

The real gain shows when spam changes. With rules, a person has to notice "fr3e", write a line for it, test and deploy. With a learned filter, the fix is more data. When readers start pressing "mark as spam" on mails that say "fr3e", those mails join the pile with their label. Train again on the larger pile, and "fr3e" becomes a counted pattern like any other.

Look at what that cycle needs: new labelled mail, a training run, an evaluation, a launch. None of those steps needs a person to understand the new trick. So the whole cycle can be scheduled, like a nightly build.

```figure
retrain-loop
New mail, marked by its readers, joins the labelled pile. The filter is trained again, checked, and put back to work.
```

Two cautions keep this honest. "By itself" means nobody rewrites the filter; it does not mean nobody is responsible for it. Someone still designs the loop, chooses what counts as good enough in the evaluate step, and watches that the labels coming in are sound. And the loop is only as good as those labels. If readers mark newsletters they are tired of as spam, the filter will learn that too.

## Does machine learning use no rules at all?

It is tempting to sum up the two flowcharts as "the old way has rules, the new way has none". That is not right, and the reason is worth having.

A learned system is full of rules. Before training, the mail is prepared with ordinary hand-written code: lower-case the text, split it into words, strip the HTML. And the model that comes out of training can itself be a set of rules. A decision tree, the kind of model built in [the lab post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/08-lab-a-first-decision-tree/), is exactly a nested if / else that nobody typed.

So the real difference is ==where the intelligence sits==. In the hand-written filter, the knowledge of what spam looks like is in the rules, and it got there because a person worked it out and typed it. In the learned filter, that knowledge is a mapping from input (a mail) to output (spam or not) that the algorithm worked out from examples. The person supplied the examples and the method. The mapping is the machine's.

| | Rules, by hand | Learned from examples |
| --- | --- | --- |
| Who works out the logic | A person, by reading spam | An algorithm, by counting over labelled mail |
| Where the knowledge lives | In code | In data, and in the numbers training produces |
| When spam changes | Someone writes and tests new rules | New labelled mail arrives; train again |
| What you can explain afterwards | Exactly which rule fired | Often only "it resembles mail that was marked spam" |
| What it needs to start | Someone who understands spam | A large pile of correctly labelled mail |
| How it fails | Misses anything nobody thought of | Misses anything the pile did not contain |

The fourth row is the price. Here the deny list analogy from earlier completes itself: a learned filter is closer to anomaly-based detection, which flags traffic because it does not look like what is normally seen. Such a system catches things no rule was written for, and in exchange, for many kinds of model, there is no rule to point at when you ask why. (A decision tree is the exception: its learned rules can be read.)

## One keyword is not enough

A sharp objection to all this: a mail offering "90% off" may be spam, or it may be a real sale at a shop you buy from. The words are the same. Mail providers do tell the two apart most of the time. How, if all they have is data?

Because the words are only one of the things measured. Each measurable property of a sample (a row, one mail) is a feature (a column of the table, as [post 1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) put it), and a real filter has many of them besides keywords: the address the mail claims to come from, the server that actually sent it, where that server sits on the network, and more of the same kind. The genuine offer and the fake one share a phrase and differ in nearly everything else. A model trained on all the columns can weigh them together, which is just what the growing if / else chain was trying, and failing, to do by hand.

Some mail still sits on the fence. Security systems that watch network traffic for attacks have a standard answer for that case: when it is not clear whether something is normal or hostile, it is neither delivered nor destroyed. It is held aside in quarantine, or opened in a sandbox (an isolated environment where it can do no harm), and watched until its behaviour settles the matter.

That raises the question of who settles it. For the hard cases, a person does: a domain expert, meaning someone who knows the field the data comes from. This holds more widely than spam. Even where a system has been handed over to learned models, an expert is normally kept as the first quality check. Their verdicts are also labels, so each hard case they settle becomes one more example for the next training run.

## When to use it, and when not to

Learning is not an upgrade to be applied everywhere. It earns its place in three situations.

**Human expertise does not exist.** The standard example is steering a rover across Mars. This one deserves care, because it sounds like a contradiction: if no human has the expertise, where does the machine get its experience from? The answer is that two different things are being mixed up. Expertise is knowing the rules well enough to write them down. Experience, in the sense of [post 1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), is just data. Nobody can write, in advance, the rules for crossing ground that nobody has ever seen: what each kind of rock, slope and sand will look like and what to do about it. So a rover that steers itself has to work that out from what its own cameras show it, and the pictures it takes are its experience. People are not out of the story. They design the system, choose how it learns, and can let it practise beforehand in simulated terrain, which is one of the places [reinforcement learning (learning by trial and reward)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-reinforcement-learning/) is used. What they cannot do is supply the rules.

**The expertise exists and cannot be explained.** You recognise a friend's face in a crowd at once, and you could not write down how. The same goes for biometrics, where a system must match a fingerprint or a face to a person. The skill is real; it just is not available as rules, even to the person who has it. Examples are the only way to pass it on.

**The model must be customized.** Sometimes one answer for everybody is wrong, and the right answer differs from person to person. Personalized medicine is the usual example: the treatment that suits a patient depends on that patient's own history and body. No team can sit and write a separate rule set for each of a million people. A learning method can be run once per person, or once per group, on their own data, and produce a model fitted to each. Your spam folder is a small case of the same thing: a newsletter that is junk to me may be something you signed up for.

Three more conditions push the same way. The relationships that matter may be hidden in the data, visible only when many columns are looked at together. The data may be too large for anyone to read, let alone encode by hand, as in medical diagnosis. And new knowledge may keep arriving, as it does with spam, so that anything written once is soon out of date.

**And when not to.** Calculating payroll needs no learning. The rules are known, written down, and exact: so many days, such a rate, this tax slab. There is nothing to discover, and a learned model would only be a slower, vaguer copy of a formula, one that is sometimes wrong. The test is simple: ==if you can write the rules and they stay written, write them==.

## What makes a 2?

One kind of task shows the limit of rules more sharply than spam does: a task that cannot be defined at all, except by pointing at examples.

Try to write `isTwo(image)` for handwritten digits. A first attempt: a curve at the top, a diagonal stroke down to the left, a flat stroke along the bottom. Now look at how people actually write.

```figure
twos
Five shapes, each written by someone as a 2. No single description of strokes covers all of them, and the middle one could pass for a Z.
```

One has a loop at the base. One has no curve anywhere and is made of three straight strokes. One has no flat bottom. Some are closer to a 7 or a Z than to the 2 next to them. Every rule you write either leaves out a real 2 or lets in something else. And people do not even agree with each other: shown one badly written shape, one reader says 2 and another says 6.

Yet you read these without effort, and you cannot say how. That is the second situation from the list above (expertise that cannot be explained), in its purest form. "What distinguishes a 2 from a 7?" has no answer that fits in code. The only definition of a 2 that works is a large collection of shapes that people wrote meaning 2. A task like this is not merely easier to learn than to program. Learning is the only way to state it.

## Can the answer be trusted?

This leads to an uncomfortable question. If nobody can say what makes a 2, and the model says a shape is a 2, do we simply have to accept it?

No, and the reason is the most important habit in the field. Before training, some of the labelled examples are put aside and never shown to the model. This held-back part is the test set. After training, the model is asked about each of them, and its answers are compared with the labels people gave. If it gets 97 of 100 unseen digits right, that number is the measure of how far to trust it on the next digit it has never seen. Trust comes from a score on examples the model has not met, never from the model's own confidence. [Post 7](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/07-from-data-to-a-model/) explains the training set and the test set properly.

Two things follow. First, the answer for a single shape is never certain. The score says how often the model is right, not whether it is right this time. Second, the score depends on what the training examples covered. If the pile contained most of the ways people write a 2, a new 2 will probably resemble some of them and be read correctly. A way of writing 2 that the pile never contained is likely to be misread. A model knows what its examples showed it, and nothing else.

## Why data matters more than the model

Put the last few sections together. In the learned filter, the intelligence is whatever training could extract from the examples. So the examples set the ceiling. Wrong labels, missing cases, or mail from only one kind of user will each be learned faithfully.

This is true at every size. A very large model, trained on expensive hardware, is wasted if the data it is given is poor. It is the reverse of how we rank things in ordinary software, where the code is the product and the data passes through it. Here the data is the source, and training is closer to a compiler. (Only closer: a compiler is exact and repeatable, and its output can be traced back to a line of source. Training is neither.)

It is also why the practical work of the field begins with data and not with models: checking it, cleaning it, repairing errors in it, before any training is run.

## Where it is used

A short list, grouped by what the system is asked to do. The same few tasks sit under a great many products.

- **Say what something is:** objects in a photo or a video frame, a disease from a scan or a set of test results, a fraudulent payment among normal ones, spam among mail.
- **Predict what comes next:** weather and other forecasts, the price of a flight seat that changes with demand.
- **Recommend:** shoppers who bought this also bought that; films like the ones you watched.
- **Understand speech and text:** voice assistants, chatbots for customer support, the feeling (pleased or annoyed) in product reviews.
- **Plan and control:** finding a route, playing a game, driving a car, steering a robot.
- **Guard:** spotting intrusions in network traffic, watching video feeds.

Most items are one of the situations from "When to use it": nobody can write the rules, or the rules differ per person, or they change faster than anyone could type them.

## What to remember

- Rules and learning share the same cycle: study, build, evaluate, launch, fix. They differ in one step. A person writes the rules, or an algorithm is trained on labelled examples.
- A learned filter keeps up with change by taking in new labelled mail and training again. That loop can be scheduled. A person still designs it and answers for it.
- Machine learning is not "no rules". The difference is where the intelligence sits: typed by a person, or learned as a mapping from input to output.
- Real systems judge on many features at once, not one keyword, and keep a domain expert as the first check on hard cases.
- Use learning when no one has the expertise, when the expertise cannot be put into words, when the model must differ from case to case, or when the data is too large or changes too fast. Do not use it where the rules are known and stable, as in payroll.
- Some tasks, like reading a handwritten 2, can only be defined by examples.
- A model is trusted because of its score on examples it never saw, and it can only know what its examples covered. So the data matters more than the model.

## Test yourself

1. The two flowcharts differ in one box. Which one, and what goes into it on the learned side?
2. A team says: "We moved to machine learning, so we have no rules any more." What is wrong with that?
3. For each, rules or learning: computing income tax from a salary; recognising a spoken word; suggesting the next song for one listener.
4. Spammers start writing "fr3e". What has to happen in each kind of filter before it is caught?
5. A model reads a scrawl as a 2. What would make you believe it?

> **Answers.** 1: The second box. "Write rules" becomes "train an algorithm", and labelled mail goes into it. 2: Preparing the data uses hand-written rules, and the learned model may itself be a set of rules, as a decision tree is. What moved is where the knowledge comes from: examples, not a person typing. 3: Rules for tax, since the rules are known and exact. Learning for the spoken word, since people can do it and cannot explain how. Learning for the song, since the model must be customized to one listener. 4: By hand, a person must notice the trick, write a rule, test it and deploy it. Learned, mails with "fr3e" must arrive labelled as spam, and the filter must be trained again. 5: Its score on a test set, meaning labelled digits it was never trained on, together with knowing that the training examples covered many ways of writing a 2.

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
