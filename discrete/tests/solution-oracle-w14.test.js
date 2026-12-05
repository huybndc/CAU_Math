import { expect, it } from 'vitest';
import { seededRandom } from '@shared/logic/shuffle.js';
import { buildMock } from '@shared/logic/mock-exam.js';
import { DISCRETE_MOCK } from '../src/logic/mock-exam.js';
import { makeRepeatedRoot, makeNonhomogeneous } from '../src/logic/mock-final.js';

// Read the printed formulas. This evaluator accepts only arithmetic and n.
const value = (formula, n) => {
  const s = formula.replace(/\\cdot/g, '*').replace(/[{}]/g, '').replace(/\^/g, '**').replace(/n/g, `(${n})`);
  if (!/^[\d\s()+*.-]+$/.test(s)) throw Error(formula);
  return Function(`"use strict"; return (${s});`)();
};
function repeated(q) {
  const [a, b, f0, f1] = q.parts[0].q.match(/f\(n\) = (-?\d+)\\cdot f\(n-1\) - (\d+)\\cdot f\(n-2\).*f\(0\) = (-?\d+).*f\(1\) = (-?\d+)/).slice(1).map(Number);
  const lines = q.parts[0].a, formula = lines[2].match(/\$f\(n\) = (.*?)\$/)[1];
  const root = Number(lines[0].match(/root \$(-?\d+)\$/)[1]);
  expect(lines[0]).toBe(`$\\alpha^2 - ${a}\\alpha + ${b} = (\\alpha-${root})^2 = 0$: root $${root}$ has multiplicity $2$.`);
  expect(root * root - a * root + b).toBe(0);
  expect(a * a - 4 * b).toBe(0);
  const C = f0, D = f1 / root - C;
  expect(lines[1]).toBe(`Use $(C+Dn)${root}^{n}$. The initial values give $C=${C}$ and $${root}(C+D)=${f1}$, so $D=${D}$.`);
  const xs = [f0, f1];
  for (let n = 2; n <= 8; n++) xs.push(a * xs[n - 1] - b * xs[n - 2]);
  xs.forEach((x, n) => expect(value(formula, n)).toBe(x));
  expect(lines[3]).toBe(`$f(4) = ${xs[4]}$`);
}
function nonhom(q) {
  const [a, forcing, f0] = q.stem.match(/f\(n\) = (\d+)\\cdot f\(n-1\) \+ (.*?)\$,.*f\(0\) = (-?\d+)/).slice(1);
  const parts = q.parts, particular = parts[2].a[0].match(/\$p\(n\) = (.*?)\$/)[1];
  const coefficients = parts[2].a[2];
  const A = Number(coefficients.match(/so \$A=(-?\d+)/)[1]);
  if (forcing.includes('^{n}')) {
    const base = +forcing.match(/(\d+)\^\{n\}/)[1], collision = base === +a;
    const guessValue = n => A * (collision ? n : 1) * base ** n;
    for (let n = 0; n <= 8; n++) expect(guessValue(n)).toBe(value(particular, n));
    if (collision) expect(parts[2].a[1]).toContain('Multiply by $n$');
    else expect(parts[2].a[1]).toContain(`$${base}$ is not the homogeneous root`);
  } else {
    const B = Number(coefficients.match(/\$B=(-?\d+)/)[1]);
    for (let n = 0; n <= 8; n++) expect(A * n + B).toBe(value(particular, n));
    expect(parts[2].a[1]).toContain('An+B');
  }
  const general = parts[3].a[0].match(/\$f\(n\) = C\\cdot (\d+)\^\{n\} \+ p\(n\)\$/)[1];
  expect(+general).toBe(+a);
  expect(parts[0].a[0]).toContain(`\\alpha - ${a} = 0`);
  expect(parts[1].a[0]).toContain(`C\\cdot ${a}^{n}`);
  const formula = parts[4].a[1].match(/\$f\(n\) = (.*?)\$/)[1];
  let prev = +f0;
  expect(value(formula, 0)).toBe(prev);
  expect(parts[4].a[0]).toBe(`$f(0)=C+(${value(particular, 0)})=${f0}$, so $C = ${+f0 - value(particular, 0)}$.`);
  for (let n = 1; n <= 8; n++) {
    expect(value(particular, n) - +a * value(particular, n - 1)).toBe(value(forcing, n));
    prev = +a * prev + value(forcing, n);
    expect(value(formula, n)).toBe(prev);
    if (n === 4) expect(parts[4].a[2]).toBe(`$f(4) = ${prev}$`);
  }
}
it('week 14 printed repeated-root and nonhomogeneous solutions satisfy the stated recurrence', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 120; seed++) {
    repeated(makeRepeatedRoot(seededRandom(seed)));
    const q = makeNonhomogeneous(seededRandom(seed));
    nonhom(q); seen.add(q.parts[0].facts.variant);
    expect(q.parts.map(p => p.pts)).toEqual([10, 10, 10, 10, 10]);
  }
  expect([...seen].sort()).toEqual(['collision', 'exponential', 'polynomial']);
});
it('mutations in printed roots, constants, particular solutions and final values fail the same oracle', () => {
  const q = makeRepeatedRoot(seededRandom(1));
  for (const index of [0, 1, 2, 3]) {
    const bad = structuredClone(q);
    bad.parts[0].a[index] = bad.parts[0].a[index].replace(/-?\d+/, x => String(+x + 1));
    expect(() => repeated(bad)).toThrow();
  }
  for (let seed = 1; seed <= 12; seed++) {
    const q = makeNonhomogeneous(seededRandom(seed));
    for (const [part, line] of [[2, 0], [2, 2], [4, 0], [4, 1], [4, 2]]) {
      const bad = structuredClone(q);
      bad.parts[part].a[line] = part === 2 && line === 2 ? bad.parts[part].a[line].replace(/so \$A=(-?\d+)/, (_, n) => `so $A=${+n + 1}`) : bad.parts[part].a[line].replace(/-?\d+/, x => String(+x + 1));
      expect(() => nonhom(bad)).toThrow();
    }
  }
});
it('final exams have week 14 types and no dropped counting content', () => {
  const kinds = new Set();
  for (let seed = 1; seed <= 300; seed++) {
    const ex = buildMock(DISCRETE_MOCK, seed);
    expect(JSON.stringify(ex)).not.toMatch(/pigeonhole|Pascal|count-product|count-division|count-combination|sum-rule|product-rule|division-rule|pascal-sum|Counting rules/);
    ex.questions.flatMap(q => q.parts).forEach(p => kinds.add(p.facts.kind));
    expect([ex.total, ex.minutes]).toEqual([200, 60]);
  }
  expect(kinds.has('repeated-root')).toBe(true);
  expect(kinds.has('nonhomogeneous')).toBe(true);
});
