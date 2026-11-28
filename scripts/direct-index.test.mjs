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
const {mkdtemp,mkdir,writeFile,rm}=await import('node:fs/promises');
const {tmpdir}=await import('node:os'); const {join}=await import('node:path');
const {validateExerciseFiles}=await import('./direct-index.mjs');
const root=await mkdtemp(join(tmpdir(),'direct-placeholder-'));
try {
 await mkdir(join(root,'exercises'));
 await writeFile(join(root,'exercises/a.json'),JSON.stringify([{id:'placeholder-1',type:'code',title:'A',prompt:'A',hints:[],starter:'',check:'True',success:'Sí',retry:'No'}]));
 const index=structuredClone(valid);index.courses[0].topics[0].exercisesFile='exercises/a.json';index.courses[0].topics.push({id:'otro',title:'Otro',summary:'Otro',file:'topics/otro.md'});
 await validateExerciseFiles(index,root);
} finally {await rm(root,{recursive:true,force:true});}
