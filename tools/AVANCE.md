# Notas de avance

Construcción casi completa. Falta: arreglar 2 preguntas repetidas (m0.7, i5.2), revisión a ciegas de las respuestas, prueba final en navegador y generar `index.html` con `python3 build.py`.

`index.html` sigue siendo la versión anterior a propósito. Abajo, los reportes de cada parte, con correcciones pendientes para `data.js` y `data2.js`.

---

Wrote src/plus/d.js with PLUS.d0 to PLUS.d6 (MACM 101); `node tools/check.js d` says SIN ERRORES.
Each module has a 590-790 word lesson, 4-5 worked examples, 5 common mistakes, 4-5 ten-point problems with point splits, 9-10 cards and 12 new questions (84 in total).
Proof writing is the thread: d1 has an English model proof, a method table and plan-then-proof examples; every other module has proof-type examples and problems.
Four inline SVGs (arrow diagrams, Hasse diagram, L-tromino tiling, graph with degrees), rendered to PNG and inspected.
Every numeric answer, identity, counterexample and code output was computed in Python (brute force, sympy, pow); point splits add to 10 in every problem.
Base module text in src/data2.js: no mistakes found; all 14 YouTube ids resolve via oembed with matching titles.
Not verified: appearance inside the app (src/app.js did not reference PLUS when I looked, so tables, `<pre>` blocks and SVG sizing depend on its renderer and CSS).
Not done: an independent blind solve of the 84 questions; keys were checked by computation only.
Model proofs inside some solutions are in English (how they are handed in), with the explanation around them in Spanish; say if the contract requires Spanish only.
The full `node tools/check.js` shows one error in another course (i5.2: pregunta repetida), none in d.

---

1. Wrote src/plus/n.js (165 KB) with PLUS.n0 to PLUS.n7 for MATH 152; `node tools/check.js n` says SIN ERRORES (128 questions, 4641 lesson words, correct option longest in 5%).
2. Each module has a lesson of 555 to 600 words with h3 sections, 4 or 5 worked examples, 5 common mistakes, 4 free-response problems worth 10 points with point breakdown, 10 cards and 12 new questions.
3. Eight lesson SVGs (Riemann rectangles, accumulation strip, trig-sub triangle, 1/x vs 1/x² tails, disk vs shell, logistic slope field, integral test, Taylor polynomials of sin x) plus one graph inside an n1 free-response problem. Three lessons include short Python snippets (n0, n3, n5) whose printed outputs come from running them.
4. Numeric answers, antiderivatives, limits, series sums and error bounds were computed with sympy or plain Python, apart from a few one-step arithmetic answers checked by hand. One distractor that turned out to be also true (n0 bounds question) was caught and replaced.
5. Not verified: how the app renders PLUS in a browser (tables, SVG sizing, KaTeX display). KaTeX syntax was only validated by the checker, and SVGs were only previewed with cairosvg on black.
6. Not done: an independent blind solve of the 96 new questions (`--blind` / `--compare`); the answer keys rest on my own computations.
7. Base text of course n in src/data2.js: no mistakes found in lessons, keys, examples, questions or challenges. All 17 video IDs of the course resolve through YouTube oembed with matching titles.
8. Outside my course: the full `node tools/check.js` reports `i5.2: pregunta repetida`; the base question "A public good is" appears in both e8 and i5.
9. Mistake on my side: I ran the repo's `build.py` once from the project root by accident, so index.html was regenerated at 05:58:44 UTC from src as it stood then. n.js changed afterwards, so index.html needs a rebuild; I touched no other file outside src/plus/n.js.
10. Working files (per-module sources, SVG generator, verification scripts) are in /tmp/claude-0/s/989661919477/scratchpad/n/; n.js is assembled from them by /tmp/claude-0/s/989661919477/scratchpad/n/build.py.

---

