# Discrete Math final review

Reference: Lehman, Leighton, Meyer, *Mathematics for Computer Science* (2017 course reading). The final covers the material after the midterm, through week 14. The scope follows the lesson notes and the learner's final-review scope note, checked for D78 on 2026-12-05. The lecturer dropped counting. Counting rules, pigeonhole, and Pascal questions are excluded. This replaces that part of D76.

## Topics and question forms

| Topic | Class scope | Exam work |
|---|---|---|
| Communication networks | W09 | Switch count, diameter, congestion; tree, array, butterfly |
| Beneš network | W09–W10 | Paired ports; induction and two-color routing proof |
| Euler and Hamilton cycles | W10 | Definitions; degree test for an Euler walk or tour |
| Directed graphs | W10 | Adjacency matrix; walk counts; strong connectivity; DAG |
| Relations | W10 | Reflexive, symmetric, transitive; equivalence and partial order |
| Sums and finance | W11 | Present value, finite and infinite annuity, perturbation, doubling |
| Integral bounds | W11–W12 | Increasing and decreasing functions; harmonic sums; factorial bounds |
| Asymptotic notation | W11–W12 | Definitions of ~, O, Ω, Θ; limits; constants for bounds |
| Recursion | W12 | Hanoi base case, phases, moves, and recurrence |
| Solving recurrences | W13 | Hanoi closed form; merge sort with floors and ceilings; characteristic equation |
| Repeated roots | W13–W14 | A root b of multiplicity m gives bⁿ, nbⁿ, …, nᵐ⁻¹bⁿ; use initial values |
| Nonhomogeneous recurrences | W14 | Five steps; polynomial and exponential guesses; a guess that collides with the homogeneous family |

The class note about a Big O proof receiving zero marks if it uses induction is based on the learner's memory. There is no recording for that claim. The generated proofs use the definition and constants instead.

## Week 14 method

1. Set the forcing term to zero. Solve the characteristic equation.
2. Write the homogeneous family. Keep its constants free.
3. Find one particular solution of the full recurrence. For polynomial forcing, try a full polynomial of that degree. For exponential forcing, try a constant times that exponential. For a sum, add the guesses.
4. Add the homogeneous and particular solutions.
5. Apply the initial values to the full solution. Check the result in the recurrence.

If a guess is already a homogeneous solution, its residual is zero. Multiply the guess by n for a simple root, or by nᵐ for a root of multiplicity m. Substitute again to find the coefficients. Do not impose initial values on the homogeneous part alone.

## Exlab exam

Each exam has 4 questions, 200 points, and 60 minutes. The slots are:

| Slot | Points | Forms |
|---|---|---|
| Definitions | 40 | Three different topic definitions and one asymptotic definition |
| Short answers | 50 | Network/Beneš; Euler/walks; relations/doubling/Hanoi; ~/O; merge sort/distinct roots/repeated root |
| Applied work | 50 | Annuity, integral bounds, or a nonhomogeneous recurrence with five 10-point steps |
| Proof | 60 | Beneš with weight 0.4; otherwise walks, geometric sum, integral bounds, Hanoi closed form, Θ, or odd-number sum |

Every part has a marking rubric. These are original practice exams, not the lecturer's exam. The date and exact scope of the real final require the official notice.

## Review order

Review definitions first. Then work through network and graph questions, sums and bounds, and recurrence solutions. For week 14, practice a repeated root, an exponential forcing term, a polynomial forcing term, and a collision. Finish with a full 60-minute exam and review each failed step.
