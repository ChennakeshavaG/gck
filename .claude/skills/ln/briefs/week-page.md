# Brief: the week page

Write the week's `index.md` in the blog folder (keep its title), after all its posts are on
the site. Read `CLAUDE.md`, `src/content/CLAUDE.md` and Step 5 of the `ln` skill. Model: MFML
`week-05/index.md`: description, opening with the lecture and its date, what the reader can do
by the end, demos if any, Next, To check (where the pages differ from what was said in class on
purpose; added beyond the class; open questions), Course notes. Plain, short sentences.

Sources: the posts in the folder; the week's `topic-map.md` (Course notes, Shared terms, Needs
the owner); each `jobs/*/checked.md` and `notes.md`. List interactive demos that were proposed
and drawn as still figures under open questions. No names of people, no em or en dashes, links
by post title with full addresses. For a page that exists, keep what is still true and change
only what the rewritten posts changed.

Then update `sources/library/ai-ml-course/terms.md`: the week's new terms in its format,
pointing at the posts, and rows that said "named only" or "preview" for what is now taught.

Then run at the same time `npm test` and `python3 -I .claude/skills/ln/scripts/check-anchors.py`,
and fix what is yours. No other files, no git, no dev server, no sub-agents. Report in under
100 words.

Slides or notebook pages that were never supplied are not an open question: no more are
coming for MFML. Say in one line above "Open questions:" what the pages were written from.
