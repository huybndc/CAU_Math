# Logic Circuit final review

Reference: M. Morris Mano, *Digital Design* (6th edition). The midterm covered Chapters 1–4. The final does not repeat those question types. The existing final bank covers Chapters 5–7 under D75–D76. D78 compares it with the week 13 register lesson of 2026-11-27 and the week 14 serial-adder lesson of 2026-12-02. Those lessons use Sections 6.1–6.2, Figures 6.1–6.6, and Tables 6.1–6.2.

## Topics and question forms

| Topic | Sections | Exam work |
|---|---|---|
| Latches and flip-flops | 5.3–5.4 | SR, D, JK, T; characteristic equations and traces |
| Sequential analysis | 5.5 | State equations, tables and diagrams; Moore/Mealy; input traces |
| State reduction and assignment | 5.7 | Equivalent states; binary, Gray and one-hot codes; flip-flop count |
| Sequential design and counters | 5.8 | Sequence detectors with D/JK/T; binary counters |
| Registers and shift registers | 6.1–6.2 | Existing hold, load, left/right shift table, D equations, and traces |
| Serial transfer, W13–W14 | 6.2 | Copy A to B; feed SO_A back to SI_A; shared clock; four-edge trace |
| Serial adder, W14 | 6.2 | Carry state; full eight-row table; D and JK excitation; equations and bit traces |
| RAM and memory decoding | 7.2–7.3 | Address/data lines, capacity, chip banks and width expansion |
| ROM | 7.5 | Full truth table; decoder and OR connections |

## Week 13–14 comparison

The universal-register template already covers load, hold, and both shifts. D78 retains it and adds only the missing serial-transfer and serial-adder forms. The week 14 lesson only introduces the universal register by name; its full design and the memory topics remain from D76, not as new week 14 material.

A serial transfer sends the old rightmost bit of A into both registers. A rotates; it returns to its original word after four edges. B then holds that word and loses its previous word. A does not stay unchanged at each intermediate edge. Use shared clock edges and multiplexers for hold control. Arbitrary combinational clock gating can create unwanted edges.

For a serial adder, x and y are the current low bits and Q is the stored carry. Compute S=x XOR y XOR Q before the edge. The next carry is xy+xQ+yQ. A D flip-flop uses that expression as D. A JK version uses J=xy and K=(x+y)′, with NOR for K. Use the JK excitation table's don't-care entries.

At each edge, shift both registers, insert S into A, and store the next carry. The sum uses the old Q. Process n bit pairs in n edges. The final Q is overflow and must be read with A. Clear Q before an independent addition; a specified nonzero initial Q is a carry-in. The D version reuses one full adder and one carry flip-flop. Both operand registers still have n bits.

## Exlab exam

Each exam has 4 questions, 200 points, and 60 minutes. Each part is all or nothing, as in the real midterm.

| Slot | Points | Forms |
|---|---|---|
| 1 | 40 | Flip-flops |
| 2 | 40 | State reduction or memory |
| 3 | 60 | Sequential analysis, universal register, or serial transfer |
| 4 | 60 | Sequence detector, counter, or serial adder with D/JK |

These are original practice exams, not the lecturer's exam. All circuit work must label signals and include the shared clock and reset rule.

## Review order

Review flip-flops and excitation tables, then state analysis and design. Trace a serial transfer and both adder versions, including a nonzero carry-in and an overflow. Review the memory forms already in the bank. Finish with a full 60-minute exam and check every table row.
