import assert from 'node:assert/strict';
import { validateDirectIndex } from './direct-index.mjs';
const valid = {schemaVersion:2,revision:'test',learningPaths:[{id:'ruta',title:'Ruta',description:'Ejemplo',courseIds:['curso']}],courses:[{id:'curso',title:'Curso',description:'Ejemplo',topics:[{id:'tema',title:'Tema',summary:'Ejemplo',file:'topics/tema.md'}]}]};
assert.equal(validateDirectIndex(valid), valid);
for (const file of ['../secret.md','https://example.com/a.md','topics/%2e%2e/a.md','topics/no.json']) {
  const invalid = structuredClone(valid); invalid.courses[0].topics[0].file=file;
  assert.throws(() => validateDirectIndex(invalid));
}
const missing=structuredClone(valid); missing.learningPaths[0].courseIds=['missing'];
assert.throws(() => validateDirectIndex(missing));
console.log('Direct index validation passed.');
const invalidExerciseFile = structuredClone(valid);
invalidExerciseFile.courses[0].topics[0].exercisesFile = '../exercises.json';
assert.throws(() => validateDirectIndex(invalidExerciseFile));
