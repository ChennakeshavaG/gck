# Overflow at 320 wide (measured 2026-12-06 19:50)

Measured in the dev server, each post in an iframe 320 wide, after all fixes except week 3
post 02 (being fixed). "page +N" means the whole page scrolls sideways by N px. Each other
line is an element whose content is wider than its box by N px: a display formula (SPAN,
`.katex-display`) or a table. Code blocks (PRE) scroll by design and are left out. The
approved sample post 04 has no faults.

How it was measured, in the page's own console:

```js
// for each element: content wider than its box?
document.querySelectorAll('.katex-display, table').forEach(e => {
  const over = e.scrollWidth - e.clientWidth;
  if (over > 2) console.log(e.tagName, '+' + over, e.textContent.slice(0, 30));
});
// whole page: document.documentElement.scrollWidth - 320 > 0 means a sideways scroll
```

## Faults

- week-01/01: TABLE +45 (Number / Written as m...), TABLE +24 (Symbols)
- week-01/02: formula +27 (w1x1 + w2x2 + ... + b = 0), TABLE +23 (Symbols)
- week-01/03: formula +9 (adding: if x, y in A ...), formula +26 (P(a,b) -> OP = ...)
- week-01/05: formula +21 (cij = ...), formula +230 (matrix sum and 3 times a matrix), formula +6 (ai1x1 + ... = bi), formula +52 (A, B, AB), formula +62 ((AB)(B^-1 A^-1) = ...), TABLE +42 (Symbols)
- week-01/06: formula +30 (matrix ~ matrix), formula +45 (x2 = 0, x5 = 0 gives ...), TABLE +82 (Symbols)
- week-01/07: TABLE +11 (Symbols)
- week-01/08: TABLE +6 (Symbols)
- week-01/09: TABLE +5 (Symbols)
- week-01/10: page +34; TABLE +52 (Ranks table), formula +154 (x in R5 : x = ...), formula +24 (A(p+h) = ...), formula +22 (x = ... + lambda1 ... + mu ...)
- week-01/11: page +27; formula +32 (I2 = ..., I3 = ...), formula +28 ([5 ...][1.1 ...] = ...), formula +39 (A = [a b; c d], B = ...), formula +66 (A and its inverse), TABLE +137 (Symbols)
- week-02/01: formula +100 (associativity), formula +65 (identity), formula +54 (inverse), TABLE +9 (Symbols)
- week-02/02: TABLE +75 (Rule / In symbols), TABLE +8 (Count of 5 + 3), formula +17 (a + b = ...), formula +44 ([2;3] + [1;1] ...), TABLE +103 (Rule / Why it holds in Rn), formula +68 ([lambda(x+y)]i ...), formula +78 (A + O = ..., A + I = ...), formula +33 (CD, DC, C + D)
- week-02/03: formula +12 (u + v = ...), formula +70 (U = {(x,y) | ...}), formula +64 (A(u+v) = ...), formula +41 (A(p+q) = ...), TABLE +27 (Symbols)
- week-02/04: page +49; TABLE +33 (feature 1 / feature 2 / feature 3), formula +17 (lambda1 + 2 lambda2 = 0 ...), formula +3, formula +113 (x1 = ..., x2 = ..., x3 = ...), TABLE +37 (Symbols)
- week-03/01: TABLE +21 (Symbols)
- week-03/04: TABLE +64 (Symbols)
- week-03/05: page +1; formula +61 (Q = ..., QQ^T = ...), TABLE +28 (Symbols)
- week-03/06: formula +4 (A = ..., A^T = ...)
- week-03/07: formulas +15, +54, +34, +50, +102, +36, +60, +70 (the E matrices, A and U, L^-1, L, LU, M[A^T A | A^T], M U R, RR^T)
- week-04/02: formulas +101, +16, +101, +45; TABLE +92 (Operation / Written / Determinant), TABLE +86 (Symbols)
- week-04/03: formulas +62 (trace), +103 (A, u, v), +40 (Au), +10, +106 (A, A - lambda I), +52 (|A - lambda I|), +13 (E lambda); TABLE +37 (Symbols)
- week-04/04: TABLE +51 (Matrix / lambda / Algebraic / Geometric), TABLE +63 (Symbols)
- week-04/05: TABLE +128 (Matrix / Symmetric / x^T A x / Eigen...), formula +16, TABLE +46 (Pair / Dot product), formula +17 (A[1;1;-4] = ...), TABLE +47 (Symbols)
- week-03/02: to be measured after its fix.

No faults: week-01/04, week-02/05, week-03/03, week-04/01, and the four week pages.

## Update 2026-12-06 20:05: whole-page sideways scroll (the real rule break)

Approved Machine Learning posts also have formulas and tables that scroll inside their own
box, so the lists above are a polish item. What breaks the rule is the whole page
scrolling. Fixed by hand: week-01/10, week-01/11, week-02/04, week-03/05 (long inline
formulas split). Still open, all long inline formulas inside opened Answers asides:

- week-01/02 (+49): y-hat = w1x1 + ... + b, and its rearranged form
- week-01/07 (+20): x1 = 3 - x2 - x3 = ...
- week-01/08 (+98): (42, 8, 0, 0) + lambda1 (8, 2, -1, 0) + mu (...)
- week-02/03 (+21): (a, 3a) + (c, 3c) = (a + c, 3(a + c))
- week-03/06 (+269): 3.6(0.6, 0.8) + 0.2(-0.8, 0.6) = ...
- week-04/01 (+188): 1(1*1 - 4*2) - 2(3*1 - 4*0) + 0 = -7 - 6 = -13
- week-04/02 (+78): 2(35 - 3) - 1(28 + 6) + 0 = 64 - 34 = 30
- week-04/03 (+22): lambda^2 - 7 lambda + 10 = (lambda - 5)(lambda - 2) = 0
