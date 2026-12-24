// Comprova que tots els exercicis d'Ateneu es poden resoldre: cada resposta correcta existeix entre les opcions.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COURSES } from './index';

for (const curs of COURSES) {
  test(`${curs.code}: tots els exercicis tenen una resposta vàlida`, () => {
    const ids = new Set<string>();
    for (const unitat of curs.units) {
      for (const leccio of unitat.lessons) {
        assert.ok(leccio.exercises.length > 0, `${leccio.id} no té exercicis`);
        assert.ok(leccio.xpReward > 0, `${leccio.id} no dona XP`);
        for (const ex of leccio.exercises) {
          const on = `${curs.code} ${leccio.number} ${ex.id}`;
          assert.ok(!ids.has(ex.id), `${on}: id repetit`);
          ids.add(ex.id);
          switch (ex.type) {
            case 'multiple-choice':
              assert.ok(ex.options.length >= 2, `${on}: menys de 2 opcions`);
              assert.ok(ex.correctIndex >= 0 && ex.correctIndex < ex.options.length, `${on}: correctIndex fora de rang`);
              assert.equal(new Set(ex.options).size, ex.options.length, `${on}: opcions repetides`);
              break;
            case 'fill-blank':
              assert.ok(ex.choices.includes(ex.correctChoice), `${on}: la resposta no és entre les opcions`);
              assert.equal(new Set(ex.choices).size, ex.choices.length, `${on}: opcions repetides`);
              break;
            case 'token-builder': {
              const bossa = [...ex.tokens];
              for (const t of ex.correctSequence) {
                const i = bossa.indexOf(t);
                assert.ok(i >= 0, `${on}: falta la peça «${t}»`);
                bossa.splice(i, 1);
              }
              break;
            }
            case 'matching':
              assert.ok(ex.pairs.length >= 2, `${on}: menys de 2 parelles`);
              assert.equal(new Set(ex.pairs.map((p) => p.left)).size, ex.pairs.length, `${on}: esquerres repetides`);
              assert.equal(new Set(ex.pairs.map((p) => p.right)).size, ex.pairs.length, `${on}: dretes repetides`);
              break;
            case 'interactive-lab':
              assert.ok(ex.labType, `${on}: laboratori sense tipus`);
              break;
          }
        }
      }
    }
  });
}
