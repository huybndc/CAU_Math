import { expect, it } from 'vitest';
import { W14_TEMPLATES } from '../src/logic/c-templates-w14.js';
import { variants } from '../src/logic/c-templates.js';
import { runC } from '../../scripts/gen-c-bank.mjs';
import BANK from '../src/content/c-bank.json';
import { buildMock } from '@shared/logic/mock-exam.js';
import { PROG_MOCK, plan } from '../src/logic/mock-exam.js';

const byId = Object.fromEntries(BANK.map(b => [b.id, b]));
// Separate models for each preprocessor effect. The compiler is the source of bank answers.
const expected = {
  'pred-preprocessor-line': ([line, n]) => `exam.c ${line}\n${4 + n}\n`,
  'pred-conditional': ([mode, x]) => `defined\nremoved\n${mode === 1 ? x + 3 : mode === 2 ? x * 3 : x - 3}\n`,
  'pred-macro-precedence': ([x, k]) => `${x + k * x + k} ${(x + k) ** 2} ${(x + k) ** 2}\n`,
  'fill-stringize': ([a, b]) => `a + b=${a + b}\ndifference(a, b)=${a - b}\n`,
  'write-token-paste': ([a, b]) => `${a} ${b}\n`,
};
it.each(W14_TEMPLATES)('$id: clang output, independent model and printed answers agree for every variant', t => {
  t.params.forEach((p, i) => {
    const id = `${t.id}-${i}`, v = variants().find(v => v.id === id), b = byId[id];
    expect(b, id).toBeDefined();
    const r = runC(v.src);
    expect(r.ok).toBe(true); expect(r.out).toBe(expected[t.id](p)); expect(b.out).toBe(r.out);
    const printed = v.parts(b).flatMap(p => p.a).join('\n');
    for (const line of r.out.trim().split('\n')) expect(printed).toContain(line);
    expect(v.parts(b).flatMap(p => p.a).join(' ')).not.toContain('undefined');
  });
}, 60000);
it('mutation: a changed macro, conditional branch, stringized expression or pasted token changes the compiler result', () => {
  const mutations = {
    'pred-preprocessor-line': s => s.replace('#undef STEP', '#undef NEXT\n#define NEXT(x) ((x) + 20)\n#undef STEP'),
    'pred-conditional': s => s.replace('#ifdef TRACE', '#if TRACE'),
    'pred-macro-precedence': s => s.replace('#define RAW(v) v * v', '#define RAW(v) ((v) * (v))'),
    'fill-stringize': s => s.replace('#expr', '"expr"'),
    'write-token-paste': s => s.replace('prefix##suffix = suffix', 'prefix##suffix = 0'),
  };
  for (const t of W14_TEMPLATES) {
    const p = t.params[0], src = t.src(p), changed = mutations[t.id](src);
    expect(changed).not.toBe(src);
    const r = runC(changed); expect(r.ok).toBe(true); expect(r.out).not.toBe(expected[t.id](p));
  }
}, 60000);
it('all week 14 templates can reach an unchanged 20-question, 38-part exam', () => {
  const pools = new Set(plan().flatMap(s => s.pool).map(t => t.id)), seen = new Set();
  for (const t of W14_TEMPLATES) expect(pools.has(t.id), t.id).toBe(true);
  for (let seed = 1; seed <= 200; seed++) {
    const ex = buildMock(PROG_MOCK, seed);
    expect(ex.questions.length).toBe(20); expect(ex.questions.flatMap(q => q.parts).length).toBe(38); expect(ex.total).toBe(100);
    ex.questions.forEach(q => { if (q.source.startsWith('Week 14')) { expect(q.source).toContain('Preprocessor'); const code = q.code.replace(/^ *\d+ {2}/gm, '').trimEnd(); const v = variants().find(v => v.week === 14 && v.show.trimEnd() === code); expect(v).toBeDefined(); seen.add(v.template); } });
  }
  expect(seen).toEqual(new Set(W14_TEMPLATES.map(t => t.id)));
});
