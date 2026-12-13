# Brief: folding the owner's chat into a week 3 post

The seven posts of week 3 are written, checked and corrected. After that, the owner shared
a conversation they had while studying this lecture: `../../chat.md` (that is,
`/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/chat.md`).
You are revising ONE finished post so that it teaches the points of that chat that belong
to it. You did not write the post.

## What the chat is

The owner asked for pictures of conditional probability on Venn diagrams, then for more
cases, then for the theory, and asked follow-up questions wherever something did not make
sense. So the chat shows three things, and each matters:

1. **What the owner asked for.** Highlighted regions for many different cases; a table of
   regions; every case solved from base probabilities so the maths can be followed.
2. **Where the owner got stuck.** Each follow-up question marks a point the lecture left
   unclear to this reader. A post that covers that point must answer that question
   plainly, where it arises.
3. **Which explanations worked.** The owner moved on after them. Where the post explains
   the same idea another way, compare the two and keep whichever is clearer, or add the
   chat's way beside the post's.

The chat's maths is unchecked. Recompute every number and re-derive every identity before
it goes in a post. The chat is never mentioned in a post, and neither is the fact that
anyone asked anything: a question is woven in as the natural next thought.

The chat's data, for the three-event material: 100 students; A plays cricket, B football,
C tennis; regions: no sport 20, only A 18, only B 14, only C 12, A and B only 10, A and C
only 9, B and C only 7, all three 10. So P(A) = 0.47, P(B) = 0.41, P(C) = 0.38,
P(A and B) = 0.20, P(A and C) = 0.19, P(B and C) = 0.17, P(all three) = 0.10. Check these
yourself before using them.

## Read first

1. All of `chat.md`.
2. `writer.md` in this folder: the rules every post of the week keeps (it names the
   plain-writing guide, the visuals skill and the site's CLAUDE.md files; read them).
3. Your post, all of it, with its `## Figures` code, and its check report
   `../checks/0N-check.md` (so you do not undo a correction).
4. The other six posts' headings, so you do not repeat what another post teaches; link
   instead. Other agents are revising posts 01, 02, 04, 06 and 07 at the same time, each
   with its own assignment, listed here so the pieces do not overlap:
   - **01**: conditioning as the same probability in a smaller universe; P(A | B) and
     P(B | A) share a numerator and differ in the denominator (an extreme example makes it
     plain); why a conditional probability can never exceed 1 (the top is a part of the
     bottom); every rule of probability holds inside a condition.
   - **02**: the chain rule read as "first land in B, then land in A, given you are
     already inside B", and one check of the three-event rule on the 100 students.
   - **04**: three events. Conditions that are an intersection, a union or a complement
     (A given B and C, A given B or C, A given neither B nor C, not A given not B); the
     four steps (definition, top, bottom, divide); why distribution comes before
     inclusion and exclusion, and why the union does not "turn into" an intersection; why
     a long expression with many terms still cannot exceed 1 (it collapses to a few
     regions); and a demo of the kind the owner built: pick a case, see its regions.
   - **06**: what "mutually exclusive" and "exhaustive" each buy in the proof (one lets
     you cut the event into pieces that miss nothing, the other lets you add them with no
     correction term); what goes wrong without each (sum too large, sum too small); which
     sets of events are a partition and which are not; a check on the 100 students with
     the partition B, not B.
   - **07**: the channel as areas of a unit square and as counts in 1,000 messages; why
     0.95 and 0.864 answer different questions, and why the second is lower.

## How to revise

- Change the post where the chat shows it needs it, and nowhere else. Keep its voice, its
  figures' conventions, its headings unless a new section is needed, and everything the
  check corrected.
- Picture first: a point that the chat made with a diagram gets a figure or a step panel
  here, built with the visuals skill's method, coordinates from a script in your scratch
  folder.
- Length: the post should stay near 2,500 words of prose. Make room by cutting words that
  narrate what a figure already shows, never by cutting content. Post 04 alone may grow
  to about 3,000, because it gains a section.
- No em dashes or en dashes (the chat has some: write "inclusion and exclusion" or
  "inclusion-exclusion" with a plain hyphen). Tokens only in figures and demos. No mention
  of the lecture, class, slides, exam, chat or any person.
- Edit only your one post. Do not run git.

## Check, then report

Run the checks under "Check, repair, stop" in `writer.md` (figure-check, plain-writing
check, the browser check at 375 and 320 in light and dark in your own tab, and `npm test`;
other agents run it too, so on an ENOENT failure in `.astro` run it again).

Report in under 200 words: what you changed, heading by heading; each question of the
chat your post now answers, and where; what you took from the chat and what you left out
and why; the new word count; the state of the checks.
