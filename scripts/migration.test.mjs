import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const json = async file => JSON.parse(await readFile(file,'utf8'));
// Compare the historical migration snapshot against its legacy sources.
const index = await json('scripts/fixtures/direct-index-migration.json');
const paths = await json('content/learning-paths.json');
assert.deepEqual(index.learningPaths.map(({id,courseIds})=>({id,courseIds})), paths.map(({id,courseIds})=>({id,courseIds})));
for (const course of index.courses) {
 const old = await json(`content/courses/${course.id}.json`);
 assert.deepEqual(course.topics.map(t=>t.id),old.topics.map(t=>t.id));
 for (const topic of course.topics) {
  const original=old.topics.find(t=>t.id===topic.id);
  assert.deepEqual(await json(`content/${topic.exercisesFile}`),original.exercises);
  const markdown=await readFile(`content/${topic.file}`,'utf8');
  for (const paragraph of original.explanation || []) assert.ok(markdown.includes(paragraph));
  if (original.example) assert.ok(markdown.includes(original.example));
  if (original.takeaway) assert.ok(markdown.includes(original.takeaway));
  if (original.walkthrough) assert.ok(markdown.includes(original.walkthrough.split('/').at(-1)));
  for (const lesson of original.lessons || []) {
   const source=await readFile(`content/${lesson.file}`,'utf8');
   assert.ok(markdown.includes(source.trim()));
  }
 }
 if (old.assessment) assert.deepEqual(await json(`content/${course.assessmentFile}`),old.assessment);
}
console.log('Migration preserves all paths, courses, topics, exercises and source content.');