Wrote src/plus/e.js: PLUS.e0 through PLUS.e9 (ECON 103), and `node tools/check.js e` says SIN ERRORES. The full-site check also reports no errors.
Each module has a lesson of 560 to 810 words, 4-5 worked examples, 5 common mistakes, 3-4 development problems worth 10 points with a per-part split, 9-10 cards and 11-12 new questions (110 new questions in total).
There are 10 inline SVG diagrams: PPF, demand shift, elasticity with total revenue, tax wedge with CS/PS/revenue/DWL, cost curves, competitive firm, monopoly, Cournot best responses, negative externality and monopsony. I rendered them in headless Chrome on a black background and adjusted the labels.
Every numeric answer was computed with sympy or Python: equilibria, taxes, subsidies, elasticities, cost minima, monopoly, Cournot, externalities, monopsony. The Nash equilibria of all 9 matrices were brute-forced, and the three Python snippets in the lessons were run.
The correct option is clearly the longest in 0 of my 110 questions, and every development problem's points sum to 10.
Mistakes in the base module text of course e: none found. I recomputed all of its examples, cards and questions.
Not verified: rendering inside the real app, because src/app.js does not read PLUS yet. I only previewed lessons and solutions in a standalone KaTeX page at 380px width, and viewed e0 and e1 there; the other eight rely on the checker's KaTeX validation.
Not run: the project's build.py, since it rewrites index.html, which is not my file.
One problem goes slightly beyond a typical first course and says so in its text: e7 example 5, the discount factor needed to sustain cooperation.
Working sources and the SVG generator are in /tmp/claude-0/s/989661919477/scratchpad/e/ (m0.js to m9.js, svg.py, build.py).

---

Wrote src/plus/c.js: PLUS.c0 to PLUS.c7 (CMPT 120), each with lesson d (638-753 words of prose, h3 sections, 7 inline SVGs in total), 5 ex, 5 mist, 4 fr (10 pts each, point splits sum to 10), 9-10 cards, 11-12 new q (127 questions counting base). `node tools/check.js c` says SIN ERRORES; correct option is clearly longest in 6%.
Verification: every code block was extracted from the built PLUS object and run with python3 (154 blocks; 66 assertions on function-only blocks; every "what prints" answer compared with real output, files and stdin included). Inline numeric claims (call counts, comparison counts, float results, Big-O loop counts) were computed. SVGs were rendered with cairosvg and inspected.
Not verified: rendering inside the app itself (KaTeX and SVG in the real page; app.js does not yet read PLUS as far as I saw). Exam-format remarks are generic CMPT-120-style, not checked against an actual SFU syllabus. Tracebacks are shown without the `~~~^^^` marker lines that Python 3.11+ prints. I did not run build.py or touch any other file.
Base modules c0-c7: I found no factual or code errors (all base snippets and answers re-run). One optional wording fix for the Big-O rule: in src/data.js c7, old `'Merge sort runs in'` -> new `'The tightest bound for the running time of merge sort is'` (O(n²) is technically also true as an upper bound); in c4, old `'Average time to look up a key in a dict of n items:'` -> new `'Tightest bound for the average time to look up a key in a dict of n items:'`.
Outside my course: the global `node tools/check.js` reports `i5.2: pregunta repetida` because the base question "A public good is" exists in both e8 (index 2) and i5 (index 2); it also warns `g5: falta PLUS`.
Scratch work is in /tmp/claude-0/s/989661919477/scratchpad/cplus/ (the label "c" was already taken by a file there).

---

Wrote `src/plus/m.js` with a PLUS entry for all 11 MATH 151 modules (m0..m10); `node tools/check.js m` reports SIN ERRORES (175 questions, correct option longest in 6%).
Each module has a 560–650 word lesson, 5 worked examples, 5 common mistakes, 4 free-response problems with point breakdowns, 9–10 cards and 11–12 new questions; there are 21 inline SVGs and 4 Python snippets across the course.
Verification: numeric answers, derivatives, limits and code outputs were computed with sympy or by running the code. A blind pass over the 131 new questions (shuffled options) matched the key with no differences. KaTeX 0.16.9 parsed every formula through the checker.
Not verified: how the app renders this content, because `src/app.js` does not read PLUS yet and I did not run `build.py` (it writes `index.html`). SVGs were only checked as PNG renders on a black background.
I touched no file other than `src/plus/m.js`; working parts and figure scripts are in `/tmp/claude-0/s/989661919477/scratchpad/m/`.
No mathematical errors found in the base MATH 151 modules in `src/data.js`. One punctuation slip in module m5 (Related rates), second question:
old: `Find the vertical velocity of the top when the base is 3 m from the wall?`
new: `Find the vertical velocity of the top when the base is 3 m from the wall.`

---

