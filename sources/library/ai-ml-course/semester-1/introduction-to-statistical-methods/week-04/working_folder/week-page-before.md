---
title: "Week 4"
description: "Bayes' theorem, which finds the chance of each cause once its effect is seen: its proof, three word problems, the names prior, likelihood, posterior and evidence, a table of past days, and conditional independence, the assumption behind the Naive Bayes classifier."
---

These notes assume you have read [week 3](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/): conditional probability, the multiplication rule and the law of total probability. Read the pages in order. The week holds lecture 4, taught on 21 November. Pages 1 to 4 are about Bayes' theorem, and page 5 prepares the Naive Bayes classifier of week 5.

By the end of the week you should be able to:

- state Bayes' theorem with its conditions, say what each condition is for, and prove it from the definition of conditional probability, the multiplication rule and the law of total probability
- say how its conditions differ from those of the law of total probability: the events must cover the observed event, and need not fill the sample space
- tell $P(A \mid E_i)$ from $P(E_i \mid A)$, and read a tree diagram backwards, where the answer is one leaf's share of all the leaves that end in the observed event
- solve a word problem with the theorem: name the events, write each given number in notation, check the conditions, and check the answer with counts of imagined cases
- explain why a cause that is rare to begin with can stay unlikely even when the evidence points at it, as with measles and a rash, or spam when spam is rare
- name the prior, the likelihood, the posterior and the evidence, and say why the posteriors add to 1 while the likelihoods need not
- count every piece of the theorem from a table of past data, show that the answer equals the share read off one row, and say when the theorem is still needed
- choose the more probable class by comparing the numerators, without working out the denominator
- define conditional independence, and give an example of two things that are dependent but conditionally independent given a third, and an example the other way round
- derive $P(X_1, X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y)$ from that assumption, extend it to $n$ features with the product sign, and say why it leaves far fewer numbers to estimate

One page has a demo:

