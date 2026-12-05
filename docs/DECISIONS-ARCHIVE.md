# Decision Archive

This file summarizes decisions D01–D64. Active decisions are in `../DECISIONS.md`. Git history keeps the original decision text and full evidence. Use the IDs to find each record.

## D01–D16: app structure and learning flow

- Run three independent course apps from one Vite server. Keep shared code in `shared/`.
- Run through localhost. Do not use a single-file build or `file://` storage.
- Follow each course syllabus. Rewrite learning content and record sources. Do not commit private class materials.
- Use a workbench-style interface, screen-level help, and routes by chapter and section.
- Prioritize course content. Use lessons, examples, interactive tools, and question practice.
- Show lessons as cards. Use interactive controls when an answer has a natural visual form.
- Use a text scratchpad. Keep navigation task-based and make long answers actionable.

## D17–D31: practice and app design

- Keep an append-only practice log and derive totals from its events.
- Set a standard time for each question type. Use seeded mock exams for longer practice.
- Explain errors and solutions step by step. Balance free-response and multiple-choice questions.
- Build reusable question runners and knowledge-point checks. Keep each question bank testable.
- Keep the desktop technical-document design. Avoid copying another app's structure.
- Use trees for course structure and graphs for prerequisites. Measure duplication before refactoring.

## D32–D49: course coverage and answer quality

- Prioritize computable Discrete Math topics before the midterm. Add graph theory when it appears in class.
- Add tools for discrete math and K-maps. Keep examples close to their diagrams and steps.
- Use question sources and independent oracles. Do not copy course handouts.
- Accept natural math input such as `sqrt(x)`. Use independent checks for every computational type.
- Use learner activity and shared semester data for progress. Do not infer the current chapter from a static syllabus alone.

## D51–D64: solver, mock exam, and integration decisions

- Reduce scrolling in Linear Algebra. Use math-shaped input and a scratchpad with tabs, drawing, and resizing.
- Use shared solvers with step-by-step explanations, independent grading, hints, and copyable output.
- Use TOPIK-style mock exams with an 80/20 free-response and multiple-choice mix. Print exams and answers when useful.
- Use KaTeX for mock-exam formulas. Make mock answers verifiable and show the solution steps.
- Keep Study_Hub and CAU_Math separate. The standalone math app owns math questions, content, and tools. Study_Hub owns cross-course views.
- Keep design snapshots as copied data. Do not edit them by hand. Test that they match the source.
- Do not enable billing for project services. Stop if a paid service becomes active.
- Keep screen help local to each screen. Do not create a separate help page.

## Superseded decisions

- D01's shared Overview was removed by D62. `/` redirects to `/logic/`.
- The math mirror and `math.lock` were removed when the app became standalone. Study_Hub links to the `cau-math` Worker.
- The old Hub event bridge was removed on 2026-10-26. Do not restore it without a new cross-repository contract.
- Older practice screens and exam event integration were removed. See `../PROGRESS.md` and `../REPO_BOUNDARY.md` before reusing an archived design.