Rewrote `src/app.js` and `src/shell.html` and added `tools/e2e.js`; all 10 requested features are built with the visual identity and the `uni-sfu-1` save format kept.
- Tests: 16 of 16 pass in about 20 s against a build of the current tree (54 modules with PLUS, 1.74 MB) made in my scratch copy. I did not run `python3 build.py` in the repo, so the repo's `index.html` is not rebuilt with my files.
- The suite covers every route at 1200 and 380 px, every step of all 90 modules, old-backup loading (state, pasted code, file), the final with Parte B at 70/30, diagnostic, plan, search, mental math, the Python Worker stop button, the no-Worker fallback, throwing localStorage and a sandboxed iframe.
- Screenshots: I reviewed nearly all views at 1200 px and a large sample at 380 px, not literally every one; errores, repaso, tarjetas, gimnasio, the SQL list and fórmulas were not viewed at 380 px, though the suite checks all of them for overflow at that width.
- Not verified, `src/labs.js`: the file never appeared. The Laboratorio step was tested only with a synthetic file following the stated `LABS` contract (mount, cleanup on leaving, a lab that throws).
- Not verified, SQL in the browser: Pyodide's `sqlite3` package is not available here. The grading code was run with native python3 on all 30 problems (reference solution passes, a wrong query is rejected).
- Not verified: Google Fonts rendering, YouTube embeds, and the real jsdelivr/cdnjs downloads; KaTeX and Pyodide were served from local `node_modules`.
- Run the suite with `E2E_ROOT=<folder with index.html> E2E_LIBS=<node_modules with katex and pyodide> node tools/e2e.js`; without local Pyodide the two Python tests skip unless `E2E_NET=1`.
- `src/app.js` is assembled from parts in `/tmp/claude-0/s/989661919477/scratchpad/lead/parts/` via `assemble.sh` there; the repo file is complete, but a later hand edit to it would diverge from those parts.
- I touched no other repo file and ran no git command that changes anything.

---

`src/gym2.js` (177 KB) and `tools/gym_solutions.py` are written; `python3 tools/gym_solutions.py --pyodide` ends with SIN ERRORES.
- **GYM**: 50 new problems pushed (71 total, levels 10/27/13). Each has an optional 8th element `tema` for grouping; the 21 old entries don't have it.
- **SQLGYM**: 30 problems (levels 8/12/10) over 7 small tables. **PROJECTS**: 12 (5 on Roblox data or economy). **MOCKS**: 10 interviews, 72 questions. The contract comment at the top of gym2.js gives the shapes and the SQL comparison rule (numbers to float rounded to 6 decimals, sort by `repr` when `order` is false, column names ignored).
- **Runner checks, Python**: every reference solution passes line by line as `runPy` does, natively and in real Pyodide 0.26.4 under node (slowest 0.24 s). The untouched starter fails, and a typical wrong solution fails for all 50. With `--lento`, 30 naive solutions fail to finish within 6 s.
- **Runner checks, SQL**: each reference query returns rows, gives the same result under `PRAGMA reverse_unordered_selects`, and differs from a typical wrong query for all 30.
- The runner also holds solutions for the 21 original problems (all pass), validates the HTML and KaTeX, and has `--ver <id>` to print a solution.
- Numbers in the mock answers were computed in Python; the code and SQL snippets inside the mock answers were executed once by hand, not by the runner.
- **Not verified**: SQL inside Pyodide's own sqlite3 (the package is not available offline); I ran it on native SQLite 3.55 and kept reference queries to 3.25-era features. Nothing was rendered in a browser. I did not run `build.py`, only checked that the full concatenation loads in node.
- `g_racha` and `g_mccall` are simulations: a correct solution fails by chance roughly once in 5,000 runs.
- Tests include a few non-assert setup lines, which the app will count as passed tests.
- Roblox platform details in PROJECTS are worded as "check what Roblox offers and allows today", since I could not confirm current rules.
- `node tools/check.js` reports `i5.2: pregunta repetida`, which is in another file, not mine.

---

