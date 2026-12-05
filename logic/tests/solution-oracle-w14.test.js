import { expect, it } from 'vitest';
import katex from 'katex';
import { seededRandom } from '@shared/logic/shuffle.js';
import { buildMock } from '@shared/logic/mock-exam.js';
import { LOGIC_MOCK } from '../src/logic/mock-exam.js';
import { makeSerialTransfer } from '../src/logic/mock-storage.js';
import { makeSerialAdder } from '../src/logic/mock-seq.js';

const rows = s => s.split('\\hline')[1].replace(/\\end\{array\}\$/, '').trim().split('\\\\').map(row => row.split('&').map(c => c.trim()));
const word = (n, width) => n.toString(2).padStart(width, '0');
function transfer(q) {
  const [A, B] = q.stem.match(/A=(\d{4})\$, \$B=(\d{4})/).slice(1).map(x => parseInt(x, 2));
  let a = A, b = B;
  expect(q.parts[0].a[0]).toContain('SI_A=SO_A');
  expect(q.parts[0].a[0]).toContain('SI_B=SO_A');
  rows(q.parts[1].a[0]).forEach((row, i) => {
    const low = a % 2;
    a = Math.floor(a / 2) + 8 * low; b = Math.floor(b / 2) + 8 * low;
    expect(row).toEqual([String(i + 1), String(low), word(a, 4), word(b, 4)]);
  });
  expect(q.parts[2].a[0]).toBe(`After $4$ edges, $A=${word(A, 4)}$ and $B=${word(A, 4)}$. A returns to its initial word; B's old word is lost.`);
}
const excitation = (q, next) => q ? ['X', next ? '0' : '1'] : [next ? '1' : '0', 'X'];
function adder(q) {
  const [kind, n, aw, bw, carry] = q.stem.match(/uses a (D|JK) flip-flop.*?(\d)-bit.*?A=(\d+)\$, \$B=(\d+)\$,.*?Q=(\d)/).slice(1);
  let a = parseInt(aw, 2), b = parseInt(bw, 2), c = +carry;
  const total = a + b + c;
  rows(q.parts[0].a[0]).forEach((row, i) => {
    const Q = i >> 2, x = (i >> 1) & 1, y = i & 1, sum = Q + x + y, next = +(sum >= 2);
    expect(row).toEqual([Q, x, y, next, sum % 2, ...(kind === 'D' ? [next] : excitation(Q, next))].map(String));
  });
  const equations = q.parts[1].a.join(' ');
  expect(equations).toContain('S=x\\oplus y\\oplus Q');
  if (kind === 'D') expect(equations).toContain('D_Q=xy+xQ+yQ');
  else {
    expect(equations).toContain('J_Q=xy'); expect(equations).toContain("K_Q=(x+y)'");
    // Simulate the printed JK input functions by the four characteristic cases.
    for (let Q = 0; Q < 2; Q++) for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) {
      const J = x & y, K = +(x + y === 0), next = [[Q, 0], [1, 1 - Q]][J][K];
      expect(next).toBe(+(Q + x + y >= 2));
    }
  }
  const trace = rows(q.parts[2].a[0]); expect(trace.length).toBe(+n);
  trace.forEach((row, i) => {
    const x = a % 2, y = b % 2, sum = x + y + c, S = sum % 2, next = +(sum >= 2);
    a = Math.floor(a / 2) + S * 2 ** (+n - 1); b = Math.floor(b / 2);
    expect(row).toEqual([i + 1, x, y, c, S, next, word(a, +n), word(b, +n)].map(String));
    c = next;
  });
  expect(a + c * 2 ** +n).toBe(total);
  expect(q.parts[2].a[1]).toBe(`Final $QA=${c}${word(a, +n)}$, so the full sum is $${total}$. The sum bits use Q before each edge.`);
}
it('serial transfer and D/JK adder tables, equations and every printed trace row match integer arithmetic', () => {
  const kinds = new Set(), carries = new Set(), overflow = new Set();
  for (let seed = 1; seed <= 120; seed++) {
    transfer(makeSerialTransfer(seededRandom(seed)));
    const q = makeSerialAdder(seededRandom(seed)); adder(q);
    kinds.add(q.parts[0].facts.kind); carries.add(q.stem.match(/Q=(\d)/)[1]); overflow.add(q.parts[2].a[1].match(/QA=(\d)/)[1]);
    for (const str of [q.stem, ...q.parts.flatMap(p => [p.q, ...p.a])]) {
      const pieces = str.split('$'); expect(pieces.length % 2).toBe(1);
      pieces.forEach((m, i) => { if (i % 2) katex.renderToString(m, { throwOnError: true }); });
    }
  }
  expect(kinds).toEqual(new Set(['serial-adder-D', 'serial-adder-JK']));
  expect(carries).toEqual(new Set(['0', '1'])); expect(overflow).toEqual(new Set(['0', '1']));
});
it('mutations in transfer wiring, trace bits, carry table, JK equation or final sum fail the same oracle', () => {
  const t = makeSerialTransfer(seededRandom(1));
  for (const [part, change] of [[0, s => s.replace('SI_B=SO_A', 'SI_B=SO_B')], [1, s => s.replace(/\\hline\s*(\d)/, '\\hline 9')], [2, s => s.replace('After $4$', 'After $3$')]]) {
    const bad = structuredClone(t); bad.parts[part].a[0] = change(bad.parts[part].a[0]); expect(() => transfer(bad)).toThrow();
  }
  for (let seed = 1; seed <= 12; seed++) {
    const q = makeSerialAdder(seededRandom(seed));
    for (const [part, line] of [[0, 0], [1, 0], [2, 0], [2, 1]]) {
      const bad = structuredClone(q);
      bad.parts[part].a[line] = part === 1 ? bad.parts[part].a[line].replace('x', 'y') : part === 2 && line === 1 ? bad.parts[part].a[line].replace('QA=', 'QA=9') : bad.parts[part].a[line].replace(/\\hline\s*(\d)/, '\\hline 9');
      expect(() => adder(bad)).toThrow();
    }
  }
});
it('both serial question types reach the exams with unchanged totals and marking', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const ex = buildMock(LOGIC_MOCK, seed); expect([ex.total, ex.minutes]).toEqual([200, 60]);
    ex.questions.forEach(q => { seen.add(q.parts[0].facts.kind); q.parts.forEach(p => expect(p.rubric.length).toBe(1)); });
  }
  for (const type of ['register-transfer', 'serial-adder-D', 'serial-adder-JK']) expect(seen.has(type)).toBe(true);
});