- [Prior, likelihood, posterior and evidence: Bayes' theorem for a hypothesis](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/): set how common spam is and how often the word "offer" appears in spam and in other email, and watch the share of spam among the emails that contain the word.

**Next:** week 5 builds the Naive Bayes classifier, then covers Laplace smoothing for a count of zero, Naive Bayes on text, and random variables.

## To check

Every page of this week is a draft until it is approved. The voice was approved on week 1's [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

The lecturer shared no slides, so the slides were read off the recording, with the red ink written on them typed out.

Where the pages differ from what was said in class, on purpose:

- [Bayes' theorem: turning a conditional probability round](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/): the sum in the denominator runs over $j$, so that its letter does not clash with the one event $E_i$ on top; the slide uses $i$ for both. The proof starts from $A$ intersected with the union of the $E_i$, which was said as a union, and its second step uses that intersection distributes over union, which was said the other way round. The slide's condition with stray brackets is written $P(E_i) > 0$.
- [Bayes' theorem worked: managers, a rash and a spam filter](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/): part (i) of the managers problem uses the law of total probability, which the slide calls the addition theorem. Part (ii) was first read in class as $P(A \mid E_1)$, a given number; the question is $P(E_1 \mid A)$. The chance of a bonus is $\frac{23}{45}$ ("23 by 4" was said first), a rash with flu has chance 0.08 (not 0.8), and spam and not spam are 0.5 each. Z's chance given a bonus, set up in class and not finished, is worked out: $\frac{12}{23}$. The answers 0.431 and $\frac{5}{104}$ are the slides'; neither was worked aloud, and both are recomputed.
- [Prior, likelihood, posterior and evidence: Bayes' theorem for a hypothesis](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/): $P(H \mid E)$ is the posterior; the first answer in class called it the likelihood, which is $P(E \mid H)$. The "offer" example was introduced as the spam problem of week 3, but that one had two independent features and was about independent events; the page says the two share only the word. The posteriors add to 1 when the hypotheses are mutually exclusive and cover the evidence; the slide asks for exhaustive, which is enough but more than needed.
- [Bayes' theorem from a table of counts: will the player play?](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/): the answer can be read straight off the sunny row, and there is no catch; class said at first that it could not be read from the table. In the formula used, the events summed over are yes and no and the observed event is sunny; class named the three weathers $E_1$, $E_2$, $E_3$. $P(Y \cap S) = \frac{3}{14}$ is read from the table without Bayes' theorem, where class said it could not be. Given yes, 3 of the 9 days are sunny; 5 was said. "Prior" means only $P(Y)$ and $P(N)$; the slide uses it for all the past data.
- [Conditional independence, and the product rule for features given the class](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/): Naive Bayes is a classifier; the slide says it solves classification and regression problems. What is assumed is that the features are conditionally independent given the class; class said the features are independent, and that $X_2$ and $Y$ are independent. The house price example shows conditional independence given the area, which holds; the kind Naive Bayes needs, given the price, fails, as the objection in class said, and the page gives both readings. The flu and blood test example holds only if the test settles the question.

Added beyond the class, to confirm you want them:

- 100 sign-ins, flagged or not, as the running example for the statement, the proof and the tree (page 01)
- why covering $A$ is enough: one more event for everything outside the $E_i$ makes a partition and adds nothing to the sum (page 01)
- an alert on call, where the known number is the reverse of the one wanted (page 01)
- counts of imagined cases for all three problems: 90 appointments, 1,000 children and 1,000 emails (page 02)
- Y's chance given a bonus and the check that the three add to 1, and the same spam filter when spam is 1 percent of email (page 02)
- the answer to the "offer" example, $\frac{24}{31}$, which the slide does not give, the odds before and after, and a weighted load balancer as a picture of the normalising constant (page 03)
- a table of the letters each form of the theorem uses (page 03)
- the proof that both routes on a table give the same answer, the `GROUP BY` comparison, and when Bayes' theorem is needed, with the grid of 36 combinations from week 5's fuller record (page 04)
- made-up storm counts at three settings, two coins that are independent but not conditionally independent, the derivation for $n$ features, price put into bands, the redundant feature, and a table of three kinds of independence (page 05)

Things a writer or checker was unsure of:

- The grid of 36 combinations in page 04 uses week 5's slide 19, whose row 13 is partly hidden. The page takes that row as overcast, the only value that makes the counts by weather agree with this week's table; it is also the row of the well known data set. The grid's claims depend on that reading, and week 5's pages must use the same row.
- Page 05's storm counts give thunder on 15 of the 20 lightning days. Lightning always makes thunder, though it is not always heard; "thunder heard" in the tables would settle it.
- Page 03 uses "feature vector" for one row of data, while the linked Mathematical Foundations post uses it for a column. Page 03 says so. Say if the other post should change instead.
- Where this week points back to week 3 (the channel tree, the three coin events, the loan table), the first checks went by week 3's topic map, as its pages were not yet written. Every such point has since been checked against week 3's finished pages, and they agree.
- Pages 02 and 05 run a little long: about 2,900 and 2,600 words with captions and answers, against the 2,000 to 2,500 aimed for.
- One question was announced at 0:21:18 and never asked, and is in no page.

The demo needs to be tried with a finger on a phone. Each slider takes touches in a band 38 pixels tall at 335 wide, under the 44 pixels aimed for.

## Course notes

- The plan for the session: Bayes' theorem with its proof and an introduction to Naive Bayes, from the textbooks T1 and T2. The homework is problems on Bayes' theorem from the same books.
- About five minutes went on closing and reopening PowerPoint, and later the screen share dropped for about a minute. Nothing was taught in either gap.
- The Naive Bayes classifier was shown at the end and left for the next class, where it will take 20 to 30 minutes before the next topic.
- To read before the next class: the Naive Bayes slide, and how conditional independence lowers the cost of estimation.
- Practice problems are at the end of the deck, which has about 73 slides; about 51 are taught.
- Doubts go to the lecturer by email. A one-to-one meeting with the lecturer or the section's learning facilitator can be fixed by email, and short doubts can be asked in class. The syllabus has to be covered in 16 lectures.
- The institute's support email is another channel, not used much in practice. The e-learning portal has a discussion forum, which the lecturer will check is turned on; for now email is better.
- Assignments will be posted very soon. Quiz and assignment dates are still to be fixed.
- Anyone who missed steps of a derivation can ask the learning facilitator, send an email, or come early to the next class. [Bayes' theorem: turning a conditional probability round](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) gives every step of the proof.
- The lecture slides are shared on the e-learning portal.
- Still to come: the hypothesis view and its terms in more detail, the Naive Bayes classifier in the next class, and how conditional independence cuts the cost, again in the next class if it was not understood. Whether there is a case where the table cannot simply be read was promised for the next class; week 5 did not take it up, and [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/) answers it.