Created src/labs.js (193 KB), the only repo file I wrote; no git commands that change anything were run.
- Contents: 40 distinct labs across 45 module ids (46 registrations), a single global `LABS`, everything else inside one IIFE; vanilla JS + SVG, no network or libraries; the closing-script string is absent and there are no emoji.
- Each lab opens with a prediction question (three options, an explanation on reveal), then controls with labels and live numbers. `mount(el)` returns an idempotent cleanup.
- All required labs are in: m0 m1 m3 m5 m7 m8 b2 n0 n3 n7 e2 e3 e4 e5 e6 a2 a3 c6 c7 (sorting + binary search) k1 k2 k3 k4 k5 g1 g2 g3 g4 g5 d6 s1 s4 s5 s6 q3 q4 q5 l5 x7. Extras: m10/n5 (slope field + Euler), i0 (budget and utility), i4 (Cournot), q1 (Monty Hall), g0 (growth orders).
- Playwright at 340 and 760 px on my harness (port 8202, now stopped): every lab had all its controls exercised with no console errors, NaN, horizontal overflow or leftover timers; it also passes with reduced motion. Keyboard: 14 draggable handles/grids respond to arrow keys and every control has an accessible name.
- Maths checked numerically: Black-Scholes and put-call parity, Kelly growth, least-squares fit against numpy (differences ~1e-15), eigenvalues, t quantiles, AVL invariants, the five sorts, BFS/DFS/Dijkstra, Euler error halving, and the C snippets compiled with gcc.
- Inside the app: I assembled a private copy the way build.py does (not written to the repo) and the labs mount in the "Laboratorio" step of m1, g4, q4, s6, q3, q5, g0, i4, m10, c7, k2 with no errors or overflow.
- Not verified: l5 and x7 inside the real app, because courses `l` and `x` did not exist in src/data*.js when I finished; they are registered under those ids and tested only on my harness.
- Not verified: the repo's index.html was not rebuilt by me (I don't own it), so `python3 build.py` must be run to include labs.js. Touch dragging on a real phone and screen readers were not tested, only pointer and keyboard in headless Chromium.
- One change beyond the brief: each lab prints its one-sentence `d` above the prediction, because app.js shows only `t` as the heading.

---

Course k (CMPT 125) is written: src/plus/k.js has PLUS.k0 to PLUS.k6, and `node tools/check.js k` says SIN ERRORES (the two AVISOS it prints are base options in data2.js containing "undefined behaviour", not my file).
Each module has a lesson of 590 to 760 words of prose, 4 worked examples, 5 common mistakes, 4 free-response problems with point breakdowns, 9 to 10 cards and 10 to 12 new questions (74 new questions in total), plus 13 inline SVG memory diagrams.
Verification: all 110 code blocks were extracted from the file and compiled with gcc 13 -Wall, and every printed output and trace was compared with a real run. The 26 blocks that do not compile cleanly on their own are either deliberately buggy exam code or fragments that need context; the fragments were tested inside harnesses.
All solution functions (strings, pointers, malloc/realloc, lists, sorts, binary search, stacks, queues) passed tests under AddressSanitizer and UBSan, the sorts against qsort on 3000 random arrays. Leak sizes and the "three memory errors" example were confirmed with valgrind, and the numeric counts (copies when doubling, comparisons, recursion calls, the impossible pop sequence) were computed.
The SVGs were rendered to PNG and inspected; two overlaps were fixed.
Not verified: rendering inside the real app or a browser, and that the question styles match actual SFU exams. Warning claims such as "gcc warns about X" hold for gcc 13 at -Wall; other versions or -O2 can warn more.
Base module text for k0 to k6: I found no mistakes.
Outside my course: the whole-project `node tools/check.js` reports ERRORES 1, "i5.2: pregunta repetida". The statement "A public good is" appears in both e8.2 and i5.2, which are base questions and not in k.js.
The extraction tool and harnesses are in /tmp/claude-0/s/989661919477/scratchpad/k/ (run.js and t/).

---