**D65. Cancel the interactive exercise project (2026-11-02; closed 2026-11-03).** The learner rejected two attempts. The first attempt was the vector prototype in [PR #148](https://github.com/huybndc/CAU_Math_App/pull/148). The second attempt was a local 5×5 row-operation mockup. The learner said that these attempts did not give the smooth exploration that the learner wanted. A larger matrix or more operations do not solve this gap. On 2026-11-03 the learner confirmed that the whole interactive direction is dropped. This includes the later phases: Logic bit toggles, Discrete Math graph actions, C code tracing, and prerequisite links. The prototype is not in `main` or in a deployed build. PR #148 keeps its code. Do not restart this work unless the learner proposes a new direction. If the learner does, use these criteria: Ax=b up to 5 rows and 5 unknowns, with cases that have many free variables or no solution.

## Source note

This English archive keeps the decisions that still guide the code and identifies superseded choices. Git history keeps the original D01–D64 text, detailed measurements, and review notes. Do not restore a superseded choice without a new entry in `../DECISIONS.md`.

**D66. Complete the C mock exam for weeks 2–9 (2026-11-03).**

- The learner told the agent to complete the C course now, before week 12.
- Each question has 5 points and 2 parts (2 + 3 or 3 + 2). Thus 20 questions always give 100 points and 40 parts, for all template selections.
- The exam header states the all-or-nothing marking one time. The parts do not repeat it.
- `BLUEPRINT` sets the question groups: 3 multiple-choice, 5 fill-in, 4 predict, 4 fix, 4 write.
- The share of weeks 9–15 uses `SCOPE.postMidShare` (80%). The exam uses earlier weeks when a group has too few new templates. Today 11 of 20 questions are from week 9. The share rises when new templates arrive.
- The foundation templates target the learner's weak areas: pointer arrays vs 2D char arrays, structs with char arrays, `scanf` with strings, and string comparison.
- The source line shows the course week. The old line printed the week number as a book chapter, which was wrong.
- Reason for no batches for weeks 10–15: the class slides do not exist yet, and the teacher has not taught these topics.

**D67. Hide finished courses with `app: false` (2026-11-03).**

- `app: false` already removed a course from the build, the test list, the course switch, Playwright, and design checks. Thus the repo needs no new flag.
- A hidden course keeps its folder. Learning data stays in the browser.
- The root page now goes to the first active course. The old page always went to `/logic/`.
- The learner rejected the Hub focus control as useless. Hub already changes courses at the term start. Do not propose this control again without a new reason from the learner.

**D75. Final-exam review exams and outlines for the three math courses (2026-11-10).**

- The learner asked for a review outline and new mock exams for each core course, as for C (D73, D74), and said that Exlab must show the new exams.
- Scope source: class slides for Logic Circuit and Linear Algebra; the course syllabus for Discrete Math.
- Logic Circuit: the slides reach Chapter 5 part 1 (latches, flip-flops, analysis of clocked circuits). The exam keeps the form of the real midterm: few questions, many parts, easy to hard, later parts use earlier results, no partial marks.
- The MUX and decoder questions left the exam to keep 4 questions in 60 minutes. Their code is in git history before this decision.
- Each sequential circuit must reach all 4 states from 00, must depend on x, and must print minimal input equations. An independent oracle test simulates each circuit again from the printed equations.
- Linear Algebra (2026-11-13): the vault lessons reach W11 (Strang 3.5–4.3: independence, basis, dimension, four subspaces, orthogonality, projections, least squares). The final covers only material after the midterm, because the midterm already tested Chapters 1–3.4. 5 questions, 200 points, 120 minutes, as the real exam (0.6 minutes per point). The midterm template and its makers are in git history before this change. An independent oracle test checks every answer, and 4 mutations make it fail.
- Discrete Math (2026-11-13): the vault lessons reach W11 (Beneš networks, Euler tours, digraphs and walk counting, relations, annuities and geometric sums). The midterm covered material up to spanning trees, so the final covers only later material. The form follows the midterm and the teacher's words: definitions, short answers, and short proofs. 4 questions, 200 points, 60 minutes: 4 definitions (40), 5 short answers with numbers (50), an annuity question (50), and one induction proof (60). Brute-force oracle tests check every computed answer, and 5 mutations make them fail. Network section numbers are chapter-level because the MCS 2017 section numbers are not checked.
- Trade-off: the outline is a Markdown file, not an app screen. A screen is a new control and needs the learner's approval.

**D76. Extend the final-review banks to the new class scope (2026-11-24).**

- The learner confirmed that the final review now includes Strang Chapter 6, counting rules, and Mano Chapters 6–7.
- Linear Algebra adds a 35-point eigenvalue question type. It covers the characteristic polynomial, eigenspaces, and diagonalization. A separate oracle checks each root, eigenvector, and matrix identity.
- Discrete Math keeps four questions and 200 points. The applied slot can now ask counting. The definition slot includes named rules and lemmas. The proof bank adds two induction forms. Every part has a scoring rubric.
- Logic Circuit keeps four questions, 200 points, 60 minutes, and all-or-nothing marking. The second slot can ask RAM and ROM. The third slot can ask a universal register. Existing Chapter 5 forms stay available.
- The change does not add slides, PDFs, or cross-repository code.

**D77. Exams up to class week 13 (2026-11-29).**

- The learner asked to bring the Exlab exams up to the latest class. Logic Circuit and Linear Algebra already covered week 13 (D75, D76).
- C adds 13 templates for weeks 11–13 (files 2, dynamic memory, linked lists, stacks) in `prog/src/logic/c-templates-w11.js`, from the lesson notes. clang gives every answer, and an independent solver test checks each one. The C bank is now generated with Linux clang; earlier entries did not change.
- Discrete Math adds week 13 (solving recurrences): three definitions, a merge sort count, a linear recurrence by the characteristic equation, and the Hanoi closed-form proof. Oracles: a real merge sort over all permutations (n ≤ 7) and a known closed form; iteration of the recurrence. Each new part uses the D76 rubrics.
- The ~ and O short answers now share one slot, so week 13 has its own slot. The definitions question still asks one asymptotic definition.

**D78. Exams up to class week 14 (2026-12-05).**

- The learner approved this scope. Sources are the week 13–14 lesson notes dated after 2026-11-25 and the Discrete final-review scope note. Read those sources only. Write original exercises and summaries. Do not commit source notes or private paths.
- Discrete Math adds repeated roots and the five-step nonhomogeneous method. The applied slot includes polynomial forcing, exponential forcing, and an exponential guess that collides with the homogeneous solution. Definitions include repeated-root terms, the method, and guess selection. Remove counting rules, pigeonhole, and Pascal from definitions, applied questions, and proofs because the lecturer dropped counting. This replaces that part of D76. Keep Beneš proof weight at 0.4.
- Linear Algebra already has triangle area, cross products, triple products, box volumes, and coplanarity. Add the missing direct 2×2 parallelogram determinant to the same geometry question. Retain the existing Chapter 6 forms from D76. The week 14 notes do not authorize new Chapter 6 topics.
- Logic Circuit already has register operations, D equations, and shift traces. Add serial transfer with source feedback and D/JK serial-adder design and traces. Include shared clock edges, old-carry sampling, carry initialization, and overflow. Keep the existing universal-register and memory forms from D76.
- C adds five templates with twenty variants: logical source location and macro redefinition, conditional compilation, function-macro precedence, stringizing with #, and token pasting with ##. Use deterministic C11 programs. clang gives all bank answers. Independent models check the outputs and printed answers. The mixed-concept guard now recognizes conditional directives and function macros as concepts; its two-concept requirement stays unchanged. Compiler runs with changed macros verify that mutations change the result.
- Every new computed form has an independent oracle and mutation checks. Math oracles read printed questions and solutions. Update the three review outlines. Keep question totals, point totals, time limits, and UI. Run related tests during work and the full gate once before merge. Deploy from main and verify the live Worker generators.
- Rollback: revert the D78 merge commit through a PR, then deploy main again. There is no data migration.
