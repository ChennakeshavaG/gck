# Design rules

One stylesheet, `global.css`, holds every style. `fonts.css` declares the font files.
The look was chosen by the owner over many rounds; treat it as settled.

## Tokens

Every colour, typeface and size is a token at the top of `global.css`. The live list is
at `/atelier/03-colours/`.

- Never write a colour, a font name or a font size directly in a rule. Use a token.
- A link is always in `--accent`, and a heading never is. Inside a sentence it is also
  underlined; a title in a list is not. The header and footer links stay grey. Decided by
  the owner on 2026-12-05, after a reader could not tell list links from headings on a phone.
- Do not add or change a token without the owner's yes.
- A dark value is written twice, under the media query and under `[data-theme='dark']`.
  Change both together. The exception is the AI use band: `--ai-use-bg` and `--ai-use-fg`
  are written once, because the owner wants it bright in both themes (2026-12-23).

## Type

- Text: Atkinson Hyperlegible Next. Headings: Recursive Head. Labels and code: Recursive Mono.
- Maths: KaTeX's own fonts and stylesheet, loaded in `Base.astro`. They are the one place
  where shapes and font names come from outside `global.css`. The site's own rules for
  maths (the tint, the box, `--math-size`) are in the Maths section of `global.css`.
- The two Recursive files are cut down by `design/build-fonts.py` to the looks in use.
  Rerun it only if `--head-settings` or `--mono-settings` change.
- A new weight or style needs a font file that has it. Check `fonts.css` first; a browser
  will fake a missing bold or italic, and it looks wrong.

## Adding a style

1. Look for an existing class: `.label` (small capitals), `.group-label` (a heading above a
   group), `.word` (an action as a word), `.card`, `.post-list`, `.lecture-list`, `.index-list`.
2. A style used by one figure belongs in that figure's own code, not here.
3. Put the rule in the matching section of the file and say in a comment what it is for.
4. Check it at 375 and 320 wide, and on a laptop, in light and dark.

## Must stay true

- No page scrolls sideways at 320 wide. Wide code, tables and figures scroll inside themselves.
- Anything with `hidden` stays hidden: a `display` rule needs a matching `[hidden]` rule.
- Every control shows a focus ring. A ring inside a frame with clipped corners is drawn inward.
- Text on its background meets 4.5 to 1. Known exception, accepted by the owner: marked
  words in dark mode are 4.03 to 1.
- A form control is at least 16px, or phones zoom the page when it is tapped.
- Motion is switched off under `prefers-reduced-motion`.