Wrote src/plus/a.js (207 KB): PLUS.a0 to PLUS.a6, one entry for every ECON 105 module. `node tools/check.js a` says SIN ERRORES (112 questions, correct option clearly longest in 10%).
Each module has a lesson of 650 to 820 words, 5 worked examples, 5 common mistakes, 4 free-response problems of 10 points (point splits sum to 10 in all 28), 10 cards and 12 new questions.
14 inline SVGs: value-added chain, labour-force tree, two Solow diagrams, five AD-AS diagrams (recessionary gap, supply shock, inflationary gap, plus two unnumbered versions used in FR solutions), money market, bond price against yield, multiplier rounds, loanable funds (crowding out), FX market for CAD. All use viewBox 340 wide, 13-unit text and the contract palette; I rendered them in headless Chrome and fixed label collisions.
Every numeric answer, the equilibrium algebra and the Solow Python snippet's printed output were computed with Python. I also re-answered all 84 new questions from the shuffled `--blind` output and they matched the key; two stems were reworded for uniqueness (a1 "This requires that", a4 "cash and reserves").
Base module text in src/data2.js for course "a": I rechecked the examples, questions and challenges and found no mistakes, so there are no corrections to report.
Not verified: appearance inside the real app, since I did not rebuild index.html. I previewed with a standalone page using local KaTeX and the shell's .prose CSS; a0's lesson and a3's examples were viewed in full, the rest only through the SVG gallery.
Not verified online, written from memory: Canada has had no required reserve ratio since the 1990s; the Bank of Canada targets the overnight rate and inflation near 2%.
Not verified against an SFU syllabus: some material may go beyond ECON 105 (Okun's rule, golden rule, expectations-augmented SRAS, interest parity, debt-to-GDP dynamics). It appears in the lessons as well as in examples, FR and hard questions.
`node tools/check.js` with no arguments reports one error in another course (i5.2 repeated question) and missing PLUS for q7 and q8; none is in course a.
Working files (svgs.py, per-module chunks, build.py) are in /tmp/claude-0/s/989661919477/scratchpad/a/; a.js is regenerated from them with `python3 build.py` there.

---

Wrote src/plus/g.js (287 KB): PLUS.g0 to g5 for CMPT 225, each with a deep lesson (727 to 858 words of prose plus code and diagrams), 5 worked examples, 5 common mistakes, 4 free-response problems with point splits, 10 cards and 12 new questions. `node tools/check.js g` says SIN ERRORES (96 questions, correct option clearly longest in 6%).
Verified by running: every tree, AVL, heap, hash, BFS/DFS, Kahn, Dijkstra, Bellman-Ford, Kruskal, Prim and union-find trace and every numeric answer was computed with Python reference implementations; all 29 C++ blocks compile clean with g++ -std=c++17 -Wall, and the full functions were executed on the lesson data.
Diagrams: 40 inline SVGs generated from code, rendered to PNG and inspected. A Playwright sweep of the six modules at 1200 and 380 px (lesson, examples, mistakes, problems, cards, all solutions opened) found no JS errors, no KaTeX errors and no horizontal overflow; it ran against a temporary build in the scratchpad, not the repo's index.html.
Code is in C++ (the language of CMPT 225), with Python notes only for heapq/dict/set; the base module's snippets are Python, so the two differ in language.
Not verified: no independent blind pass over the 72 new questions (I checked each key by computation, not by a second solver); the Test and Reto tabs were not exercised in the browser sweep; the linear-probing figures quoted from Knuth (about 2.5 and 50 probes at load 0.5 and 0.9) come from the standard formula, not a simulation.
Base text issue in src/data2.js, module g2 (Heaps), first question: the explanation refers to an option by position, which breaks once options are shuffled. Old: `En la tercera, 5 es padre de 4.` New: `En [1, 5, 2, 4, 6], 5 es padre de 4.`
Outside my files: `node tools/check.js` (all courses) reports `i5.2: pregunta repetida`, and x9 and q8 still lack PLUS.
Sources for regenerating g.js (parts, SVG generators, build.py, verification scripts) are in /tmp/claude-0/s/989661919477/scratchpad/g/.

---

Wrote src/plus/q.js with PLUS.q0 to PLUS.q8 (9 lessons of 556 to 747 words each with one SVG, 37 worked examples, 45 common mistakes, 36 free-response problems with point splits, 90 cards, 108 new questions). `node tools/check.js q` says SIN ERRORES; correct option is the longest in 8%.
Verified by computation: all arithmetic, exact fractions, pattern waiting times (sympy), Monte Carlo for the conditional-die puzzle, Penney race and Kelly drawdowns, backward-induction values, Kelly growth tables, Black-Scholes numbers (scipy), binomial trees. Every SQL block was extracted from the finished file and re-run in sqlite3 3.55; every Python block was re-run; git and shell scenarios were executed in a scratch repo (git 2.43).
Mistake in base module q3 (src/data2.js, Kelly challenge answer), not edited. Old: `El promedio es +10%, pero crece a √(1.6·0.4) = √0.64 = 0.8: pierdes 20% al año típico. Lo que cuenta al reinvertir es la media geométrica.` New: `El promedio es +10%, pero crece a √(1.6·0.6) = √0.96 ≈ 0.98: pierdes 2% al año típico. Lo que cuenta al reinvertir es la media geométrica.` (losing 40% leaves a factor 0.6, not 0.4; my fr4 in q3 uses the correct value).
Minor note on the same module: the key point "El doble de Kelly: crecimiento cero" is only approximate for the 60-40 coin (zero growth is at f = 38.9%, not 40%); my lesson says "prácticamente cero".
Not verified: PostgreSQL behaviour mentioned in passing (integer division, DATE_TRUNC), since only SQLite was run; the "80 questions in 8 minutes, wrong answers may subtract" description of the test format (taken from the module tag and general knowledge, worded with hedges); SVGs were rendered with cairosvg and inspected, but not inside the real app or a browser; I did not run build.py or e2e (index.html is not my file).
Outside my course: `node tools/check.js` (all courses) reports one error, "i5.2: pregunta repetida", a duplicate statement "A public good is" between base modules e8.2 and i5.2.

---

Wrote src/plus/s.js (only repo file touched; no git commands): PLUS.s0..s6 for STAT 270, each with a deep lesson (620-730 words, 8 inline SVG figures in total, runnable Python in s0/s3/s4/s6), 5 worked examples, 5 common mistakes, 4 free-response problems with point splits (10 pts each; s2 #3 and s6 #1 are 12), 10 cards, 12 questions.
`node tools/check.js s`: SIN ERRORES (112 questions, 4613 lesson words, correct option clearly longest in 5%). Blind self-test (`--blind` / `--compare`, answers recomputed independently with Python): 84 questions, "diferencias: ninguna".
Numbers: every result recomputed exactly (sympy/scipy/fractions) and the main ones by Monte Carlo; a script re-evaluated 396 arithmetic chains inside the formulas, leaving 6 flags that are only 4-decimal table rounding (e.g. 0.9772-0.1587). Lesson code was executed and its printed outputs match the comments.
Rendering: checked in a temporary build of the app (scratchpad copy, repo index.html NOT rebuilt by me) with Playwright at 360 and 420 px: 0 KaTeX errors, 0 page errors; wide formulas split into aligned lines and wide tables reworked; two tables still exceed the card by 3-6 px at 360 px (the card scrolls horizontally).
Base text of course s in src/data2.js (summaries, keys, examples, 4 questions, challenges per module): all numbers rechecked, no mistakes found, nothing to report.
Not verified: light theme and desktop width were not inspected visually; the video/reading links of the base modules were not checked (not my scope); z/t critical values rely on scipy, not on a specific SFU formula sheet, so table rounding in a real exam may differ in the last digit.
Side effect outside the repo: scipy/sympy/numpy were pip-installed system-wide for verification; working files are in /tmp/claude-0/s/989661919477/scratchpad/s/ (chunks/, build.py, v*.py, solve.py, chain.py).

---

Wrote src/plus/b.js (b0-b3) and src/plus/i.js (i0-i5): 10 PLUS entries, each with a 480-700 word lesson, 4-5 worked examples, 5 mistakes, 4 free-response problems with point splits, 10 cards and 11-12 new questions; 14 inline SVGs (unit circle, sinusoid, transformations, indifference curves, Hicks decomposition, isoquant/isocost, cost curves, risk premium, best responses, Edgeworth box).
`node tools/check.js b i` -> SIN ERRORES (159 questions, correct option clearly longest in 6%). Only remaining warning is pre-existing in the base: "b2.1 opción 3: undefined/NaN".
Every numeric answer was computed with sympy/Python; the two Python snippets in i3 and i4 were run and their printed output matches the text. SVGs were rendered in headless Chrome and label overlaps fixed.
Not verified: how the SVGs and tables look inside the app itself (only standalone previews, no narrow-screen test); base-module video IDs (no oembed check done); distractor "source" notes are reasoned, not tested on students.
Base modules (src/data2.js, not edited): no mathematical errors found in b0-b3 or i0-i5. Three minor text issues:
1) b2, question 2 option: old `'undefined'` -> new `'not defined'` (removes the checker warning).
2) i1 key line: old `Elasticidad ingreso: >1 lujo, 0 a 1 necesidad, <0 inferior` -> new `Elasticidad ingreso: mayor que 1 lujo, de 0 a 1 necesidad, negativa inferior` (raw < and > outside formulas).
3) b0 worked example: old `con \(x\ne2\)` -> new `con \(x\ne2\) y \(x\ne-2\)` (the original fraction is also not defined at -2).
Build scripts and templates are in /tmp/claude-0/s/989661919477/scratchpad/bi/ (build.py regenerates both files); no git commands were run and no other repo file was touched.
