import { expect, it } from 'vitest';
import { seededRandom } from '@shared/logic/shuffle.js';
import { makeDetGeometry } from '../src/logic/mock-final.js';

const matrix = s => s.match(/\\begin\{bmatrix\}(.*?)\\end\{bmatrix\}/)[1].split('\\\\').map(row => row.split('&').map(x => Number(x.trim())));
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
// Signed volume by the permutation definition, separate from the app's cross product.
const determinant = m => {
  let sum = 0;
  for (const p of [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [1, 0, 2], [2, 1, 0]]) {
    const inversions = p.reduce((s, x, i) => s + p.slice(i + 1).filter(y => x > y).length, 0);
    sum += (-1) ** inversions * m.reduce((v, row, i) => v * row[p[i]], 1);
  }
  return sum;
};
const fraction = s => s.includes('tfrac') ? +s.match(/\{(-?\d+)\}/)[1] / +s.match(/\}\{(\d+)\}/)[1] : +s;
function check(q) {
  const vectors = [...q.stem.matchAll(/\\begin\{bmatrix\}(.*?)\\end\{bmatrix\}/g)].map(m => matrix(m[0]).flat());
  const [u, v, w] = vectors, [a, b, c, d] = q.parts;
  const P = [...q.stem.match(/corners \$?(.*)/)[1].matchAll(/\((-?\d+), (-?\d+)\)/g)].map(m => [+m[1], +m[2], 1]);
  expect(matrix(a.a[0])).toEqual(P);
  const edges = [P[1], P[2]].map(p => [p[0] - P[0][0], p[1] - P[0][1]]);
  const area2 = Math.sqrt(dot(edges[0], edges[0]) * dot(edges[1], edges[1]) - dot(...edges) ** 2);
  expect(fraction(a.a[0].split(' = ').at(-1).replace(/\$\.$/, ''))).toBe(area2 / 2);
  expect(Number(a.a[1].match(/= (\d+)\$\.$/)[1])).toBe(area2);
  expect(matrix(a.a[1])).toEqual(edges);
  const cr = matrix(b.a[0].match(/= (\\begin\{bmatrix\}.*?\\end\{bmatrix\})\$\.$/)[1]).flat();
  const expected = [0, 1, 2].map(i => determinant([[+(i === 0), +(i === 1), +(i === 2)], u, v]));
  expect(cr).toEqual(expected);
  expect(b.a[1]).toContain(`= ${dot(u, cr)}$`);
  expect(b.a[1]).toContain(`= ${dot(v, cr)}$`);
  const gram = dot(u, u) * dot(v, v) - dot(u, v) ** 2;
  expect(+b.a[2].match(/sqrt\{(\d+)\}/)[1]).toBe(gram);
  const trip = determinant([u, v, w]);
  expect(c.a[0]).toBe(`$(u \\times v) \\cdot w = ${trip}$, so the volume is $${Math.abs(trip)}$.`);
  expect(c.a[1]).toContain(trip === 0 ? 'lie in one plane' : 'not in one plane');
  expect(matrix(d.q)).toEqual([u, v, w]);
  expect(+d.a[0].match(/= (-?\d+)\$/)[1]).toBe(trip);
  const expression = d.a[0].split('$')[1].split('=')[0].trim().replace(/\)\(/g, ')*(');
  expect((expression.match(/\*/g) ?? []).length).toBe(12);
  if (!/^[\d\s()+*\-]+$/.test(expression)) throw Error(expression);
  expect(Function(`"use strict"; return (${expression});`)()).toBe(trip);
}
it('week 14 geometry reads printed vectors and checks areas, cross product, signed volume and coplanarity', () => {
  const signs = new Set();
  for (let seed = 1; seed <= 160; seed++) {
    const q = makeDetGeometry(seededRandom(seed)); check(q);
    signs.add(Math.sign(q.parts[2].facts.trip));
    expect(q.parts.reduce((s, p) => s + p.pts, 0)).toBe(45);
  }
  expect(signs).toEqual(new Set([-1, 0, 1]));
});
it('mutating each printed computed result fails the geometry oracle', () => {
  const q = makeDetGeometry(seededRandom(9));
  for (const [part, line] of [[0, 0], [0, 1], [1, 0], [1, 2], [2, 0], [3, 0]]) {
    const bad = structuredClone(q);
    if (part === 1 && line === 0) bad.parts[part].a[line] = bad.parts[part].a[line].replace(/(= \\begin\{bmatrix\})(-?\d+)/, (_, start, n) => start + (+n + 1));
    else if (part === 1 && line === 2) bad.parts[part].a[line] = bad.parts[part].a[line].replace(/sqrt\{(\d+)\}/, (_, n) => `sqrt{${+n + 1}}`);
    else bad.parts[part].a[line] = bad.parts[part].a[line].replace(/= (-?\d+|\\tfrac\{\d+\}\{\d+\})\$/, '= 999999$');
    expect(() => check(bad), `${part}/${line}`).toThrow();
  }
});
