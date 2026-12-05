# Progress

Read this file at the start of work. Keep open work and active rules here. Completed work through 2026-10-31 is in [`docs/PROGRESS-ARCHIVE.md`](docs/PROGRESS-ARCHIVE.md). See [`REPO_BOUNDARY.md`](REPO_BOUNDARY.md) for repository ownership.

## Current known state

- Checked on 2026-11-03: `main` has four courses at `/logic/`, `/linalg/`, `/discrete/`, and `/prog/`. Each course has printed mock exams.
- The learner dropped the interactive exercise project on 2026-11-03. See D65. Do not restart it without a new learner proposal.
- Finished courses can be hidden with `app: false`. See D67 and "Change the term" in `AGENTS.md`.
- The repository code is the source of truth for details.

## Open work

- D78 release: PR #170 merged as `4c7077e`. All four exam banks now cover the approved week 14 scope. D78 and the review outlines record the scope changes. `npm run deploy` ran from main. Live smoke checks passed for 13 cases, including every new recurrence form, determinant geometry, serial transfer, both adder flip-flops, and all five C templates. The checks open answer keys, confirm question counts, points and time limits, and report no runtime or formula errors. Worker version: `43cec9b8-1582-433d-a85c-ca25d0503be7`. `verify-deploy.sh CAU_Math` confirms “ĐÃ LÊN” against the merge commit. The SSH check needed the existing package-manager bin directory in PATH.
- D78 validation: 110 related tests pass. The full gate ran once: 1,750 unit tests pass, with 4 existing skips; size, design, and build pass. The clean worktree lacked the optional link URL. A build with a public fixture URL and a retry of only the UI step pass all 15 browser tests. No UI code changed. The 356 earlier C bank entries are unchanged.
- Next: wait for new class material or learner feedback. There is no open content blocker.
- Around 2026-11-20, review whether to add practice around Free Response and Mock Exam. Do not restore the removed practice screens without a new decision.
- C Programming (D73, D74, 2026-11-10): the exam has 20 questions, 38 parts, difficulty levels, and 21 harder templates. Multiple choice has 2 theory questions and 1 output question. A similarity guard test checks each exam. Next: the learner marks the sample exam and the theory multiple-choice sample on the Desktop ("giống đề thật" or "dễ/lặp"); turn each mark into a generator rule with a test. Then Logic Circuit, Linear Algebra, and Discrete Math. Weeks 11–13 were added on 2026-11-29 (D77); week 14 was added in D78. Week 15 waits for class material.
- Final review (D75, D76): Logic Circuit, Linear Algebra, and Discrete Math have review outlines and generated final exams. The 2026-11-24 update adds Strang 6.1–6.2 eigenvalues and eigenvectors, Discrete Math counting rules with more named rules and induction proofs, and Mano Chapters 6–7 register and memory templates. Every new computed type has an independent oracle and mutation check. Discrete Math has a scoring rubric for every part. The exam totals and time limits do not change. Discrete Math week 13 (merge sort, characteristic equation, Hanoi closed form) was added on 2026-11-29 (D77). D78 adds week 14 and removes the dropped counting topics from the final.

## Active rules

- Keep math, questions, solvers, and oracles in this repository. Keep Hub accounts, vault, and cross-course statistics in Study_Hub. Do not import source across repositories.
- Study_Hub links to the math app. Do not restore the removed math mirror or `math.lock` without a new decision.
- Refresh approved Hub snapshots only with the documented sync command. Do not edit copied files by hand. See `AGENTS.md` and `REPO_BOUNDARY.md`.
- If a change affects Hub E2E routes or selectors, add a Study_Hub handoff before merge.
- Run `npm run gate` before merge. Before deploy, run `npm run gate -- --all`. Verify the deployed Worker before reporting completion.
- Deploy with `npm run deploy` from `main` after a code merge.
- Do not commit class slides, PDFs, private syllabi, secrets, or personal data.
